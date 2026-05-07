'use client';

import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileType } from 'lucide-react';

interface DropzoneProps {
  onFileAccepted: (file: File) => void;
  isLoading?: boolean;
}

const FORMAT_BADGES = [
  'PDF', 'Word', 'Excel', 'PPT', 'CSV',
  'TXT', 'MD', 'HTML', 'JSON', 'Code',
];

export default function Dropzone({ onFileAccepted, isLoading }: DropzoneProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onFileAccepted(acceptedFiles[0]);
    }
  }, [onFileAccepted]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      // Office formats
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
      'text/csv': ['.csv'],
      // Text & markup
      'text/plain': [
        '.txt', '.md', '.markdown',
        '.py', '.js', '.jsx', '.ts', '.tsx',
        '.java', '.go', '.cpp', '.cc', '.cxx', '.c', '.cs',
        '.php', '.rb', '.rs', '.swift', '.kt', '.kts',
        '.sh', '.bash', '.zsh', '.fish', '.ps1',
        '.sql', '.r', '.lua', '.dart',
        '.css', '.scss', '.less', '.sass',
        '.yaml', '.yml', '.toml', '.ini',
        '.tf', '.hcl', '.proto', '.graphql', '.gql',
        '.vue', '.svelte',
      ],
      'text/html': ['.html', '.htm'],
      'application/json': ['.json'],
      'application/xml': ['.xml'],
      'text/xml': ['.xml'],
      'image/svg+xml': ['.svg'],
      // Some browsers report code files as octet-stream
      'application/octet-stream': [
        '.py', '.go', '.rs', '.swift', '.kt', '.dart',
        '.proto', '.graphql', '.gql', '.tf', '.hcl',
      ],
    },
    multiple: false,
    disabled: isLoading,
  });

  return (
    <div
      {...getRootProps()}
      className={`
        relative group cursor-pointer
        border-2 border-dashed rounded-2xl p-12
        transition-all duration-300 ease-out
        ${isDragActive
          ? 'border-primary bg-primary/10 scale-[1.02]'
          : 'border-white/20 hover:border-primary/50 hover:bg-white/5'
        }
        ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      <input {...getInputProps()} />

      <div className="flex flex-col items-center gap-4">
        <div className={`
          p-4 rounded-2xl bg-white/5 group-hover:scale-110 transition-transform
          ${isDragActive ? 'bg-primary/20' : ''}
        `}>
          {isDragActive ? (
            <FileType className="w-10 h-10 text-primary animate-pulse" />
          ) : (
            <Upload className="w-10 h-10 text-white/60 group-hover:text-primary transition-colors" />
          )}
        </div>

        <div className="text-center">
          {isDragActive ? (
            <p className="text-lg font-semibold text-primary">Drop your file here...</p>
          ) : (
            <>
              <p className="text-lg font-semibold text-white mb-1">
                Drag & drop your documents here
              </p>
              <p className="text-sm text-white/50">
                or click to browse
              </p>
            </>
          )}
        </div>

        <div className="flex flex-wrap justify-center gap-2 mt-2 max-w-sm">
          {FORMAT_BADGES.map((ext) => (
            <span
              key={ext}
              className="px-2 py-1 text-xs font-medium bg-white/5 rounded-md text-white/60"
            >
              {ext}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
