import { useState, useEffect } from "react";
import { pdf_create, pdf_parser, img_parser, text_summarizer } from "../services/api";
import { FileStep } from "../constants/fileSteps";
import useFileContext from "./useFileContext";

export type SummaryType = "short" | "medium" | "long";

interface UseFileProcessingOptions {
    page?: number;
    summaryType?: SummaryType;
}

export function useFileProcessing({ page = 0, summaryType = 'short' }: UseFileProcessingOptions) {
    const [loading, setLoading] = useState(false);
    const [metadata, setMetadata] = useState<Record<string, any>>({});
    const [fileText, setFileText] = useState<string | null>(null);
    const [summary, setSummary] = useState<string | null>(null);

    let fileUploadStep: Promise<void>;

    const { activeFile, setActiveFile, handleStepStatus } = useFileContext();
    const summaryLength = { short: 100, medium: 250, long: 500 }[summaryType];

    useEffect(() => {
        if (!activeFile) {
            setMetadata({});
            setFileText(null);
            setSummary(null);
            return;
        }

        setLoading(true);

        fileUploadStep = (async () => {
            try {
                await handleStepStatus(FileStep.Upload, async () => {
                    if (activeFile.type !== "application/pdf") return;
                    const res = await pdf_create(await activeFile.arrayBuffer());
                    if (res.status === 500) throw new Error("Unable to create PDF");
                    setMetadata(await res.json());
                });
            } catch (error) {
                console.error(error);
                setActiveFile(null);
                setLoading(false);
            }
        })();
    }, [activeFile]);

    useEffect(() => {
        if (!activeFile) return;
        if (!loading) setLoading(true);

        (async () => {
            try {
                await fileUploadStep;
                await handleStepStatus(FileStep.Extract, async () => {
                    const response = activeFile.type === "application/pdf"
                        ? await pdf_parser(page)
                        : await img_parser(activeFile.type, await activeFile.arrayBuffer());

                    setFileText(await response.text());
                });
            } catch (error) {
                console.error(error);
                setFileText(null);
                setLoading(false);
            } finally {
                setLoading(false);
            }
        })();
    }, [activeFile, page]);

    useEffect(() => {
        if (!fileText) return;

        (async () => {
            if (!loading) setLoading(true);
            try {
                const result = await handleStepStatus(FileStep.Summarize, async () => {
                    return await text_summarizer(fileText, summaryLength);
                });

                await handleStepStatus(FileStep.Done, async () => {
                    setSummary(result.text ?? null);
                });
            } catch (error) {
                console.error(error);
                setSummary(null);
            } finally {
                setLoading(false);
            }
        })();
    }, [fileText, summaryLength]);

    return { metadata, fileText, summary, loading };
}
