export { convertPdfToMarkdown } from './pdf';
export { convertWordToMarkdown } from './word';
export { convertExcelToMarkdown } from './excel';
export { convertPptToMarkdown } from './ppt';
export { convertCsvToMarkdown } from './csv';
export { convertTextToMarkdown, isTextFile } from './text';

export type FileType = 'pdf' | 'word' | 'excel' | 'ppt' | 'csv' | 'text';

const EXTENSION_MAP: Record<string, FileType> = {
  // Office / document
  pdf: 'pdf',
  docx: 'word',
  doc: 'word',
  xlsx: 'excel',
  xls: 'excel',
  pptx: 'ppt',
  csv: 'csv',
  // Plain text & markdown
  txt: 'text',
  md: 'text',
  markdown: 'text',
  // Web
  html: 'text',
  htm: 'text',
  // Data formats
  json: 'text',
  xml: 'text',
  svg: 'text',
  yaml: 'text',
  yml: 'text',
  toml: 'text',
  ini: 'text',
  // Code
  py: 'text',
  js: 'text',
  jsx: 'text',
  ts: 'text',
  tsx: 'text',
  java: 'text',
  go: 'text',
  cpp: 'text',
  cc: 'text',
  cxx: 'text',
  c: 'text',
  cs: 'text',
  php: 'text',
  rb: 'text',
  rs: 'text',
  swift: 'text',
  kt: 'text',
  kts: 'text',
  sh: 'text',
  bash: 'text',
  zsh: 'text',
  fish: 'text',
  ps1: 'text',
  sql: 'text',
  r: 'text',
  lua: 'text',
  dart: 'text',
  vue: 'text',
  svelte: 'text',
  graphql: 'text',
  gql: 'text',
  proto: 'text',
  css: 'text',
  scss: 'text',
  less: 'text',
  sass: 'text',
  tf: 'text',
  hcl: 'text',
};

export function getFileType(filename: string): FileType | null {
  const ext = filename.split('.').pop()?.toLowerCase();
  return ext ? EXTENSION_MAP[ext] ?? null : null;
}

export async function convertToMarkdown(file: File): Promise<string> {
  const fileType = getFileType(file.name);

  switch (fileType) {
    case 'pdf': {
      const { convertPdfToMarkdown } = await import('./pdf');
      return convertPdfToMarkdown(file);
    }
    case 'word': {
      const { convertWordToMarkdown } = await import('./word');
      return convertWordToMarkdown(file);
    }
    case 'excel': {
      const { convertExcelToMarkdown } = await import('./excel');
      return convertExcelToMarkdown(file);
    }
    case 'ppt': {
      const { convertPptToMarkdown } = await import('./ppt');
      return convertPptToMarkdown(file);
    }
    case 'csv': {
      const { convertCsvToMarkdown } = await import('./csv');
      return convertCsvToMarkdown(file);
    }
    case 'text': {
      const { convertTextToMarkdown } = await import('./text');
      return convertTextToMarkdown(file);
    }
    default:
      throw new Error(`Unsupported file type: ${file.name}`);
  }
}
