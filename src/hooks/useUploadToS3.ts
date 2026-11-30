import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { getApiErrorMessage } from '../utils/error';
import toast from 'react-hot-toast';

export function useUploadToS3() {
  return useMutation({
    mutationFn: ({ file, url }: { url: string; file: File }) =>
      axios.put(url, file, { headers: { 'Content-Type': file.type } }),
    onSuccess: (data) => {
      if (data.status !== 200) {
        toast.error('upload failed');
      }
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
}
