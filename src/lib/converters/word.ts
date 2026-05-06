import mammoth from 'mammoth';

export async function convertWordToMarkdown(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const result = await (mammoth as any).convertToMarkdown({ arrayBuffer });
  return result.value;
}