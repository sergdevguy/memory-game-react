import type { SquareType } from '../types'
import './Square.scss'

export default function Square({
	icon,
	isOpen,
	isCompleted,
	onOpen
}: SquareType) {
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
