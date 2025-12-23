import { useState } from 'react'
import Board from './Board'

export default function Game() {
	const NUMBERS = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8]
	const [numbers, setNumbers] = useState<number[] | null>(null)

	function shuffledNumbers(array: number[]): number[] {
		const newArray = [...array]
		for (let i = newArray.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1))
			;[newArray[i], newArray[j]] = [newArray[j], newArray[i]]
		}
		return newArray
	}

	function handleStart() {
		setNumbers(shuffledNumbers(NUMBERS))
	}

	return (
		<>
			<h1 className="title">Memory Game!</h1>
			{!numbers ? (
				<button onClick={handleStart}>Start game</button>
			) : (
				<Board numbers={numbers} />
			)}
		</>
	)
}
