export type SquareType = {
	icon: React.ComponentType
	isOpen?: boolean
	isCompleted?: boolean
	onOpen: () => void
}

export type ButtonProps = {
	label: string
	onClick: () => void
}

export type BoardType = {
	icons: string[]
	onWin: () => void
	onRestart: () => void
}
