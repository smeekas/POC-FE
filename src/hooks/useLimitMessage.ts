import { useCallback } from 'react';

import type { FEATURES } from '../constants/features';
import { useTenantUser } from './useTenantUser';

/** How each feature reads inside a sentence, e.g. "allows 5 members". */
const FEATURE_NOUNS: Partial<Record<FEATURES, string>> = {
  documents: 'documents',
  org_members: 'members',
  document_tags: 'document tags',
  files: 'files',
  bulk_import: 'bulk import',
};

/**
 * Returns a function that turns a feature key into one sentence naming the plan
 * allowance that has run out, e.g. "Limit reached. The free plan allows 5 documents."
 */
export function useLimitMessage() {
  const {
    profile: { features, plan },
  } = useTenantUser();

  return useCallback(
    (feature: FEATURES) => {
      const planName = plan?.name.toLowerCase() ?? 'current';
      const item = features.find(
        (featureItem) => featureItem.feature_key === feature,
      );
      const noun =
        FEATURE_NOUNS[feature] ?? item?.feature_name.toLowerCase() ?? feature;

      if (!item || item.feature_value === false) {
        return `The ${planName} plan does not include ${noun}.`;
      }
      if (typeof item.feature_value === 'boolean') {
        return `Limit reached for ${noun} on the ${planName} plan.`;
      }
      return `Limit reached. The ${planName} plan allows ${item.feature_value} ${noun}.`;
    },
    [features, plan],
  );
}
