import { CircleInCircle } from './icons/CircleInCircle'
import { CrossDots } from './icons/CrossDots'
import { Diamond } from './icons/Diamond'
import { Grid } from './icons/Grid'
import { InvertedTriangle } from './icons/InvertedTriangle'
import { Plus } from './icons/Plus'
import { SolidDot } from './icons/SolidDot'
import { SquareInSquare } from './icons/SquareInSquare'
import type { Icon } from './types'

export const GAME_ICONS: Icon[] = [
	{ id: 'circle-in-circle', component: CircleInCircle },
	{ id: 'cross-dots', component: CrossDots },
	{ id: 'diamond', component: Diamond },
	{ id: 'grid', component: Grid },
	{ id: 'inverted-triangle', component: InvertedTriangle },
	{ id: 'plus', component: Plus },
	{ id: 'solid-dot', component: SolidDot },
	{ id: 'square-in-square', component: SquareInSquare }
]
