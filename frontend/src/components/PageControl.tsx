import { LeftArrowIcon, RightArrowIcon } from "../icons/ArrowIcon"

interface PageControlProps {
    pageCount: number;
    currentPage: number,
    onPageChange: (page: number) => void;
}

export default function PageControl({ pageCount, currentPage, onPageChange}: PageControlProps) {
    return (
        <div className="summary__footer">
        <div className="summary__control">
          <button className="summary__prev"
            onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
            disabled={currentPage === 0}
          >
            <LeftArrowIcon/>
          </button>
          <button className="summary__page">{currentPage}</button>
          <button className="summary__next"
            disabled={currentPage === pageCount}
            onClick={() => onPageChange(Math.min(currentPage + 1, pageCount))}
          >
            <RightArrowIcon/>
          </button>
        </div>
      </div>
    )
}