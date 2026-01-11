import JSConfetti from 'js-confetti'
import { useState } from 'react'
import Board from './Board'

const ICONS = ['🍎', '🍌', '🍒', '🍇', '🍉', '🍑', '🍋', '🥭']
const jsConfetti = new JSConfetti()

export default function Game() {
	const [icons, setIcons] = useState<string[] | null>(null)

	function shuffledIcons(array: string[]): string[] {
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
			{!icons && <h1 className="title">Memory Game!</h1>}
			{!icons ? (
				<button
					className="start-button"
					onClick={handleNewGame}
				>
					Start
				</button>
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
