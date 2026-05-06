export { convertPdfToMarkdown } from './pdf';
export { convertWordToMarkdown } from './word';
export { convertExcelToMarkdown } from './excel';
export { convertPptToMarkdown } from './ppt';
export { convertCsvToMarkdown } from './csv';

export type FileType = 'pdf' | 'word' | 'excel' | 'ppt' | 'csv';

export function getFileType(filename: string): FileType | null {
  const ext = filename.split('.').pop()?.toLowerCase();
  const typeMap: Record<string, FileType> = {
    pdf: 'pdf',
    xlsx: 'excel',
    xls: 'excel',
    docx: 'word',
    pptx: 'ppt',
    csv: 'csv'
  };
  return ext ? typeMap[ext] || null : null;
}

export async function convertToMarkdown(file: File): Promise<string> {
  const fileType = getFileType(file.name);
  
  switch (fileType) {
    case 'pdf':
      const { convertPdfToMarkdown } = await import('./pdf');
      return convertPdfToMarkdown(file);
    case 'word':
      const { convertWordToMarkdown } = await import('./word');
      return convertWordToMarkdown(file);
    case 'excel':
      const { convertExcelToMarkdown } = await import('./excel');
      return convertExcelToMarkdown(file);
    case 'ppt':
      const { convertPptToMarkdown } = await import('./ppt');
      return convertPptToMarkdown(file);
    case 'csv':
      const { convertCsvToMarkdown } = await import('./csv');
      return convertCsvToMarkdown(file);
    default:
      throw new Error('Unsupported file type');
  }
}