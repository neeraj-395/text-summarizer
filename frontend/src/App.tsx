import { useState } from 'react'

import './css/app.css'
import './css/content.css'

import FileUpload from './components/FileUpload'
import FileCarousel from './components/FileCarousel'
import FileStatus from './components/FileStatus'
import FileContent from './components/FileContent'
import PageControl from './components/PageControl'
import useFileContext from './hooks/useFileContext'

import { useFileProcessing, type SummaryType } from './hooks/useFileProcessing'

export default function App() {
  const { files } = useFileContext();

  const [activeOption, setActiveOption] = useState<SummaryType>('short');
  const [currentPage, setCurrentPage] = useState<number>(1);

  const { metadata, summary, loading } = useFileProcessing({page: currentPage, summaryType: activeOption});

  return (
    <div className="container">
      <h2>Document Summarizer</h2>
      <div className='file__loader'>
        {files.length === 0 ? <FileUpload /> : <FileCarousel />}
        <FileStatus />
      </div>
      <div className='content__section'>
        <div className='content__header'>
          <h2>Summary</h2>
          <div className='content__options'>
            {['short', 'medium', 'long'].map((option) => (
              <button key={option} className={
                `content__button ${activeOption === option ? 'active' : ''}`
              }
                onClick={() => setActiveOption(option as SummaryType)}>
                {option[0].toUpperCase() + option.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <FileContent content={summary} loading={loading} />
        <PageControl
          pageCount={(metadata as any)['page_count'] ?? 1}
          currentPage={currentPage}
          onPageChange={(page) => setCurrentPage(page)}
        />
      </div>
    </div>
  );
}