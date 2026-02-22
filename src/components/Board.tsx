import { useEffect, useRef, useState, type RefObject } from 'react'
import type { BoardType } from '../types'
import './Board.scss'
import Card from './Card'
import openSoundWav from '/sounds/open.wav'
import pairSoundWav from '/sounds/pair.wav'

export default function Board({ icons, onWin, onOpen }: BoardType) {
	const [opened, setOpened] = useState<number[]>([])
	const [completed, setCompleted] = useState<number[]>([])
	const openSoundRef = useRef<HTMLAudioElement | null>(null)
	const pairSoundRef = useRef<HTMLAudioElement | null>(null)

	function playSound(sound: RefObject<HTMLAudioElement | null>) {
		if (sound.current) {
			sound.current.currentTime = 0
			sound.current.play()
		}
	}

	function handleOpen(value: number) {
		if (
			opened.includes(value) ||
			completed.includes(value) ||
			opened.length === 2
		) {
			return
		}

		playSound(openSoundRef)

		onOpen()
		const nextOpened = [...opened, value]
		setOpened(nextOpened)

		if (nextOpened.length !== 2) {
			return
		}

		const isPair = icons[nextOpened[0]].id === icons[nextOpened[1]].id
		if (isPair) {
			playSound(pairSoundRef)

			const nextCompleted = [...completed, ...nextOpened]
			setCompleted(nextCompleted)
			setOpened([])

			if (nextCompleted.length === icons.length) {
				onWin()
			}
		}
	}

	// init sounds
	useEffect(() => {
		const open = new Audio(openSoundWav)
		open.volume = 0.7
		open.preload = 'auto'
		openSoundRef.current = open

		const pair = new Audio(pairSoundWav)
		pair.volume = 0.7
		pair.preload = 'auto'
		pairSoundRef.current = pair
	}, [])

	// close opened cards
	useEffect(() => {
		if (opened.length === 2) {
			setTimeout(() => setOpened([]), 800)
		}
	}, [opened])

	return (
		<div className="board">
			{icons.map((icon, index) => {
				return (
					<Card
						key={index}
						icon={icon}
						isOpen={opened.includes(index)}
						isCompleted={completed.includes(index)}
						onOpen={() => handleOpen(index)}
					/>
				)
			})}
		</div>
	)
}
