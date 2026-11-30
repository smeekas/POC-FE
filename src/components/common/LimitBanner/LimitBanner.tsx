import { Button, Group, Text } from '@mantine/core';
import { NavLink } from 'react-router';

import { ROUTE_PATHS } from '../../../constants/routePaths';
import styles from './LimitBanner.module.css';
import LimitText from './LimitText';
import type { FEATURES } from '../../../constants/features';

export type LimitBannerProps = {
  feature: FEATURES;
};

/** Says which plan limit the tenant has run into, with the way out on the far right. */
export const LimitBanner = ({ feature }: LimitBannerProps) => {
  return (
    <Group
      className={styles.banner}
      align='center'
      justify='space-between'
      gap='sm'
      wrap='wrap'
      px='md'
      py='sm'
      mb='sm'
    >
      <Text size='sm' fw={500}>
        <LimitText feature={feature} />
      </Text>

      <Button
        component={NavLink}
        to={ROUTE_PATHS.PROFILE_SETTINGS}
        className={styles.cta}
        size='sm'
        variant='white'
      >
        Upgrade in settings
      </Button>
    </Group>
  );
};
