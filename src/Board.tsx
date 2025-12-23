import { useEffect, useState } from 'react'
import Square from './Square'

type BoardType = {
	numbers: number[]
	onWin: () => void
	onRestart: () => void
}

export default function Board({ numbers, onWin, onRestart }: BoardType) {
	const [count, setCount] = useState(0)
	const [opened, setOpened] = useState<number[]>([])
	const [completed, setCompleted] = useState<number[]>([])

	useEffect(() => {
		if (completed.length === numbers.length / 2) {
			onWin()
		}
	}, [completed])

	function handlerRestart() {
		setCount(0)
		setOpened([])
		setCompleted([])
		onRestart()
	}

	function handleOpen(value: number) {
		if (completed.includes(numbers[value])) {
			return
		}

		if (opened.includes(value)) {
			return
		}

		setCount(count + 1)

		setOpened(prev => {
			const next = [...prev, value]

			if (next.length === 3) {
				return [value]
			}

			if (numbers[next[0]] === numbers[next[1]]) {
				setCompleted([...completed, numbers[next[0]]])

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
									isCompleted={completed.includes(cellValue)}
									onOpen={() => handleOpen(flatIndex)}
								/>
							)
						})}
				</div>
			)
		})

	return (
		<>
			<div className="moves-count">Moves: {count}</div>
			{board}
			{completed.length === numbers.length / 2 ? (
				<button
					className="restart-button"
					onClick={handlerRestart}
				>
					Restart
				</button>
			) : (
				''
			)}
		</>
	)
}
