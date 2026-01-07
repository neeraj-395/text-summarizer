import UploadIcon from "../icons/UploadIcon"
import useFileContext from '../hooks/useFileContext';

import '../css/fileupload.css'

export default function FileUpload() {
    const { setFiles } = useFileContext();
    
    const handleFiles = (files: FileList | null) => 
        setFiles((prev) => [...prev, ...Array.from(files ?? [])]);

    return (
        <div
            className='upload__section'
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
                e.preventDefault();
                handleFiles(e.dataTransfer.files)
            }}
        >
            <div
                className='upload__content'
                onClick={() => document.getElementById('uploads')?.click()}
            >
                <UploadIcon size={50} />
                <h4>Drag & Drop image file or browse</h4>
                <p>Supports: JPEG, PNG, PDF, TIFF</p>
            </div>

            <input
                id="uploads"
                className="hidden"
                type="file"
                accept='image/*, application/pdf' multiple
                onChange={(e) => handleFiles(e.target.files)}
            />
        </div>
    )
}