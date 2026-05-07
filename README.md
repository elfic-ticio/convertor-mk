# Office2MD — Document to Markdown Converter

Convert any document to clean Markdown. Runs entirely in your browser — your files never leave your machine.

**Live demo → [convertor-mk.vercel.app](https://convertor-mk.vercel.app)**

---

## What it does

Paste or drop a file, get Markdown. No account, no server, no waiting.

Supported formats (30+):

| Category      | Formats                                                       |
| ------------- | ------------------------------------------------------------- |
| Documents     | PDF, DOCX, DOC, ODT, RTF                                      |
| Spreadsheets  | XLSX, XLS, ODS, CSV                                           |
| Presentations | PPTX, PPT, ODP                                                |
| Web           | HTML, HTM                                                     |
| Data          | JSON, XML, YAML, TOML                                         |
| Code          | .py, .js, .ts, .go, .rs, .java, .cpp, .c, .rb, .php, and more |
| Plain text    | TXT, MD                                                       |

## How it works

Everything runs client-side via WebAssembly and browser APIs — no file is ever uploaded to a server.

1. Drop or select your file
2. The converter parses it in-browser
3. Copy or download the resulting Markdown

## Stack

| Layer      | Tech                              |
| ---------- | --------------------------------- |
| Framework  | Next.js / React                   |
| Language   | TypeScript                        |
| Conversion | Client-side (browser APIs + WASM) |
| Deploy     | Vercel                            |

## Run locally

```bash
git clone https://github.com/elfic-ticio/convertor-mk
cd convertor-mk
npm install
npm run dev
```

License
MIT
