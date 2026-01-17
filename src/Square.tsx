type SquareType = {
	icon: React.ComponentType
	isOpen?: boolean
	isCompleted?: boolean
	onOpen: () => void
}

export default function Square({
	icon: Icon,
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
				{isOpen || isCompleted ? (
					<div className="square__card">
						<div className="square__card-filter"></div>
						<Icon />
					</div>
				) : (
					''
				)}
			</div>
		</>
	)
}
