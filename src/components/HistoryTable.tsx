'use client';

import { FileText, Download, Copy, Trash2 } from 'lucide-react';
import { useState } from 'react';

interface Conversion {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  createdAt: Date;
  markdown: string;
}

interface HistoryTableProps {
  conversions: Conversion[];
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

const fileTypeColors: Record<string, string> = {
  pdf: 'bg-red-500/20 text-red-400',
  word: 'bg-blue-500/20 text-blue-400',
  excel: 'bg-green-500/20 text-green-400',
  ppt: 'bg-orange-500/20 text-orange-400',
  csv: 'bg-purple-500/20 text-purple-400',
};

export default function HistoryTable({ conversions }: HistoryTableProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (markdown: string, id: string) => {
    await navigator.clipboard.writeText(markdown);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownload = (markdown: string, fileName: string) => {
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName.replace(/\.[^/.]+$/, "") + ".md";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (conversions.length === 0) {
    return (
      <div className="glass rounded-xl p-12 text-center">
        <FileText className="w-12 h-12 text-white/20 mx-auto mb-4" />
        <p className="text-white/60">No conversions yet</p>
        <p className="text-sm text-white/40 mt-2">Go to home to convert your first file</p>
      </div>
    );
  }

  return (
    <div className="glass rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left p-4 text-sm font-medium text-white/60">File</th>
              <th className="text-left p-4 text-sm font-medium text-white/60">Type</th>
              <th className="text-left p-4 text-sm font-medium text-white/60">Size</th>
              <th className="text-left p-4 text-sm font-medium text-white/60">Date</th>
              <th className="text-right p-4 text-sm font-medium text-white/60">Actions</th>
            </tr>
          </thead>
          <tbody>
            {conversions.map((conversion) => (
              <tr key={conversion.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="p-4">
                  <span className="font-medium text-white">{conversion.fileName}</span>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 text-xs font-medium rounded-md ${fileTypeColors[conversion.fileType] || 'bg-white/10'}`}>
                    {conversion.fileType.toUpperCase()}
                  </span>
                </td>
                <td className="p-4 text-white/60 text-sm">
                  {formatFileSize(conversion.fileSize)}
                </td>
                <td className="p-4 text-white/60 text-sm">
                  {formatDate(conversion.createdAt)}
                </td>
                <td className="p-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => handleCopy(conversion.markdown, conversion.id)}
                      className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                      title="Copy markdown"
                    >
                      {copiedId === conversion.id ? (
                        <span className="text-xs text-green-400">Copied!</span>
                      ) : (
                        <Copy className="w-4 h-4 text-white/60" />
                      )}
                    </button>
                    <button
                      onClick={() => handleDownload(conversion.markdown, conversion.fileName)}
                      className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                      title="Download markdown"
                    >
                      <Download className="w-4 h-4 text-white/60" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}