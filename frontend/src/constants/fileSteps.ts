export const fileStepTexts: readonly string[] = [
  "File uploading",
  "Extracting text",
  "Summarizing document",
  "Summary ready"
];

// mimicking enum-like structure
export const FileStep: Record<string, FileStepIndexs> = {
  Upload: 0,
  Extract: 1,
  Summarize: 2,
  Done: 3
} as const;

export type FileStepIndexs = 0 | 1 | 2 | 3;
export const stepCount = fileStepTexts.length;

