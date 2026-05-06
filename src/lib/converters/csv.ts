import * as XLSX from 'xlsx';

export async function convertCsvToMarkdown(file: File): Promise<string> {
  const data = await file.arrayBuffer();
  const workbook = XLSX.read(data, { type: 'array' });

  const firstSheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[firstSheetName];
  const rows = XLSX.utils.sheet_to_json(sheet, { header: 1 }) as (string | number | null)[][];

  if (rows.length === 0) {
    return "*The CSV file is empty.*";
  }

  let markdown = "";

  const headers = rows[0];
  const tableData = rows.slice(1);

  markdown += `| ${headers.join(" | ")} |\n`;
  markdown += `| ${headers.map(() => "---").join(" | ")} |\n`;

  tableData.forEach((row) => {
    const formattedRow = headers.map((_, index) => {
      const cell = row[index];
      return cell === undefined || cell === null ? "" : String(cell).replace(/\|/g, "\\|");
    });
    markdown += `| ${formattedRow.join(" | ")} |\n`;
  });

  return markdown;
}