import { useEffect, useState } from 'react'
import type { BoardType } from '../types'
import './Board.scss'
import Square from './Square'

export default function Board({ icons, onWin, onOpen }: BoardType) {
	const [opened, setOpened] = useState<number[]>([])
	const [completed, setCompleted] = useState<number[]>([])

	// check win
	useEffect(() => {
		if (completed.length === icons.length) {
			onWin()
		}
	}, [completed])

	// if get new icons reset state
	useEffect(() => {
		setOpened([])
		setCompleted([])
	}, [icons])

	// reacting on open card
	useEffect(() => {
		if (opened.length !== 2) {
			return
		}

		const isOpenedCompleted = icons[opened[0]].id === icons[opened[1]].id
		if (isOpenedCompleted) {
			setCompleted([...completed, ...opened])
			setOpened([])
		} else {
			setTimeout(() => setOpened([]), 800)
		}
	}, [opened])

	function handleOpen(value: number) {
		if (
			opened.includes(value) ||
			completed.includes(value) ||
			opened.length === 2
		) {
			return
		}

		onOpen()
		setOpened([...opened, value])
	}

	const cards = icons.map((icon, index) => {
		return (
			<Square
				key={index}
				icon={icon}
				isOpen={opened.includes(index)}
				isCompleted={completed.includes(index)}
				onOpen={() => handleOpen(index)}
			/>
		)
	})

	return <div className="board">{cards}</div>
}
