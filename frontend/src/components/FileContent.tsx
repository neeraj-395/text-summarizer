import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css"

interface FileContentProps {
	loading: boolean;
	content: string | null;
}

export default function FileContent({ content, loading } : FileContentProps) {

	if (loading) return (
		<>
			<Skeleton count={2} height={16} style={{ marginBottom: '10px', borderRadius: '10px' }} />
			<Skeleton count={2} height={16} width={'80%'} style={{ marginBottom: '10px', borderRadius: '10px' }} />
			<Skeleton count={1} height={16} width={'60%'} style={{ borderRadius: '10px' }} />
		</>
	);

	return (
		<div className='summary__content'>
			{content ? content.trim().split(/\n\s*\n/).map((value, i) => <p key={i}>{value}</p>) :
				(<>
					<p>
						Lorem ipsum, dolor sit amet consectetur adipisicing elit.
						Praesentium esse distinctio autem, inventore repudiandae tenetur nemo,
					</p>
					<p>
						Lorem ipsum dolor sit, amet consectetur adipisicing elit. Consequuntur, culpa?
						Corporis provident omnis tenetur dicta quis, beatae qui exercitationem!
					</p>
				</>)}
		</div>
	)
}