import { useContext } from "react"
import { FileContext } from "../contexts/FileContext"

export default function useFileContext() {
    const context = useContext(FileContext);
    if(!context) 
        throw new Error('FileContext must be used within a FileProvider');

    return context;
}