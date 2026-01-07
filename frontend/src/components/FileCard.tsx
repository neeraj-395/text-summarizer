import { useEffect, useState } from 'react';
import useFileContext from '../hooks/useFileContext';

import FileIcon from '../icons/FileIcon';
import '../css/filecard.css'

export default function FileCard({ file }: { file: File }) {
    const { files, setFiles, activeFile, setActiveFile } = useFileContext()
    const [imageUrl, setImageUrl] = useState<string | undefined>();

    const removeFile = (index: number) =>
        setFiles((prev) => prev.filter((_, i) => i !== index));

    useEffect(() => {
        if (file.type.startsWith('image/')) {
            const url = URL.createObjectURL(file);
            setImageUrl(url);

            return () => URL.revokeObjectURL(url);
        }
    }, [file]);

    return (
        <div className="file__container">
            <header className='file__header'>
                <div className='file__title-container'>
                    <div className='file__title-scroll'>
                        {file.name} &nbsp; &nbsp; {file.name}
                    </div>
                </div>
                <button className='file__close' onClick={() => {
                    setActiveFile(null);
                    removeFile(files.indexOf(file));
                }}>
                    <svg width="800px" height="800px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 20L4 4.00003M20 4L4.00002 20" stroke="#000000" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                </button>
            </header>
            <div className='file__content'>
                {imageUrl ? <img className='file__image' src={imageUrl} alt="file preview" /> : <FileIcon size={120} />}
                <div className='file__type'><p>{file.name.split('.').pop()?.toUpperCase() || ''}</p></div>
            </div>
            <footer className='file__footer'>
                <button
                    className='file__button'
                    onClick={() => setActiveFile(file)}
                >
                    <span className='file__button-text'>
                        {
                            activeFile?.name === file.name &&
                                activeFile?.lastModified === file.lastModified
                                ? "Selected" : "Select"
                        }
                    </span>
                </button>
            </footer>
        </div>
    );
}