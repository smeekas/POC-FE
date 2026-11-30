import { useRef, useState } from 'react';
import PageHeader from '../../../components/common/PageHeader/PageHeader';
import { Trash, UploadIcon } from 'lucide-react';
import styles from './ImportDocumentPage.module.css';
import { Button } from '@mantine/core';
import { validateFile } from '../../../utils/validateFile';
import {
  ALLOWED_DOCUMENT_CSV_SIZE,
  ALLOWED_DOCUMENT_FILE,
} from '../../../constants/files';
import toast from 'react-hot-toast';
import { useGetPresignedUrl } from '../../../hooks/useGetPresignedURL';
import { useStartImport } from '../hooks/useStartImport';
import { useNavigate } from 'react-router';
import { ROUTE_PATHS } from '../../../constants/routePaths';

export function ImportDocumentPage() {
  const inputRef = useRef<HTMLInputElement>(null);
  const openFilePicker = () => inputRef.current?.click();
  const [file, setFile] = useState<null | File>(null);
  const navigate = useNavigate();
  const { mutate: startImport, isPending: isStartPending } = useStartImport();
  const { getPresignedUrl, isLoading } = useGetPresignedUrl({
    onUpload(key) {
      startImport(key, {
        onSuccess: (data) => {
          if (data.status === 202) {
            navigate(ROUTE_PATHS.IMPORT_DOCUMENT_ID(data.data.data));
          }
        },
      });
    },
  });
  const onUpload = () => {
    if (!file) return;
    getPresignedUrl(file);
  };
  return (
    <>
      <PageHeader title='Import document' />
      <input
        onInput={(e) => {
          if (e.target instanceof HTMLInputElement) {
            if (e.target.files && e.target.files.length > 0) {
              const uploadedFile = e.target.files[0];
              const msg = validateFile(uploadedFile, {
                ext: [ALLOWED_DOCUMENT_FILE],
                size: ALLOWED_DOCUMENT_CSV_SIZE,
              });
              if (msg) {
                toast.error(msg);
              } else {
                setFile(uploadedFile);
              }
            }
          }
        }}
        accept='text/csv'
        type='file'
        ref={inputRef}
        className={styles.input}
      />
      <div
        onClick={openFilePicker}
        role='button'
        tabIndex={0}
        className={styles.dropzone}
      >
        <UploadIcon size={40} strokeWidth={1.5} className={styles.icon} />
        <span className={styles.title}>Upload your files</span>
        <span className={styles.hint}>
          Drag and drop csv file here, or click to browse
        </span>
      </div>
      <div className={styles.uploadTrigger}>
        {file ? (
          <p>
            {file.name}{' '}
            <Button
              size='compact-xs'
              variant='white'
              onClick={() => setFile(null)}
            >
              <Trash size={20} color='red' />
            </Button>
          </p>
        ) : (
          <p />
        )}
        <Button
          disabled={!file}
          onClick={onUpload}
          loading={isLoading || isStartPending}
        >
          upload
        </Button>
      </div>
      <div className={styles.uploadInfo}>
        <div>
          <table>
            <thead>
              <tr>
                <th>Column</th>
                <th>Column</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>title</td>
                <td>Required,upto 30 character</td>
              </tr>
              <tr>
                <td>description</td>
                <td>Text describing the document</td>
              </tr>
              <tr>
                <td>tags</td>
                <td>Optional, comma separated</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div>
          <h3>Room on your plan</h3>
          <p>
            5 documents left on Pro (3 of 8 used). Rows beyond that, and rows
            whose title already exists, are reported as failed after the upload.
          </p>
        </div>
      </div>
    </>
  );
}
