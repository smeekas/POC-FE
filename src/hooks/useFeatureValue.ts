import type { FEATURES } from '../constants/features';
import { useTenantUser } from './useTenantUser';

export function useFeatureValue<T extends string | number | boolean>(
  key: FEATURES,
) {
  const { profile } = useTenantUser();

  const feature = profile.features.find(
    (featureItem) => featureItem.feature_key === key,
  );
  if (!feature) return null;
  return feature.feature_value as T;
}
