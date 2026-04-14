/**
 * Data Ingestion Utility
 *
 * Parses Excel (.xlsx) and PDF files into structured JSON.
 * Usage: npx tsx src/scripts/ingest.ts <input-file> [output-file]
 *
 * Examples:
 *   npx tsx src/scripts/ingest.ts data.xlsx public/data/output.json
 *   npx tsx src/scripts/ingest.ts report.pdf public/data/output.json
 */

import * as fs from "fs";
import * as path from "path";

async function parseExcel(filePath: string): Promise<Record<string, unknown>[]> {
  const XLSX = await import("xlsx");
  const workbook = XLSX.readFile(filePath);
  const results: Record<string, unknown>[] = [];

  for (const sheetName of workbook.SheetNames) {
    const sheet = workbook.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json(sheet);
    results.push(
      ...rows.map((row) => ({
        _sheet: sheetName,
        ...(row as Record<string, unknown>),
      }))
    );
  }

  return results;
}

async function parsePDF(filePath: string): Promise<{ pages: string[]; fullText: string }> {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const pdfParse = require("pdf-parse") as (buffer: Buffer) => Promise<{ text: string }>;
  const buffer = fs.readFileSync(filePath);
  const data = await pdfParse(buffer);

  return {
    pages: data.text.split(/\f/).filter((p: string) => p.trim()),
    fullText: data.text,
  };
}

async function main() {
  const [, , inputFile, outputFile] = process.argv;

  if (!inputFile) {
    console.error("Usage: npx tsx src/scripts/ingest.ts <input-file> [output-file]");
    process.exit(1);
  }

  const ext = path.extname(inputFile).toLowerCase();
  let result: unknown;

  if (ext === ".xlsx" || ext === ".xls") {
    console.log(`Parsing Excel: ${inputFile}`);
    result = await parseExcel(inputFile);
  } else if (ext === ".pdf") {
    console.log(`Parsing PDF: ${inputFile}`);
    result = await parsePDF(inputFile);
  } else {
    console.error(`Unsupported file type: ${ext}. Supported: .xlsx, .xls, .pdf`);
    process.exit(1);
  }

  const output = outputFile || inputFile.replace(ext, ".json");
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, JSON.stringify(result, null, 2));
  console.log(`Written to: ${output}`);
}

main().catch(console.error);
