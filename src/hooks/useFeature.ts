import type { FEATURES } from '../constants/features';
import { usePlan } from './usePlan';

/** A plan allowance that a tenant can run out of. */
export type PlanFeature = Extract<FEATURES, 'documents' | 'org_members'>;

/** Whether the tenant has already used up its plan's allowance for a feature. */
export function useFeature(feature: PlanFeature) {
  const plan = usePlan();
  if (feature === 'documents') {
    return plan.documentLimitReached;
  }
  return plan.userLimitReached;
}
