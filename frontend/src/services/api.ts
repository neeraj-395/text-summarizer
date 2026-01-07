import { CreateAPI, ParserAPI } from "./routes";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: 'AIzaSyBE9vpiQRpdHBSZecRQNeYS5ZZNWpPq3EA' })

export const img_parser = async (fileType: string, IMGBuffer: ArrayBuffer) =>
    await fetch(ParserAPI.image, {
        method: 'POST',
        headers: { 'Content-Type': fileType || 'image/*' },
        body: IMGBuffer
    });

export const pdf_create = async (PDFBuffer: ArrayBuffer) => 
    await fetch(CreateAPI.pdf, { 
        method: 'POST',
        headers: { 'Content-Type': 'application/pdf' },
        body: PDFBuffer
    });

export const pdf_parser = async (page: number) =>
    await fetch(ParserAPI.pdf(page), { method: 'GET' });

export const text_summarizer = async (text: string, max_length: number) => {
    return await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `
        Summarize the following text in no more than ${max_length} words.
        Rules:
        - Plain text only (no markdown, no headings, no numbering, no bullet points).
        - Be concise, factual, and neutral.
        - Do not add information that is not in the text.
        - At the end, after a blank line, write "Key points:" followed by a comma-separated 
          list of the main points (short phrases only).

        TEXT START
        ${text}
        TEXT END
        `,
    });
}




