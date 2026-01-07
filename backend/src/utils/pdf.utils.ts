import path from "node:path"
import { fileURLToPath } from "node:url";
import * as pdfJsLib from "pdfjs-dist/legacy/build/pdf.mjs"

export type PDFDocumentProxy = pdfJsLib.PDFDocumentProxy;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CMAP_URL = path.join(__dirname, "../../node_modules/pdfjs-dist/cmaps/");
const FONT_URL = path.join(__dirname, "../../node_modules/pdfjs-dist/standard_fonts/");

export async function createPDFDocument(pdfBuffer: ArrayBuffer) {
    return await pdfJsLib.getDocument({ 
        data: pdfBuffer,
        cMapUrl: CMAP_URL,
        cMapPacked: true,
        standardFontDataUrl: FONT_URL
    }).promise;
}

export async function PDFtoIMGBuffer(pdf: pdfJsLib.PDFDocumentProxy, pageNum: number)  {
    const page = await pdf.getPage(pageNum);
    const viewport = page.getViewport({ scale: 2.0 });
    const canvasAndContext = (pdf.canvasFactory as any ).create(
        viewport.width, viewport.height
    );

    await page.render({  
        canvas: (canvasAndContext.canvas as any),
        canvasContext: (canvasAndContext.context as any), 
        viewport,
    }).promise

    page.cleanup();

    return canvasAndContext.canvas.toBuffer("image/png");
}
