import type { ButtonProps } from '../types'
import './Button.scss'

export function Button({ label, onClick }: ButtonProps) {
	return (
		<button
			className="button"
			onClick={onClick}
		>
			{label}
		</button>
	)
}
