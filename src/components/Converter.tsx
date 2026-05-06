'use client';

import { useState, useCallback } from 'react';
import { useSession } from 'next-auth/react';
import Dropzone from './Dropzone';
import MarkdownPreview from './MarkdownPreview';
import { convertToMarkdown, getFileType } from '@/lib/converters';
import { Loader2 } from 'lucide-react';
import { saveConversion } from '@/app/actions';

export default function Converter() {
  const { data: session } = useSession();
  const [markdown, setMarkdown] = useState('');
  const [fileName, setFileName] = useState('');
  const [isConverting, setIsConverting] = useState(false);
  const [error, setError] = useState('');

  const handleFile = useCallback(async (file: File) => {
    const fileType = getFileType(file.name);
    if (!fileType) {
      setError('Unsupported file type');
      return;
    }

    setFileName(file.name);
    setIsConverting(true);
    setError('');
    setMarkdown('');

    try {
      const result = await convertToMarkdown(file);
      setMarkdown(result);

      if (session?.user?.id) {
        await saveConversion({
          fileName: file.name,
          fileType,
          fileSize: file.size,
          markdown: result,
        });
      }
    } catch (err) {
      console.error('Conversion error:', err);
      setError('Failed to convert file. Please make sure it\'s a valid file.');
    } finally {
      setIsConverting(false);
    }
  }, [session]);

  const handleReset = () => {
    setMarkdown('');
    setFileName('');
    setError('');
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {!markdown && !isConverting && (
        <Dropzone onFileAccepted={handleFile} />
      )}

      {isConverting && (
        <div className="glass rounded-2xl p-12 text-center">
          <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
          <p className="text-lg font-medium text-white">Processing {fileName}...</p>
          <p className="text-sm text-white/50 mt-2">Converting to Markdown</p>
        </div>
      )}

      {error && (
        <div className="glass rounded-2xl p-6 border-red-500/30 bg-red-500/10">
          <p className="text-red-400 text-center">{error}</p>
          <button 
            onClick={handleReset}
            className="mt-4 mx-auto block px-4 py-2 text-sm font-medium bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
          >
            Try Again
          </button>
        </div>
      )}

      {markdown && !isConverting && (
        <MarkdownPreview
          markdown={markdown}
          fileName={fileName}
          onReset={handleReset}
        />
      )}
    </div>
  );
}