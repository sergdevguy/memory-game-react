type SquareType = {
	value: number
	isOpen?: boolean
	onOpen: () => void
}

export default function Square({ value, isOpen, onOpen }: SquareType) {
	return (
		<>
			<div
				className="square"
				onClick={onOpen}
			>
				{value}
				{/* {isOpen ? value : ''} */}
			</div>
		</>
	)
}
