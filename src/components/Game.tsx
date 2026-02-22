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
	const [level, setLevel] = useState(0)

	function handleNewGame() {
		const icons = shuffleArray([...GAME_ICONS, ...GAME_ICONS])
		setLevel(level + 1)
		setIcons(icons)
		setStatus('game')
		setMovesCount(0)
	}

	function handleWin() {
		setTimeout(() => {
			jsConfetti.addConfetti({
				confettiNumber: 130,
				emojis: ['🤍'],
				emojiSize: 40
			})

			setTimeout(() => {
				setStatus('win')
			}, 300)
		}, 600)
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
					onOpen={handleMakeMove}
					key={level}
				/>
				{status === 'win' && (
					<div className="restart-button">
						<Button
							label="Restart"
							onClick={handleNewGame}
						/>
					</div>
				)}
			</>
		)
	}
}
