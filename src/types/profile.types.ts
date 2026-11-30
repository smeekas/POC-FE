import type { FEATURES } from '../constants/features';
import type { UserRole } from '../constants/role';
import type { FeatureType } from '../modules/platformAdmin/dto/feature.dto';

export type FeatureItem = {
  feature_id: number;
  feature_value: number | boolean | string;
  feature_key: FEATURES;
  feature_name: string;
  feature_type: FeatureType;
};
export type ProfileRes = {
  id?: number;
  role?: UserRole;
  email: string;
  require_onboarding: boolean;
  features: FeatureItem[]
  plan?: {
    id: number;
    name: string;
    price: number;
    is_free: boolean;
    documentLimitReached: boolean;
    userLimitReached: boolean;
  };
  tenant?: {
    name: string;
  };
};
export type PlatformAdminRes = {
  id: number;
  email: string;
  isPlatformAdmin: boolean;
};
