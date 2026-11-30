import { useMutation } from '@tanstack/react-query';
import { axiosInstance } from '../api/axiosInstance';
import { API_ENDPOINTS } from '../constants/endpoints';
import type { APIResponse } from '../types/common.types';
import { getApiErrorMessage } from '../utils/error';
import toast from 'react-hot-toast';
import { useUploadToS3 } from './useUploadToS3';

type UseGetPresignedUrlProps = {
  onUpload: (key: string) => void;
};
export function useGetPresignedUrl({ onUpload }: UseGetPresignedUrlProps) {
  const { mutate: upload, isPending: isUploadPending } = useUploadToS3();

  const { mutate: getPresignedUrl, isPending: isPresignedUrlPending } =
    useMutation({
      mutationFn: (_: File) =>
        axiosInstance.post<APIResponse<{ url: string; key: string }>>(
          API_ENDPOINTS.MEDIA.media,
        ),
      onSuccess(data, file) {
        if (data.status !== 201) {
          toast.error(getApiErrorMessage(data.data));
        }
        upload(
          { url: data.data.data.url, file: file },
          {
            onSuccess: (uploadData) => {
              if (uploadData.status === 200) {
                onUpload(data.data.data.key);
              }
            },
          },
        );
      },
      onError: (error) => toast.error(getApiErrorMessage(error)),
    });
  return {
    getPresignedUrl,
    isLoading: isUploadPending || isPresignedUrlPending,
  };
}
