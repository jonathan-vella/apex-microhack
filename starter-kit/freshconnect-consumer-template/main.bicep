// FreshConnect Consumer Adaptation Starter (Challenge 4 — Preview-Only)
// Adapted from jonathan-vella/apex-factory-coe (university archetype) into a
// self-contained subscription-scope consumer template without external rg-spoke,
// hub Log Analytics, or SQL MI directory identity dependencies.
//
// IMPORTANT: This is new, unreviewed consumer IaC — NOT the CoE-approved deployment.
// Never overwrite packaged CoE hashes in agent-output/university/.

targetScope = 'subscription'

@description('Team-chosen uniqueness suffix (4-6 lowercase letters or digits).')
@minLength(4)
@maxLength(6)
param suffix string

@description('Primary Azure region (must satisfy microhack-allowed-locations).')
@allowed([
  'swedencentral'
  'germanywestcentral'
])
param location string = 'swedencentral'

@description('Workload environment tag value (satisfies microhack-require-environment-tag).')
@allowed([
  'dev'
  'test'
  'prod'
])
param environment string = 'dev'

@description('Workload project tag value (satisfies microhack-require-project-tag).')
param projectName string = 'freshconnect'

@description('Optional CostCenter tag for FinOps attribution.')
param costCenter string = 'nordic-fresh-foods'

var rgName = 'rg-${projectName}-${environment}-${suffix}'
var tags = {
  Environment: environment
  Project: projectName
  CostCenter: costCenter
  ManagedBy: 'apex-coe-consumer'
}

var names = {
  logAnalytics: 'log-${projectName}-${suffix}'
  appInsights: 'appi-${projectName}-${suffix}'
  storage: 'st${take(replace(projectName, '-', ''), 10)}${suffix}'
  keyVault: 'kv-${take(projectName, 12)}-${suffix}'
  appServicePlan: 'asp-${projectName}-${suffix}'
  webApp: 'app-${projectName}-${suffix}'
}

resource workloadRg 'Microsoft.Resources/resourceGroups@2024-03-01' = {
  name: rgName
  location: location
  tags: tags
}

module workload 'modules/workload.bicep' = {
  name: 'freshconnect-consumer-workload'
  scope: workloadRg
  params: {
    location: location
    tags: tags
    logAnalyticsName: names.logAnalytics
    appInsightsName: names.appInsights
    storageName: names.storage
    keyVaultName: names.keyVault
    appServicePlanName: names.appServicePlan
    webAppName: names.webApp
  }
}

output resourceGroupName string = workloadRg.name
output webAppDefaultHostname string = workload.outputs.webAppDefaultHostname
output keyVaultUri string = workload.outputs.keyVaultUri
