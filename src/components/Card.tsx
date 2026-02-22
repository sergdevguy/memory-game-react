import type { CardProps } from '../types'
import './Card.scss'

export default function Card({ icon, isOpen, isCompleted, onOpen }: CardProps) {
	return (
		<div
			className={`square ${isCompleted ? 'completed' : ''} ${
				isOpen ? 'opened' : ''
			}`}
			onClick={() => onOpen(icon.id)}
		>
			{(isOpen || isCompleted) && (
				<div className="square__card">
					<div className="square__card-filter"></div>
					{icon.component()}
				</div>
			)}
		</div>
	)
}
