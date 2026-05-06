import * as pdfjsLib from 'pdfjs-dist';

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@4.9.155/build/pdf.worker.min.mjs`;

export async function convertPdfToMarkdown(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdf = await loadingTask.promise;

  let fullMarkdown = "";

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();

    const lines: Record<number, pdfjsLib.TextItem[]> = {};
    textContent.items.forEach((item) => {
      if ('str' in item) {
        const y = Math.round(item.transform[5]);
        if (!lines[y]) lines[y] = [];
        lines[y].push(item);
      }
    });

    const sortedY = Object.keys(lines).sort((a, b) => b - a);

    let pageMarkdown = "";

    sortedY.forEach((y) => {
      const lineItems = lines[Number(y)].sort((a, b) => a.transform[4] - b.transform[4]);
      let lineText = lineItems.map(item => item.str).join(" ");

      const maxHeight = Math.max(...lineItems.map(item => Math.abs(item.transform[0])));

      if (maxHeight > 20) {
        lineText = `# ${lineText}`;
      } else if (maxHeight > 15) {
        lineText = `## ${lineText}`;
      }

      pageMarkdown += lineText + "\n";
    });

    fullMarkdown += pageMarkdown + "\n";
  }

  return fullMarkdown;
}