import { createContext, useState, useMemo, useEffect } from 'react';
import type { ReactNode, Dispatch, SetStateAction, } from "react";
import { stepCount, type FileStepIndexs } from '../constants/fileSteps';

interface FileContextProps {
  files: File[];
  setFiles: Dispatch<SetStateAction<File[]>>;
  activeFile: File | null;
  setActiveFile: Dispatch<SetStateAction<File | null>>;
  activeStatusList: ActiveFileStatus[];
  handleStepStatus<T>(stepIndex: FileStepIndexs, callback: () => Promise<T>): Promise<T>;
  updateActiveFileStatus: (stepIndex: FileStepIndexs, status: ActiveFileStatus) => void;
}

export type ActiveFileStatus = "ready" | "pending" | "success" | "failed";

export const FileContext = createContext<FileContextProps | undefined>(undefined);

export const FileProvider = ({ children }: { children: ReactNode }) => {
  const [files, setFiles] = useState<File[]>([]);
  const [activeFile, setActiveFile] = useState<File | null>(null);
  const [activeStatusList, setActiveStatusList] = useState<ActiveFileStatus[]>(
    Array(stepCount).fill("ready")
  );

  useEffect(() => setActiveStatusList(Array(stepCount).fill("ready")), [activeFile]);

  const updateActiveFileStatus = (stepIndex: FileStepIndexs, status: ActiveFileStatus) => {
    setActiveStatusList(prev => {
      const updated = [...prev];
      updated[stepIndex] = status;
      return updated;
    });
  };

  async function handleStepStatus<T>(stepIndex: FileStepIndexs, callback: () => Promise<T>) {
     try {
      updateActiveFileStatus(stepIndex, 'pending');
      const result = await callback();
      updateActiveFileStatus(stepIndex, 'success');
      return result;
    } catch (error) {
      updateActiveFileStatus(stepIndex, 'failed');
      throw error;
    }
  }

  const value = useMemo(() =>
  ({
    files,
    setFiles,
    activeFile,
    setActiveFile,
    activeStatusList,
    handleStepStatus,
    updateActiveFileStatus
  }),
    [files, activeFile, activeStatusList]
  );

  return (
    <FileContext.Provider value={value}>
      {children}
    </FileContext.Provider>
  );
};
