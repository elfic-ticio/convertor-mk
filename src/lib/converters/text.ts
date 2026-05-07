'use client';

const CODE_LANG_MAP: Record<string, string> = {
  py: 'python', js: 'javascript', ts: 'typescript',
  jsx: 'jsx', tsx: 'tsx', java: 'java', go: 'go',
  cpp: 'cpp', cc: 'cpp', cxx: 'cpp', c: 'c', cs: 'csharp',
  php: 'php', rb: 'ruby', rs: 'rust', swift: 'swift',
  kt: 'kotlin', kts: 'kotlin', sh: 'bash', bash: 'bash',
  zsh: 'bash', fish: 'bash', ps1: 'powershell',
  yaml: 'yaml', yml: 'yaml', toml: 'toml', ini: 'ini',
  sql: 'sql', r: 'r', lua: 'lua', dart: 'dart',
  vue: 'vue', svelte: 'svelte', graphql: 'graphql', gql: 'graphql',
  proto: 'protobuf', css: 'css', scss: 'scss', less: 'less',
  sass: 'sass', tf: 'hcl', hcl: 'hcl',
};

const TEXT_EXTENSIONS = new Set([
  'txt', 'md', 'markdown', 'html', 'htm', 'json', 'xml', 'svg',
  ...Object.keys(CODE_LANG_MAP),
]);

export function isTextFile(filename: string): boolean {
  const ext = filename.split('.').pop()?.toLowerCase() || '';
  return TEXT_EXTENSIONS.has(ext);
}

function getExtension(filename: string): string {
  return filename.split('.').pop()?.toLowerCase() || '';
}

function htmlNodeToMarkdown(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) {
    return node.textContent || '';
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return '';

  const el = node as Element;
  const tag = el.tagName.toLowerCase();

  if (tag === 'script' || tag === 'style' || tag === 'head') return '';

  const children = Array.from(el.childNodes).map(htmlNodeToMarkdown).join('');

  switch (tag) {
    case 'h1': return `\n# ${children.trim()}\n\n`;
    case 'h2': return `\n## ${children.trim()}\n\n`;
    case 'h3': return `\n### ${children.trim()}\n\n`;
    case 'h4': return `\n#### ${children.trim()}\n\n`;
    case 'h5': return `\n##### ${children.trim()}\n\n`;
    case 'h6': return `\n###### ${children.trim()}\n\n`;
    case 'p': return `\n${children.trim()}\n\n`;
    case 'strong':
    case 'b': return `**${children}**`;
    case 'em':
    case 'i': return `*${children}*`;
    case 's':
    case 'del': return `~~${children}~~`;
    case 'a': return `[${children}](${el.getAttribute('href') || ''})`;
    case 'img': return `![${el.getAttribute('alt') || ''}](${el.getAttribute('src') || ''})`;
    case 'br': return '\n';
    case 'hr': return '\n---\n\n';
    case 'code': {
      if (el.closest('pre')) return el.textContent || '';
      return `\`${children}\``;
    }
    case 'pre': {
      const codeEl = el.querySelector('code');
      const lang = codeEl?.className.replace('language-', '') || '';
      const code = (codeEl ? codeEl.textContent : el.textContent) || '';
      return `\n\`\`\`${lang}\n${code}\n\`\`\`\n\n`;
    }
    case 'blockquote':
      return '\n' + children.trim().split('\n').map(l => `> ${l}`).join('\n') + '\n\n';
    case 'ul': {
      const items = Array.from(el.children)
        .filter(c => c.tagName.toLowerCase() === 'li')
        .map(li => `- ${Array.from(li.childNodes).map(htmlNodeToMarkdown).join('').trim()}`)
        .join('\n');
      return `\n${items}\n\n`;
    }
    case 'ol': {
      const items = Array.from(el.children)
        .filter(c => c.tagName.toLowerCase() === 'li')
        .map((li, i) => `${i + 1}. ${Array.from(li.childNodes).map(htmlNodeToMarkdown).join('').trim()}`)
        .join('\n');
      return `\n${items}\n\n`;
    }
    case 'li': return children;
    case 'table': return htmlTableToMarkdown(el) + '\n\n';
    case 'thead':
    case 'tbody':
    case 'tfoot': return children;
    case 'tr':
    case 'th':
    case 'td': return children;
    default: return children;
  }
}

function htmlTableToMarkdown(table: Element): string {
  const rows = Array.from(table.querySelectorAll('tr'));
  if (rows.length === 0) return '';

  const allRows = rows.map(row =>
    Array.from(row.querySelectorAll('th, td')).map(cell => (cell.textContent?.trim() || '').replace(/\|/g, '\\|'))
  );

  if (allRows.length === 0) return '';

  const header = allRows[0];
  let md = `| ${header.join(' | ')} |\n`;
  md += `| ${header.map(() => '---').join(' | ')} |\n`;
  for (let i = 1; i < allRows.length; i++) {
    const cells = allRows[i];
    while (cells.length < header.length) cells.push('');
    md += `| ${cells.join(' | ')} |\n`;
  }
  return md;
}

function htmlToMarkdown(html: string): string {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const title = doc.title ? `# ${doc.title}\n\n` : '';
  const body = htmlNodeToMarkdown(doc.body);
  return (title + body).replace(/\n{3,}/g, '\n\n').trim();
}

export async function convertTextToMarkdown(file: File): Promise<string> {
  const ext = getExtension(file.name);
  const text = await file.text();

  if (ext === 'md' || ext === 'markdown') {
    return text;
  }

  if (ext === 'html' || ext === 'htm') {
    return htmlToMarkdown(text);
  }

  if (ext === 'json') {
    try {
      const parsed = JSON.parse(text);
      return `\`\`\`json\n${JSON.stringify(parsed, null, 2)}\n\`\`\``;
    } catch {
      return `\`\`\`json\n${text}\n\`\`\``;
    }
  }

  if (ext === 'xml' || ext === 'svg') {
    return `\`\`\`xml\n${text}\n\`\`\``;
  }

  const lang = CODE_LANG_MAP[ext];
  if (lang) {
    const name = file.name;
    return `# ${name}\n\n\`\`\`${lang}\n${text}\n\`\`\``;
  }

  // Plain text: convert consecutive lines to paragraphs
  return text
    .split(/\n{2,}/)
    .map(block => block.trim())
    .filter(Boolean)
    .join('\n\n');
}
