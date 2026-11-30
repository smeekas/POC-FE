/**
 * Every TanStack Query cache key used in the app.
 *
 * Using an enum instead of loose strings keeps keys discoverable and makes
 * invalidation typo proof.
 */
export enum QueryKey {
  /** The logged in user and their tenant context. */
  PROFILE_CONTEXT = 'PROFILE_CONTEXT',
  PLANS = 'PLANS',
  PLAN_USAGE = 'PLAN_USAGE',
  MEMBERS = 'MEMBERS',
  INVITED_MEMBERS = 'INVITED_MEMBERS',
  DOCUMENTS = 'DOCUMENTS',
  DOCUMENT_BY_ID = 'DOCUMENT_BY_ID',
  TAGS = 'tags',
  TenantUsage = 'tenantUsage',
  TenantOverview = 'tenantOverview',
  Member_list = 'member_list',
  subscription = 'subscriptions',
  Features = 'features',
  TenantDetail = 'tenantDetail',
  TenantFeatures = 'tenantFeatures',
  ImportDocument = 'importDocument',
}
