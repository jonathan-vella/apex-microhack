#Requires -Version 7.0
<#
.SYNOPSIS
    Checks Azure Policy assignments and compliance status.
.DESCRIPTION
    Lists policy assignments on the specified subscription and reports their
    compliance state. Use -MicrohackOnly to filter to assignments created
    by Setup-GovernancePolicies.ps1 (those with the 'microhack-' prefix).
.PARAMETER Subscription
    Azure subscription name or ID to check.
.PARAMETER MicrohackOnly
    When specified, shows only microhack policy assignments instead of all.
.EXAMPLE
    .\Get-GovernanceStatus.ps1 -Subscription "my-subscription-name"
.EXAMPLE
    .\Get-GovernanceStatus.ps1 -Subscription "my-subscription-name" -MicrohackOnly
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory)]
    [string]$Subscription,

    [Parameter()]
    [switch]$MicrohackOnly
)

begin {
    $ErrorActionPreference = 'Stop'
    Set-StrictMode -Version Latest

    $AssignmentPrefix = 'microhack-'
}

process {
    Write-Verbose "Setting subscription context to '$Subscription'"
    az account set --subscription $Subscription 2>&1 | Out-Null
    if ($LASTEXITCODE -ne 0) {
        $PSCmdlet.ThrowTerminatingError(
            [System.Management.Automation.ErrorRecord]::new(
                [System.Exception]::new("Failed to set subscription context. Run 'az login' first."),
                'SubscriptionContextFailed',
                [System.Management.Automation.ErrorCategory]::AuthenticationError,
                $Subscription
            )
        )
    }

    $SubscriptionId = az account show --query id -o tsv 2>&1
    $Scope = "/subscriptions/$SubscriptionId"

    # Retrieve policy assignments
    $filter = if ($MicrohackOnly) {
        "[?starts_with(name, '$AssignmentPrefix')]"
    } else {
        '[]'
    }

    Write-Verbose "Listing policy assignments (MicrohackOnly=$MicrohackOnly)"
    $assignmentsJson = az policy assignment list --scope $Scope --query $filter -o json 2>&1
    if ($LASTEXITCODE -ne 0) {
        $PSCmdlet.ThrowTerminatingError(
            [System.Management.Automation.ErrorRecord]::new(
                [System.Exception]::new("Failed to list policy assignments: $assignmentsJson"),
                'ListAssignmentsFailed',
                [System.Management.Automation.ErrorCategory]::ReadError,
                $Scope
            )
        )
    }

    $assignments = @($assignmentsJson | ConvertFrom-Json)
    if ($assignments.Count -eq 0) {
        $label = if ($MicrohackOnly) { 'microhack' } else { '' }
        Write-Warning "No $label policy assignments found on subscription $SubscriptionId."
        return
    }

    # Retrieve compliance summary (subscription-scoped via --subscription; empty sandboxes may report 0 evaluated resources)
    Write-Verbose 'Fetching compliance states'
    $complianceJson = az policy state summarize --subscription $SubscriptionId -o json 2>&1
    $complianceLookup = @{}
    if ($LASTEXITCODE -eq 0) {
        $summary = $complianceJson | ConvertFrom-Json
        $summaryAssignments = if ($null -ne $summary -and $null -ne $summary.PSObject.Properties['policyAssignments']) {
            @($summary.policyAssignments)
        } else {
            @()
        }
        foreach ($result in $summaryAssignments) {
            if ($null -eq $result) { continue }
            $id = $result.policyAssignmentId
            $details = if ($null -ne $result.PSObject.Properties['results'] -and $null -ne $result.results.PSObject.Properties['resourceDetails']) {
                @($result.results.resourceDetails)
            } else {
                @()
            }
            $compliant = $details |
                Where-Object { $_.complianceState -eq 'compliant' } |
                Select-Object -ExpandProperty count -ErrorAction SilentlyContinue
            $nonCompliant = $details |
                Where-Object { $_.complianceState -eq 'noncompliant' } |
                Select-Object -ExpandProperty count -ErrorAction SilentlyContinue
            $complianceLookup[$id] = @{
                Compliant    = [int]($compliant ?? 0)
                NonCompliant = [int]($nonCompliant ?? 0)
            }
        }
    } else {
        Write-Warning 'Could not retrieve compliance summary. Showing assignment states.'
    }

    foreach ($assignment in $assignments) {
        $compliance = $complianceLookup[$assignment.id]
        $state = if ($null -eq $compliance) {
            'Assigned'
        } elseif ($compliance.NonCompliant -gt 0) {
            'NonCompliant'
        } else {
            'Compliant'
        }

        [PSCustomObject]@{
            Name            = $assignment.name
            DisplayName     = $assignment.displayName
            EnforcementMode = $assignment.enforcementMode
            State           = $state
            Compliant       = if ($compliance) { $compliance.Compliant } else { '-' }
            NonCompliant    = if ($compliance) { $compliance.NonCompliant } else { '-' }
        }
    }
}
