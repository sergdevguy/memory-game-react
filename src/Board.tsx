import { useEffect, useState } from 'react'
import Square from './Square'

type BoardType = {
	icons: string[]
	onWin: () => void
	onRestart: () => void
}

export default function Board({ icons, onWin, onRestart }: BoardType) {
	const [count, setCount] = useState(0)
	const [opened, setOpened] = useState<string[]>([])
	const [completed, setCompleted] = useState<string[]>([])

	useEffect(() => {
		if (completed.length === icons.length / 2) {
			onWin()
		}
	}, [completed])

	function handlerRestart() {
		setCount(0)
		setOpened([])
		setCompleted([])
		onRestart()
	}

	function handleOpen(value: string) {
		if (completed.includes(icons[value])) {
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

			if (icons[next[0]] === icons[next[1]]) {
				setCompleted([...completed, icons[next[0]]])

				return []
			}

			return next
		})
	}

	const rows = Array(4)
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
							const cellValue = icons[flatIndex]

							return (
								// <p>l</p>
								<Square
									key={flatIndex}
									icon={icons[flatIndex]}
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
			<div className="board">{rows}</div>
			{completed.length === icons.length / 2 ? (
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
