type SquareType = {
	value: string
	isOpen?: boolean
	isCompleted?: boolean
	onOpen: () => void
}

export default function Square({
	value,
	isOpen,
	isCompleted,
	onOpen
}: SquareType) {
	return (
		<>
			<div
				className={`square ${isCompleted ? 'completed' : ''}`}
				onClick={onOpen}
			>
				{isOpen || isCompleted ? value : ''}
			</div>
		</>
	)
}
