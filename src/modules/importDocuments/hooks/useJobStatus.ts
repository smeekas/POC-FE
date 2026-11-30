import { useQuery } from '@tanstack/react-query';
import { QueryKey } from '../../../constants/queryKey';
import { axiosInstance } from '../../../api/axiosInstance';
import { API_ENDPOINTS } from '../../../constants/endpoints';
import type { ImportJobStatus } from '../importDocument.dto';
import type { APIResponse } from '../../../types/common.types';

export function useJobStatus(id: string | undefined) {
  return useQuery({
    queryKey: [QueryKey.ImportDocument, id],
    enabled: !!id,
    queryFn: () =>
      axiosInstance.get<APIResponse<ImportJobStatus>>(
        API_ENDPOINTS.importDocument.status(id!),
      ),
    refetchInterval: 3000,
  });
}
