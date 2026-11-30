export function validateFile(
  file: File,
  options: { ext?: string[]; size?: number },
) {
  if (options.ext) {
    if (!options.ext.includes(file.type)) {
      return `Invalid file type. only ${options.ext.join('')} files are allowed`;
    }
  }
  if (options.size) {
    if (file.size > options.size) {
      return `File size should not exceed ${options.size}`;
    }
  }
}
