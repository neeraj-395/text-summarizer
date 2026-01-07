import { useEffect, useState } from "react";
import { text_summarizer } from "../services/api";
import { FileStep } from "../constants/fileSteps";
import useFileContext from "./useFileContext";

export type summaryType = 'short' | 'medium' | 'long';

export function useTextSummary(fileText: string | null, type: summaryType) {
	const [loading, setLoading] = useState(false);
	const [summary, setSummary] = useState<string | null>(null);
	const { handleStepStatus } = useFileContext();

	const summaryLength = ({ short: 100, medium: 250, long: 500 })[type];

	useEffect(() => {
		if (!fileText) {
			setSummary(null);
			return;
		};

		setLoading(true);

		(async () => {
			try {
				const response = await handleStepStatus(FileStep.Summarize, async () => {
					return await text_summarizer(fileText, summaryLength);
				});

				await handleStepStatus(FileStep.Done, async () => {
					setSummary(response.text ?? null);
				});
			} catch (error) {
				console.error(error);
				setSummary(null);
			} finally {
				setLoading(false);
			}
		})();

	}, [fileText, summaryLength]);

	return { summary, loading };
}
