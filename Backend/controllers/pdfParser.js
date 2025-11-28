// controllers/pdfParser.js
import fs from "fs";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs"; // ✅ Use legacy build

export async function extractTextFromPDF(filePath) {
  try {
    const data = new Uint8Array(fs.readFileSync(filePath));

    // ✅ Use legacy build’s API
    const pdf = await pdfjsLib.getDocument({ data }).promise;

    let fullText = "";
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      fullText += content.items.map((item) => item.str).join(" ") + "\n";
    }

    console.log("✅ Extracted text length:", fullText.length);
    return fullText;
  } catch (err) {
    console.error("❌ Error parsing PDF:", err);
    throw err;
  }
}
