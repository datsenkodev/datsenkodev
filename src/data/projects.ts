import type { StaticImageData } from 'next/image'
import type { Locale } from './i18n'
import gradientaCover from '../../public/projects/gradienta-cover.svg'
import gradientaImage from '../../public/projects/gradienta.png'
import toTheMoonCover from '../../public/projects/tothemoon-cover.svg'
import toTheMoonImage from '../../public/projects/tothemoon.png'
import traxtioCover from '../../public/projects/traxtio-cover.svg'
import traxtioImage from '../../public/projects/traxtio.png'

export type Project = {
	id: string
	title: string
	description: Record<Locale, string>
	year: string
	category: string
	stack: string[]
	image: StaticImageData
	imageAlt: Record<Locale, string>
	coverImage: StaticImageData
	url?: string
	github?: string
}

export const projects: Project[] = [
	{
		id: '01',
		title: 'Traxtio',
		description: {
			en: 'A custom CRM for lead management, developed on my own from scratch to production across both frontend and backend, with Trello API integration at the core of the workflow.',
			uk: 'Кастомна CRM для роботи з лідами, яку я самостійно розробив з нуля до продакшену - і фронтенд, і бекенд, з інтеграцією Trello API в основі робочого процесу.'
		},
		year: '2025-2026',
		category: 'CRM · Frontend · Backend',
		stack: ['Next.js', 'Nest.js', 'TypeScript', 'Trello API'],
		image: traxtioImage,
		imageAlt: { en: 'Traxtio CRM project preview', uk: 'Прев’ю CRM-проєкту Traxtio' },
		coverImage: traxtioCover
	},
	{
		id: '02',
		title: 'To The Moon',
		description: {
			en: 'A full freelance marketplace platform connecting clients and freelancers through project discovery, task management, communication, billing, and workflow management. I worked across the product experience, building responsive interfaces and interactive flows for project browsing, task execution, profiles, finances, notifications, and proof-of-work submission.',
			uk: 'Повноцінна фриланс-платформа, що поєднує клієнтів і фрилансерів через пошук проєктів, керування задачами, комунікацію, білінг і робочі процеси. Я працював над продуктовим досвідом: створював адаптивні інтерфейси та інтерактивні сценарії для перегляду проєктів, виконання задач, профілів, фінансів, сповіщень і підтвердження виконаної роботи.'
		},
		year: '2025',
		category: 'Marketplace · Frontend',
		stack: ['JS', 'Tailwind', 'SCSS'],
		image: toTheMoonImage,
		imageAlt: {
			en: 'To The Moon freelance marketplace interface',
			uk: 'Інтерфейс фриланс-платформи To The Moon'
		},
		coverImage: toTheMoonCover,
		url: 'https://to-the-moon-dusky.vercel.app/'
	},
	{
		id: '03',
		title: 'Gradienta',
		description: {
			en: 'A bold digital agency website built from the ground up to bring a highly visual design system to life across responsive layouts, interactive sections, motion, and portfolio-driven content. I focused on translating the design into a performant, maintainable frontend while preserving the visual character and smooth user experience across devices.',
			uk: 'Сміливий сайт digital-агенції, створений з нуля, щоб втілити яскраву візуальну дизайн-систему в адаптивних макетах, інтерактивних секціях, анімаціях і портфоліо-контенті. Я зосередився на перенесенні дизайну в продуктивний і підтримуваний фронтенд, зберігши візуальний характер і плавний досвід на всіх пристроях.'
		},
		year: '2025',
		category: 'Agency · Frontend',
		stack: ['JS', 'Gulp', 'SCSS', 'GSAP'],
		image: gradientaImage,
		imageAlt: {
			en: 'Gradienta digital agency website preview',
			uk: 'Прев’ю сайту digital-агенції Gradienta'
		},
		coverImage: gradientaCover,
		url: 'https://gradienta.agency/'
	}
]
