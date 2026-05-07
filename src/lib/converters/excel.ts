import * as XLSX from 'xlsx';

export async function convertExcelToMarkdown(file: File): Promise<string> {
  const data = await file.arrayBuffer();
  const workbook = XLSX.read(data);

  let fullMarkdown = '';

  workbook.SheetNames.forEach((sheetName) => {
    const sheet = workbook.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json(sheet, { header: 1 }) as (string | number | null | undefined)[][];

    if (rows.length === 0) {
      fullMarkdown += `# Sheet: ${sheetName}\n\n*This sheet is empty.*\n\n`;
      return;
    }

    fullMarkdown += `# Sheet: ${sheetName}\n\n`;

    const rawHeaders = rows[0];
    const tableData = rows.slice(1);

    // Sanitize headers: replace null/undefined with empty string
    const headers = rawHeaders.map((h) =>
      (h === null || h === undefined ? '' : String(h)).replace(/\|/g, '\\|')
    );

    // Skip sheets where all headers are empty
    if (headers.every(h => h === '')) {
      fullMarkdown += '*This sheet has no header row.*\n\n';
      return;
    }

    fullMarkdown += `| ${headers.join(' | ')} |\n`;
    fullMarkdown += `| ${headers.map(() => '---').join(' | ')} |\n`;

    tableData.forEach((row) => {
      const formattedRow = headers.map((_, index) => {
        const cell = row[index];
        return (cell === undefined || cell === null ? '' : String(cell)).replace(/\|/g, '\\|');
      });
      fullMarkdown += `| ${formattedRow.join(' | ')} |\n`;
    });

    fullMarkdown += '\n\n';
  });

  return fullMarkdown.trim();
}
