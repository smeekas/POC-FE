import type { JobStatus } from "./importDocument.types";

export type ImportJobStatus = {
  error: string | null;
  id: string;
  created_at: Date;
  status: JobStatus;
  updated_at: Date;
  finished_at: Date | null;
  created_by: number;
  source: string;
  total_rows: number;
  processed_rows: number;
  failed_rows: number;
};
