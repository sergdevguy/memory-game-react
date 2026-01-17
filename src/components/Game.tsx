import JSConfetti from 'js-confetti'
import { useState } from 'react'
import { CircleInCircle } from '../icons/CircleInCircle'
import { CrossDots } from '../icons/CrossDots'
import { Diamond } from '../icons/Diamond'
import { Grid } from '../icons/Grid'
import { InvertedTriangle } from '../icons/InvertedTriangle'
import { Plus } from '../icons/Plus'
import { SolidDot } from '../icons/SolidDot'
import { SquareInSquare } from '../icons/SquareInSquare'
import Board from './Board'
import { Button } from './Button'
import { Icon } from './Icon'

const ICONS = [
	CircleInCircle,
	CrossDots,
	Diamond,
	Grid,
	InvertedTriangle,
	Plus,
	SolidDot,
	SquareInSquare
]
const jsConfetti = new JSConfetti()

export default function Game() {
	const [icons, setIcons] = useState<string[] | null>(null)

	function shuffledIcons(array: any[]): any[] {
		const newArray = [...array]
		for (let i = newArray.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1))
			;[newArray[i], newArray[j]] = [newArray[j], newArray[i]]
		}
		return newArray
	}

	function handleNewGame() {
		const icons = [...ICONS, ...ICONS]
		setIcons(shuffledIcons(icons))
	}

	function handleWin() {
		jsConfetti.addConfetti({
			confettiNumber: 130,
			emojis: ['✨'],
			emojiSize: 60
		})
	}

	return (
		<>
			{!icons ? (
				<>
					<Icon />
					<h1 className="title">Memory Game!</h1>
					<Button
						label="Start"
						onClick={handleNewGame}
					/>
				</>
			) : (
				<Board
					icons={icons}
					onWin={handleWin}
					onRestart={handleNewGame}
				/>
			)}
		</>
	)
}
