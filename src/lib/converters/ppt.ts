import JSZip from 'jszip';

export async function convertPptToMarkdown(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const zip = await JSZip.loadAsync(arrayBuffer);

  let fullMarkdown = "";

  const slideFiles = Object.keys(zip.files).filter(name =>
    name.startsWith('ppt/slides/slide') && name.endsWith('.xml')
  );

  if (slideFiles.length === 0) {
    return "*No processable slides found in this file.*";
  }

  slideFiles.sort((a, b) => {
    const numA = parseInt(a.match(/slide(\d+)\.xml/)?.[1] || "0");
    const numB = parseInt(b.match(/slide(\d+)\.xml/)?.[1] || "0");
    return numA - numB;
  });

  const parser = new DOMParser();

  for (const slidePath of slideFiles) {
    const slideXmlString = await zip.file(slidePath)?.async('string');
    if (!slideXmlString) continue;

    const xmlDoc = parser.parseFromString(slideXmlString, 'text/xml');
    const textNodes = xmlDoc.querySelectorAll('t');
    let slideText = "";

    textNodes.forEach(node => {
      slideText += node.textContent + " ";
    });

    const slideNumber = slidePath.match(/slide(\d+)\.xml/)?.[1] || "0";
    fullMarkdown += `### Slide ${slideNumber}\n\n${slideText.trim() || '*No text*'}\n\n---\n\n`;
  }

  return fullMarkdown;
}