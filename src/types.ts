import type { JSX } from 'react'

export type SquareType = {
	icon: Icon
	isOpen?: boolean
	isCompleted?: boolean
	onOpen: () => void
}

export type ButtonProps = {
	label: string
	onClick: () => void
}

export type BoardType = {
	icons: Icon[]
	onWin: () => void
	onRestart: () => void
	onMove: () => void
}

export type Icon = {
	id: string
	component: () => JSX.Element
}
