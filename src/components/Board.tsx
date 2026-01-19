import { useEffect, useState } from 'react'
import type { BoardType, Icon } from '../types'
import './Board.scss'
import Square from './Square'

export default function Board({ icons, onWin, onMove }: BoardType) {
	const [opened, setOpened] = useState<Icon[]>([])
	const [completed, setCompleted] = useState<Icon[]>([])

	useEffect(() => {
		if (completed.length === icons.length / 2) {
			onWin()
		}
	}, [completed])

	useEffect(() => {
		setOpened([])
		setCompleted([])
	}, [icons])

	function handleOpen(value: string) {
		if (completed.includes(icons[value])) {
			return
		}

		if (opened.includes(value)) {
			return
		}

		onMove()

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
							const openedCard = icons[flatIndex]

							return (
								<Square
									key={flatIndex}
									icon={icons[flatIndex]}
									isOpen={flatIndex === opened[0] || flatIndex === opened[1]}
									isCompleted={completed.includes(openedCard)}
									onOpen={() => handleOpen(flatIndex)}
								/>
							)
						})}
				</div>
			)
		})

	return <div className="board">{rows}</div>
}
