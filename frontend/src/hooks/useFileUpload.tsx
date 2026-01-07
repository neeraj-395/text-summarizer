import { useState, useEffect } from "react";
import { pdf_create } from "../services/api";
import { FileStep } from "../constants/fileSteps";
import useFileContext from "./useFileContext";

export function useFileUpload() {
    const [loading, setLoading] = useState(false);
    const [metadata, setMetadata] = useState({});
    const { activeFile, setActiveFile, handleStepStatus } = useFileContext();

    useEffect(() => {
        if (!activeFile) return;
        setLoading(true);

        (async () => {
            try {
                await handleStepStatus(FileStep.Upload, async () => {
                    if (activeFile?.type !== "application/pdf") return;
                    const res = await pdf_create(await activeFile.arrayBuffer());
                    if (res.status === 500) throw new Error("Unable to create PDF");
                    setMetadata(await res.json());
                });
            } catch (error) { 
                console.error(error);
                setActiveFile(null);
            } finally {
                setLoading(false);
            }
        })();
    }, [activeFile]);

    return { metadata, loading };
}
