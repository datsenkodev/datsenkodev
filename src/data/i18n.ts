import { site } from './site'

export const locales = ['en', 'uk'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'en'

export const localePaths: Record<Locale, string> = { en: '/', uk: '/uk' }
export const localeLabels: Record<Locale, string> = { en: 'EN', uk: 'UA' }
export const localeNames: Record<Locale, string> = {
	en: 'English',
	uk: 'Українська'
}

export function localeFromPath(pathname: string | null | undefined): Locale {
	return pathname === '/uk' || pathname?.startsWith('/uk/') ? 'uk' : 'en'
}

const en = {
	name: 'Datsenko Dmytro',
	seo: {
		title: `Datsenko Dmytro - ${site.role}`,
		description:
			'Fullstack engineer building thoughtful, high-performance digital products with React, Next.js, Nest.js, and TypeScript.'
	},
	loader: 'There’s nothing to load, just flexin’',
	location: 'Ukraine · working worldwide',
	availability: 'Open to freelance and full-time opportunities',
	nav: [
		{ label: 'About', href: '#about' },
		{ label: 'Stack', href: '#stack' },
		{ label: 'Work', href: '#work' },
		{ label: 'Reviews', href: '#reviews' },
		{ label: 'Contact', href: '#contact' }
	],
	header: {
		contact: 'Let’s talk',
		backToTop: 'back to top',
		openMenu: 'Open menu',
		closeMenu: 'Close menu',
		menu: 'Menu',
		close: 'Close',
		menuKicker: 'Explore / Portfolio',
		primaryNav: 'Primary navigation',
		mobileNav: 'Mobile navigation',
		language: 'Language'
	},
	hero: {
		titleStart: 'I build digital products that feel clear, fast, and ',
		titleAccent: 'human',
		titleEnd: '.',
		description:
			'Fullstack engineer crafting thoughtful products with React, Next.js, Nest.js, and TypeScript - from product logic to the final interaction.',
		cta: 'Selected work',
		index: 'Portfolio'
	},
	about: {
		label: 'About',
		title: ['Engineering with a', 'product point of view.'],
		paragraphs: [
			'I’m a fullstack engineer focused on building digital products that are clear, fast, and built to last. I work across UI, backend, architecture, performance, and the details that turn a good interface into a great one.',
			'I care about writing clean, maintainable code, building solid component systems, and making every interaction feel deliberate - without sacrificing performance or simplicity.'
		],
		facts: [
			['Focus', 'Fullstack, UX & product'],
			['Based', 'Ukraine / Remote'],
			['Experience', '2022 - Present']
		]
	},
	stack: {
		label: 'Stack',
		title: 'Tools are temporary.',
		accent: 'Good decisions last.',
		groups: ['Frontend', 'Backend', 'State / Data', 'Motion / UI', 'Tools']
	},
	work: {
		label: 'Selected work',
		title: ['A selection of recent', 'product work.'],
		intro: [
			'Built with care for the interface,',
			'the system behind it, and the people using it.'
		],
		view: 'View',
		viewProject: 'View project',
		source: 'Source',
		hoverHint: 'Hover to reveal',
		stack: 'Technology stack'
	},
	principles: {
		label: 'How I work',
		title: ['Quietly rigorous.', 'Always intentional.'],
		items: [
			[
				'Performance',
				'Speed is part of the product, considered in every architectural and interface decision.'
			],
			[
				'Clarity',
				'Simple paths, direct language, and systems that make complex products feel intuitive.'
			],
			[
				'Communication',
				'Clear, proactive communication is one of my strongest qualities. I keep people informed, explain decisions simply, and make collaboration feel easy.'
			],
			[
				'Longevity',
				'Maintainable foundations that let teams move quickly long after launch.'
			]
		]
	},
	reviews: {
		label: 'Reviews',
		title: 'Kind words from',
		accent: 'the people I work with.',
		translated: 'Translated from Ukrainian'
	},
	contact: {
		label: 'Contact',
		lead: 'Have a project in mind?',
		titleStart: 'Let’s build something ',
		titleAccent: 'useful.'
	},
	cvs: [{ label: 'CV', href: site.cv.en }] as { label: string; href: string }[],
	footer: { backToTop: 'Back to top' }
}

export type Dictionary = typeof en

const uk: Dictionary = {
	name: 'Даценко Дмитро',
	seo: {
		title: `Дмитро Даценко - ${site.role}`,
		description:
			'Fullstack-інженер, який створює продумані та швидкі цифрові продукти на React, Next.js, Nest.js і TypeScript.'
	},
	loader: 'Завантажувати нічого, просто видєлуюсь',
	location: 'Україна · працюю по всьому світу',
	availability: 'Відкритий до фрилансу та повної зайнятості',
	nav: [
		{ label: 'Про мене', href: '#about' },
		{ label: 'Стек', href: '#stack' },
		{ label: 'Роботи', href: '#work' },
		{ label: 'Відгуки', href: '#reviews' },
		{ label: 'Контакти', href: '#contact' }
	],
	header: {
		contact: 'Поговоримо?',
		backToTop: 'нагору',
		openMenu: 'Відкрити меню',
		closeMenu: 'Закрити меню',
		menu: 'Меню',
		close: 'Закрити',
		menuKicker: 'Навігація / Портфоліо',
		primaryNav: 'Основна навігація',
		mobileNav: 'Мобільна навігація',
		language: 'Мова'
	},
	hero: {
		titleStart: 'Я створюю рішення для вашого бізнесу — ефективні, швидкі та ',
		titleAccent: 'зрозумілі',
		titleEnd: '.',
		description:
			'Fullstack-інженер, який створює продумані продукти на React, Next.js, Nest.js і TypeScript - від продуктової логіки до фінальної взаємодії.',
		cta: 'Вибрані роботи',
		index: 'Портфоліо'
	},
	about: {
		label: 'Про мене',
		title: ['Інженерія з', 'продуктовим мисленням.'],
		paragraphs: [
			'Я fullstack-інженер, який створює цифрові продукти - зрозумілі, швидкі та довговічні. Працюю з інтерфейсами, бекендом, архітектурою, продуктивністю та деталями, що перетворюють хороший інтерфейс на чудовий.',
			'Мені важливо писати чистий, підтримуваний код, будувати надійні системи компонентів і робити кожну взаємодію продуманою - без шкоди для продуктивності та простоти.'
		],
		facts: [
			['Фокус', 'Fullstack, UX і продукт'],
			['Локація', 'Україна / Віддалено'],
			['Досвід', '2022 - дотепер']
		]
	},
	stack: {
		label: 'Стек',
		title: 'Інструменти минають.',
		accent: 'Гарні рішення лишаються.',
		groups: [
			'Frontend',
			'Backend',
			'Стан / Дані',
			'Анімація / UI',
			'Інструменти'
		]
	},
	work: {
		label: 'Вибрані роботи',
		title: ['Добірка нещодавніх', 'продуктових робіт.'],
		intro: [
			'Створено з увагою до інтерфейсу,',
			'системи за ним і людей, які ним користуються.'
		],
		view: 'Переглянути',
		viewProject: 'Переглянути проєкт',
		source: 'Код',
		hoverHint: 'Наведіть, щоб побачити',
		stack: 'Технології'
	},
	principles: {
		label: 'Як я працюю',
		title: ['Ретельно, без шуму.', 'Завжди свідомо.'],
		items: [
			[
				'Продуктивність',
				'Швидкість - частина продукту, тож я враховую її в кожному архітектурному та інтерфейсному рішенні.'
			],
			[
				'Зрозумілість',
				'Прості сценарії, пряма мова та системи, завдяки яким складні продукти здаються інтуїтивними.'
			],
			[
				'Комунікація',
				'Чітка, проактивна комунікація - одна з моїх найсильніших якостей. Я тримаю людей у курсі, просто пояснюю рішення й роблю співпрацю легкою.'
			],
			[
				'Довговічність',
				'Підтримувана основа, яка дозволяє командам рухатися швидко ще довго після запуску.'
			]
		]
	},
	reviews: {
		label: 'Відгуки',
		title: 'Що кажуть люди,',
		accent: 'з якими я працюю.',
		translated: 'Перекладено з англійської'
	},
	contact: {
		label: 'Контакти',
		lead: 'Маєте ідею проєкту?',
		titleStart: 'Давайте створимо щось ',
		titleAccent: 'корисне.'
	},
	cvs: [
		{ label: 'Резюме (UA)', href: site.cv.uk },
		{ label: 'Резюме (EN)', href: site.cv.en }
	],
	footer: { backToTop: 'Нагору' }
}

export const dictionaries: Record<Locale, Dictionary> = { en, uk }
