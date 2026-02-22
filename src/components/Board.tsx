import { useEffect, useRef, useState, type RefObject } from 'react'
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

	function createSound(sound: string, ref: RefObject<HTMLAudioElement | null>) {
		const newSound = new Audio(sound)
		newSound.volume = 0.7
		newSound.preload = 'auto'
		ref.current = newSound
	}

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
		createSound(openSoundWav, openSoundRef)
		createSound(pairSoundWav, pairSoundRef)
	}, [])

	// close opened cards
	useEffect(() => {
		if (opened.length === 2) {
			setTimeout(() => setOpened([]), 800)
		}
	}, [opened])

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
