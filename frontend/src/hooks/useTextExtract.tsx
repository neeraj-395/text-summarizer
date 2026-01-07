import { useState, useEffect } from "react";
import { img_parser, pdf_parser } from "../services/api";
import { FileStep } from "../constants/fileSteps";
import useFileContext from "./useFileContext";

export function useTextExtract(page: number = 0) {
	const [loading, setLoading] = useState(false);
	const [fileText, setFileText] = useState<string | null>(null);
	const { activeFile, handleStepStatus } = useFileContext();

	useEffect(() => {
		if (!activeFile) {
			setFileText(null);
			return;
		}
		setLoading(true);

		(async () => {
			try {
				await handleStepStatus(FileStep.Extract, async () => {
					const response = activeFile?.type === "application/pdf"
						? await pdf_parser(page)
						: await img_parser(activeFile.type, await activeFile.arrayBuffer());
					setFileText(await response.text());
				});
			} catch (error) {
				console.error(error);
				setFileText(null);
			} finally {
				setLoading(false);
			}
		})();

	}, [activeFile, page]);

	return { fileText, loading };
}
