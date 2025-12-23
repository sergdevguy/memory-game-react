import { useState } from 'react'
import Square from './Square'

type BoardType = {
	numbers: number[]
}

export default function Board({ numbers }: BoardType) {
	const [opened, setOpened] = useState<number[]>([])

	function handleOpen(value: number) {
		setOpened(prev => {
			const next = [...prev, value]

			if (next.length === 2) {
				if (numbers[next[0]] === numbers[next[1]]) {
					alert('GOOD!')
				}
				return []
			}

			return next
		})
	}

	const board = Array(4)
		.fill(null)
		.map((_, rowIndex) => {
			return (
				<div
					key={rowIndex}
					className="board-row"
				>
					{Array(4)
						.fill(null)
						.map((_, colIndex) => {
							const flatIndex = rowIndex * 4 + colIndex
							const cellValue = numbers[flatIndex]

							return (
								<Square
									key={flatIndex}
									value={cellValue}
									isOpen={flatIndex === opened[0] || flatIndex === opened[1]}
									onOpen={() => handleOpen(flatIndex)}
								/>
							)
						})}
				</div>
			)
		})

	return (
		<>
			{opened}
			{board}
		</>
	)
}
