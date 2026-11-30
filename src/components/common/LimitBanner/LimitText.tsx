import type { FEATURES } from '../../../constants/features';
import { useLimitMessage } from '../../../hooks/useLimitMessage';

type LimitTextProps = { feature: FEATURES };

function LimitText({ feature }: LimitTextProps) {
  const getLimitMessage = useLimitMessage();
  return getLimitMessage(feature);
}

export default LimitText;
