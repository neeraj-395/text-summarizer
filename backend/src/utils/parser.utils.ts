import path from "node:path";
import { fileURLToPath } from "node:url"
import * as Tesseract from "tesseract.js"
import { createPDFDocument, type PDFDocumentProxy, PDFtoIMGBuffer } from "./pdf.utils.ts";

let worker: Tesseract.Worker | null;
const _dirname = path.dirname(fileURLToPath(import.meta.url));

const worker_init = (async () => {
    worker = await Tesseract.createWorker({
        langPath: path.resolve(_dirname, "../assets/eng.traineddata.gz"),
        corePath: 'tesseract.js-core/tesseract-core-simd.wasm.js',
    });
    await worker.loadLanguage('eng');
    await worker.initialize('eng');
})();

export class IMGParser {
    static async parser(image: Tesseract.ImageLike) {
        await worker_init;
        if(!worker) throw new Error('Worker not initialized.');
        return (await worker.recognize(image)).data;
    }

    static async terminate() {
        if(!worker) return;
        await worker.terminate();
        worker = null;
    }
}

export class PDFParser {
    private static pdfDoc: PDFDocumentProxy | null = null;
    private static pages: Record<number, string> = {};

    static async create(pdfBuffer: ArrayBuffer) {
        await this.terminate();
        this.pdfDoc = await createPDFDocument(pdfBuffer);
        this.pages = {};
        return {
            ...(await this.pdfDoc.getMetadata()),
            page_count: this.pdfDoc.numPages
        }
    }

    static async parser(page: number) {
        if(!this.pdfDoc) throw new Error('No document loaded.');

        if(page < 1 || page > this.pdfDoc.numPages) {
            throw new Error(`Invalid page number: ${page}`);
        }

        if(!(page in this.pages)) {
            const buffer = await PDFtoIMGBuffer(this.pdfDoc, page);
            if(!buffer) throw new Error(`Failed to parse page ${page}.`);
            const text = (await IMGParser.parser(buffer)).text;
            this.pages[page] = text;
            return text;
        }

        return this.pages[page];
    }

    static async terminate() {
        if(!this.pdfDoc) return;
        await this.pdfDoc.cleanup();
        this.pdfDoc = null;
        this.pages = {};
    }
}