import { useRef } from "react";
import FileCard from "./FileCard";
import useFileContext from "../hooks/useFileContext";

import '../css/filecarousel.css'
import { LeftArrowIcon, RightArrowIcon } from "../icons/ArrowIcon"

export default function FileCarousel() {
	const { files } = useFileContext();
	const fileListRef = useRef<HTMLUListElement | null>(null);

	return (
		<div className='carousel__section'>
			<button
				className='file__prev'
				onClick={() => fileListRef.current?.scrollBy({ left: -170, behavior: 'smooth' })}
			>
				<LeftArrowIcon />
			</button>
			<ul className='file__list' ref={fileListRef}>
				{files.map((file, index) => (
					<li key={index}><FileCard file={file}/></li>
				))}
			</ul>
			<button
				className='file__next'
				onClick={() => fileListRef.current?.scrollBy({ left: 170, behavior: 'smooth' })}
			>
				<RightArrowIcon />
			</button>
		</div>
	)
}