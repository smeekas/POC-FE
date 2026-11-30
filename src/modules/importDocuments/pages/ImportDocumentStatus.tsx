import {
  Alert,
  Badge,
  Group,
  Loader,
  Paper,
  SimpleGrid,
  Skeleton,
  Stack,
  Text,
  ThemeIcon,
  type MantineColor,
} from '@mantine/core';
import dayjs from 'dayjs';
import {
  CircleAlertIcon,
  CircleCheckIcon,
  FileTextIcon,
  CircleXIcon,
  ListChecksIcon,
  TriangleAlertIcon,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { useParams } from 'react-router';

import PageHeader from '../../../components/common/PageHeader/PageHeader';
import { StatCard } from '../../../components/ui/StatCard';
import { DateFormats } from '../../../constants/dateFormats';
import { useJobStatus } from '../hooks/useJobStatus';
import { JobStatus } from '../importDocument.types';

const STATUS_META: Record<JobStatus, { label: string; color: MantineColor }> = {
  [JobStatus.QUEUED]: { label: 'Queued', color: 'gray' },
  [JobStatus.RUNNING]: { label: 'Running', color: 'blue' },
  [JobStatus.FINISHED]: { label: 'Finished', color: 'green' },
  [JobStatus.PARTIAL]: { label: 'Partially imported', color: 'orange' },
  [JobStatus.FAILED]: { label: 'Failed', color: 'red' },
};

/** Statuses where rows are still being worked on. */
const IN_PROGRESS = new Set([JobStatus.QUEUED, JobStatus.RUNNING]);

const formatCount = (value: number) => value.toLocaleString();
const pluralRows = (value: number) =>
  `${formatCount(value)} ${value === 1 ? 'row' : 'rows'}`;

const formatDate = (value: Date | null) =>
  value ? dayjs(value).format(DateFormats.INVITATION_SENT) : '—';

function ImportDocumentStatus() {
  const { id } = useParams<{ id: string }>();
  const { data, isPending, isFetching } = useJobStatus(id);
  const job = data?.data.data;

  if (isPending || !job) {
    return (
      <>
        <PageHeader title='Import status' />
        <Stack gap='md'>
          <Skeleton h={140} radius='md' />
          <SimpleGrid cols={{ base: 1, sm: 3 }} spacing='md'>
            <Skeleton h={90} radius='md' />
            <Skeleton h={90} radius='md' />
            <Skeleton h={90} radius='md' />
          </SimpleGrid>
        </Stack>
      </>
    );
  }

  const { label, color } = STATUS_META[job.status];
  const isActive = IN_PROGRESS.has(job.status);
  /*
   * The total row count is unknown until the job finishes, so we only report
   * what has been handled so far. `processed_rows` includes failed rows.
   */
  const processedRows = job.processed_rows;
  const succeededRows = Math.max(processedRows - job.failed_rows, 0);

  return (
    <>
      <PageHeader
        title='Import status'
        description='Track how your CSV import is progressing.'
      />

      <Stack gap='md'>
        <Paper withBorder p='lg' radius='md'>
          <Stack gap='md'>
            <Group justify='space-between' wrap='nowrap' gap='sm'>
              <Group gap='xs' wrap='nowrap' miw={0}>
                <FileTextIcon size={20} />
                <Text fw={600} truncate>
                  {job.source}
                </Text>
              </Group>
              <Badge
                color={color}
                variant='light'
                leftSection={isActive && isFetching ? '●' : undefined}
              >
                {label}
              </Badge>
            </Group>

            <ActivityLine
              status={job.status}
              processedRows={processedRows}
              succeededRows={succeededRows}
              failedRows={job.failed_rows}
            />

            <Group gap='xl'>
              <Meta label='Started' value={formatDate(job.created_at)} />
              <Meta label='Last update' value={formatDate(job.updated_at)} />
              <Meta label='Finished' value={formatDate(job.finished_at)} />
            </Group>
          </Stack>
        </Paper>

        {job.error && (
          <Alert
            color='red'
            variant='light'
            title='Import error'
            icon={<CircleAlertIcon size={18} />}
          >
            {job.error}
          </Alert>
        )}

        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing='md'>
          <StatCard
            label='Processed'
            value={processedRows}
            hint={isActive ? 'Still processing…' : undefined}
            icon={<ListChecksIcon size={18} />}
          />
          <StatCard
            label='Imported'
            value={succeededRows}
            icon={<CircleCheckIcon size={18} />}
            color='green'
          />
          <StatCard
            label='Failed'
            value={job.failed_rows}
            icon={<CircleAlertIcon size={18} />}
            color={job.failed_rows > 0 ? 'red' : 'gray'}
          />
        </SimpleGrid>
      </Stack>
    </>
  );
}

type ActivityLineProps = {
  status: JobStatus;
  processedRows: number;
  succeededRows: number;
  failedRows: number;
};

/** Live "what's happening now" line — a running count, never a percentage. */
const ActivityLine = ({
  status,
  processedRows,
  succeededRows,
  failedRows,
}: ActivityLineProps) => {
  const failedNote =
    failedRows > 0 ? ` · ${formatCount(failedRows)} failed` : '';

  const content: Record<
    JobStatus,
    { icon: ReactNode; title: string; detail: string }
  > = {
    [JobStatus.QUEUED]: {
      icon: <Loader size='sm' color='gray' />,
      title: 'Waiting to start…',
      detail: 'Your import is queued and will begin shortly.',
    },
    [JobStatus.RUNNING]: {
      icon: <Loader size='sm' />,
      title: `${pluralRows(processedRows)} processed so far`,
      detail: `${formatCount(succeededRows)} imported${failedNote}`,
    },
    [JobStatus.FINISHED]: {
      icon: (
        <ThemeIcon color='green' variant='light' radius='xl'>
          <CircleCheckIcon size={18} />
        </ThemeIcon>
      ),
      title: `${pluralRows(succeededRows)} imported`,
      detail: 'Import completed successfully.',
    },
    [JobStatus.PARTIAL]: {
      icon: (
        <ThemeIcon color='orange' variant='light' radius='xl'>
          <TriangleAlertIcon size={18} />
        </ThemeIcon>
      ),
      title: `${formatCount(succeededRows)} of ${pluralRows(processedRows)} imported`,
      detail: `${pluralRows(failedRows)} could not be imported.`,
    },
    [JobStatus.FAILED]: {
      icon: (
        <ThemeIcon color='red' variant='light' radius='xl'>
          <CircleXIcon size={18} />
        </ThemeIcon>
      ),
      title: 'Import failed',
      detail: `Stopped after ${pluralRows(processedRows)}${failedNote}.`,
    },
  };

  const { icon, title, detail } = content[status];

  return (
    <Group gap='sm' wrap='nowrap'>
      {icon}
      <Stack gap={0}>
        <Text fw={600}>{title}</Text>
        <Text size='sm' c='dimmed'>
          {detail}
        </Text>
      </Stack>
    </Group>
  );
};

const Meta = ({ label, value }: { label: string; value: string }) => (
  <Stack gap={0}>
    <Text size='xs' c='dimmed'>
      {label}
    </Text>
    <Text size='sm'>{value}</Text>
  </Stack>
);

export default ImportDocumentStatus;
