import { fileStepTexts } from '../constants/fileSteps'
import useFileContext from '../hooks/useFileContext'

import '../css/filestatus.css'

export default function FileStatus() {
  const { activeStatusList } = useFileContext();

  return (
    <div className='status__section'>
      <ul className="status__list">
        {fileStepTexts.map((step, index) => (
          <li
            key={index} 
            className={`status__item ${activeStatusList[index]}`}>
            <span className='status__text'>{step}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}