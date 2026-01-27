import { useEffect, useRef, useState } from 'react'
import type { BoardType } from '../types'
import './Board.scss'
import Square from './Square'
import openSoundWav from '/sounds/open.wav'
import pairSoundWav from '/sounds/pair.wav'

export default function Board({ icons, onWin, onOpen }: BoardType) {
	const [opened, setOpened] = useState<number[]>([])
	const [completed, setCompleted] = useState<number[]>([])
	const openSoundRef = useRef<HTMLAudioElement | null>(null)
	const pairSoundRef = useRef<HTMLAudioElement | null>(null)

	useEffect(() => {
		const soundOpen = new Audio(openSoundWav)
		soundOpen.volume = 0.7
		soundOpen.preload = 'auto'
		openSoundRef.current = soundOpen

		const soundPair = new Audio(pairSoundWav)
		soundPair.volume = 0.7
		soundPair.preload = 'auto'
		pairSoundRef.current = soundPair
	}, [])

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
			if (pairSoundRef.current) {
				pairSoundRef.current.currentTime = 0
				pairSoundRef.current.play()
			}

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

		if (openSoundRef.current) {
			openSoundRef.current.currentTime = 0
			openSoundRef.current.play()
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
