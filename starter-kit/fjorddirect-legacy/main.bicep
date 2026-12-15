// FjordDirect Legacy Platform — Intentionally flawed brownfield Bicep for Challenge 1 (/apex-waf-assess)
// Deliberate 5-pillar WAF defects & quick wins:
// - Reliability: Single-instance Basic App Service Plan (B1), no zone redundancy, LRS storage, no geo-backup
// - Security: SQL password auth, Storage public blob access + TLS 1.0 + HTTP allowed, Key Vault access policies (non-RBAC), no managed identity
// - Cost Optimization: Oversized idle SQL SKU (S3) for dev/legacy workload, no lifecycle management or budget alerts
// - Operational Excellence: Raw ARM resources instead of AVM, missing diagnostic settings, missing Environment/Project tags
// - Performance Efficiency: No autoscale rules, no caching tier, no CDN/Front Door

targetScope = 'resourceGroup'

@description('Primary Azure region for FjordDirect legacy resources.')
param location string = 'swedencentral'

@description('Short uniqueness suffix (4-6 lowercase alphanumeric chars).')
@minLength(4)
@maxLength(6)
param suffix string = 'fd01'

@description('Legacy SQL administrator login (intentionally using SQL auth instead of Entra-only).')
param sqlAdminLogin string = 'fjordadmin'

@secure()
@description('Legacy SQL administrator password.')
param sqlAdminPassword string

var appPlanName = 'asp-fjorddirect-${suffix}'
var webAppName = 'app-fjorddirect-${suffix}'
var sqlServerName = 'sql-fjorddirect-${suffix}'
var sqlDbName = 'sqldb-fjorddirect-orders'
var storageName = 'stfjord${suffix}'
var keyVaultName = 'kv-fjord-${suffix}'

// Defect: Basic B1 plan (no SLA zone redundancy, no autoscale) and no tags
resource appServicePlan 'Microsoft.Web/serverfarms@2023-12-01' = {
  name: appPlanName
  location: location
  sku: {
    name: 'B1'
    tier: 'Basic'
    capacity: 1
  }
  kind: 'linux'
  properties: {
    reserved: true
  }
}

// Defect: httpsOnly false, TLS 1.0, no managed identity, no Application Insights
resource webApp 'Microsoft.Web/sites@2023-12-01' = {
  name: webAppName
  location: location
  properties: {
    serverFarmId: appServicePlan.id
    httpsOnly: false
    siteConfig: {
      linuxFxVersion: 'DOTNETCORE|8.0'
      minTlsVersion: '1.0'
      ftpsState: 'AllAllowed'
      alwaysOn: false
      appSettings: [
        {
          name: 'STORAGE_ACCOUNT_NAME'
          value: storageName
        }
      ]
    }
  }
}

// Defect: Public blob access enabled, HTTP allowed, TLS 1.0, LRS only
resource storageAccount 'Microsoft.Storage/storageAccounts@2023-05-01' = {
  name: storageName
  location: location
  sku: {
    name: 'Standard_LRS'
  }
  kind: 'StorageV2'
  properties: {
    supportsHttpsTrafficOnly: false
    minimumTlsVersion: 'TLS1_0'
    allowBlobPublicAccess: true
    allowSharedKeyAccess: true
    networkAcls: {
      defaultAction: 'Allow'
    }
  }
}

// Defect: SQL password authentication (no Entra-only auth), public network access enabled, TLS 1.0
resource sqlServer 'Microsoft.Sql/servers@2023-08-01-preview' = {
  name: sqlServerName
  location: location
  properties: {
    administratorLogin: sqlAdminLogin
    administratorLoginPassword: sqlAdminPassword
    minimalTlsVersion: '1.0'
    publicNetworkAccess: 'Enabled'
  }
}

// Defect: Open firewall rule allowing all Azure services
resource sqlFirewallAllAzure 'Microsoft.Sql/servers/firewallRules@2023-08-01-preview' = {
  parent: sqlServer
  name: 'AllowAllWindowsAzureIps'
  properties: {
    startIpAddress: '0.0.0.0'
    endIpAddress: '0.0.0.0'
  }
}

// Defect: Oversized S3 SKU for low-traffic legacy catalog, no zone redundancy
resource sqlDatabase 'Microsoft.Sql/servers/databases@2023-08-01-preview' = {
  parent: sqlServer
  name: sqlDbName
  location: location
  sku: {
    name: 'S3'
    tier: 'Standard'
    capacity: 100
  }
  properties: {
    zoneRedundant: false
  }
}

// Defect: Legacy Vault access policies instead of RBAC, soft-delete purge protection disabled
resource keyVault 'Microsoft.KeyVault/vaults@2023-07-01' = {
  name: keyVaultName
  location: location
  properties: {
    tenantId: subscription().tenantId
    sku: {
      family: 'A'
      name: 'standard'
    }
    enableRbacAuthorization: false
    enableSoftDelete: true
    enablePurgeProtection: false
    publicNetworkAccess: 'Enabled'
    accessPolicies: []
  }
}

output webAppHostname string = webApp.properties.defaultHostName
output sqlServerFqdn string = sqlServer.properties.fullyQualifiedDomainName
