import type { ReactNode } from 'react';
import { useFeatureValue } from '../hooks/useFeatureValue';

type HasTagFeatureProps = {
  children: ReactNode;
};
export const HasTagFeature = ({ children }: HasTagFeatureProps) => {
  const hasFeature = useFeatureValue<boolean>('document_tags');
  if (hasFeature) return children;
  return null;
};
