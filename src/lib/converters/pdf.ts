import * as pdfjsLib from 'pdfjs-dist';

if (typeof window !== 'undefined') {
  pdfjsLib.GlobalWorkerOptions.workerSrc =
    `https://cdn.jsdelivr.net/npm/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;
}

interface TextItemType {
  str?: string;
  transform?: number[];
  height?: number;
}

export async function convertPdfToMarkdown(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdf = await loadingTask.promise;

  let fullMarkdown = '';

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();

    const lines: Record<number, TextItemType[]> = {};
    textContent.items.forEach((item) => {
      if (item && typeof item === 'object' && 'str' in item) {
        const textItem = item as TextItemType;
        if (textItem.str?.trim() && textItem.transform) {
          // Round to nearest 2px to group items on the same visual line
          const y = Math.round(textItem.transform[5] / 2) * 2;
          if (!lines[y]) lines[y] = [];
          lines[y].push(textItem);
        }
      }
    });

    const sortedY = Object.keys(lines).sort((a, b) => Number(b) - Number(a));

    let pageMarkdown = '';

    sortedY.forEach((y) => {
      const lineItems = lines[Number(y)].sort(
        (a, b) => (a.transform?.[4] || 0) - (b.transform?.[4] || 0)
      );

      let lineText = lineItems
        .map(item => item.str || '')
        .join('')
        .replace(/\s+/g, ' ')
        .trim();

      if (!lineText) return;

      // Use height field if available, otherwise fall back to transform[0] scale
      const maxHeight = Math.max(
        ...lineItems.map(item =>
          item.height ? item.height : Math.abs(item.transform?.[0] || 0)
        )
      );

      if (maxHeight > 18) {
        lineText = `# ${lineText}`;
      } else if (maxHeight > 13) {
        lineText = `## ${lineText}`;
      }

      pageMarkdown += lineText + '\n';
    });

    if (pageMarkdown.trim()) {
      fullMarkdown += pageMarkdown + '\n';
    }
  }

  return fullMarkdown.trim();
}
