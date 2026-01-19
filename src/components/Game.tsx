import JSConfetti from 'js-confetti'
import { useState } from 'react'
import { GAME_ICONS } from '../gameIcons'
import type { Icon } from '../types'
import { shuffleArray } from '../utils'
import Board from './Board'
import { Button } from './Button'
import './Game.scss'

const jsConfetti = new JSConfetti()

export default function Game() {
	const [icons, setIcons] = useState<Icon[]>([])
	const [status, setStatus] = useState('menu')
	const [movesCount, setMovesCount] = useState(0)

	function handleNewGame() {
		const icons = [...GAME_ICONS, ...GAME_ICONS]
		setIcons(shuffleArray(icons))
		setStatus('game')
		setMovesCount(0)
	}

	function handleWin() {
		setStatus('win')

		jsConfetti.addConfetti({
			confettiNumber: 130,
			emojis: ['✨'],
			emojiSize: 60
		})
	}

	function handleMakeMove() {
		setMovesCount(movesCount + 1)
	}

	if (status === 'menu') {
		return (
			<>
				<h1 className="title">Memory Game!</h1>
				<Button
					label="Start"
					onClick={handleNewGame}
				/>
			</>
		)
	} else {
		return (
			<>
				<div className="moves-count">Moves: {movesCount}</div>
				<Board
					icons={icons}
					onWin={handleWin}
					onMove={handleMakeMove}
				/>
				{status === 'win' && (
					<Button
						label="Restart"
						onClick={handleNewGame}
					/>
				)}
			</>
		)
	}
}
