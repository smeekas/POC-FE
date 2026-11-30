import { useMutation } from '@tanstack/react-query';
import { axiosInstance } from '../../../api/axiosInstance';
import { API_ENDPOINTS } from '../../../constants/endpoints';
import type { APIResponse } from '../../../types/common.types';
import toast from 'react-hot-toast';
import { getApiErrorMessage } from '../../../utils/error';

export function useStartImport() {
  return useMutation({
    mutationFn: (key: string) =>
      axiosInstance.post<APIResponse<string>>(
        API_ENDPOINTS.importDocument.start,
        undefined,
        {
          params: { key },
        },
      ),
    onSuccess(data) {
      if (data.status !== 202) toast.error(getApiErrorMessage(data.data));
    },
    onError: (err) => toast.error(getApiErrorMessage(err)),
  });
}
