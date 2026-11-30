import type { Locale } from './i18n'

export type Review = {
	id: string
	author: Record<Locale, string>
	role: Record<Locale, string>
	linkedin: string
	/** Language the review was originally written in. */
	original: Locale
	text: Record<Locale, string[]>
}

export const reviews: Review[] = [
	{
		id: 'oleksandr',
		author: { en: 'Oleksandr', uk: 'Олександр' },
		role: { en: 'Project Manager', uk: 'Проєктний менеджер' },
		linkedin: 'https://www.linkedin.com/in/oleksandr-zapsenko-bb8b24173',
		original: 'en',
		text: {
			en: [
				'I really enjoyed working with Dmytro on a complex product where he took an AI-built dashboard with significant UX and logic issues and turned it into a polished, fully functional experience. He’s a strong developer with great attention to detail, takes feedback seriously, and is genuinely easy to work with. The client was very happy with the final result, and I’d be glad to work with him again.'
			],
			uk: [
				'Мені дуже сподобалося працювати з Дмитром над складним продуктом, де він узяв створений за допомогою AI дашборд зі значними проблемами в UX і логіці та перетворив його на відшліфований, повністю функціональний продукт. Він сильний розробник з великою увагою до деталей, серйозно ставиться до фідбеку, і з ним справді легко працювати. Клієнт був дуже задоволений фінальним результатом, і я радо попрацюю з ним знову.'
			]
		}
	},
	{
		id: 'bohdan',
		author: { en: 'Bohdan', uk: 'Богдан' },
		role: { en: 'Project Manager', uk: 'Проєктний менеджер' },
		linkedin: 'https://www.linkedin.com/in/bohdan-nychkalo-6ab964115/',
		original: 'uk',
		text: {
			uk: [
				'Працювати з Дмитром - це приємний і адекватний процес. І слово "адекватний" тут важливе. Ви самі напевно знаєте як іноді буває з виконавцями, які вас не чують, не хочуть дослухатись, зациклені лише на своєму баченні. Дмитро натомість завжди відкритий до фідбеку, до обговорень.',
				'В ньому мені подобається ініціативність, бо він не чекає поки йому поставлять ідеальну задачу, а сам може знаходити аспекти які постановник задачі міг упустити, сам може робити дослідження, перевіряти гіпотези - і потім приходити до команди вже з готовими рішеннями та пропозиціями.',
				'І що теж важливо: Дмитро готовий вчитися і пізнавати нове. В мене з ним був проект, де нам потрібно було створити базу даних - щось з чим ні він, ні я раніше не працювали. Але це Дмитра не зупинило і він почав вчитися роботі з базами даних, і в результаті в нас вийшов продукт гідний релізу і користування.'
			],
			en: [
				'Working with Dmytro is a pleasant and sensible process - and “sensible” is the key word here. You probably know how it sometimes goes with contractors who don’t hear you, don’t want to listen, and are fixated only on their own vision. Dmytro, on the other hand, is always open to feedback and discussion.',
				'What I like about him is his initiative: he doesn’t wait to be handed a perfect task. He finds aspects the person setting the task might have missed, does his own research, tests hypotheses - and then comes to the team with ready-made solutions and proposals.',
				'Just as important, Dmytro is eager to learn new things. We had a project where we needed to build a database - something neither of us had worked with before. That didn’t stop Dmytro: he started learning how to work with databases, and in the end we shipped a product worthy of release and real use.'
			]
		}
	},
	{
		id: 'anatoly',
		author: { en: 'Anatoly', uk: 'Анатолій' },
		role: { en: 'Art Director', uk: 'Арт-директор' },
		linkedin: 'https://www.linkedin.com/in/belikdesign/',
		original: 'uk',
		text: {
			uk: [
				'Дмитро — дуже приємний у роботі співробітник і колега, з яким комфортно комунікувати та працювати в команді. Він відкритий у спілкуванні, відповідально ставиться до своїх задач і завжди готовий включитися в роботу.',
				'З професійної точки зору одна з його найсильніших сторін — готовність братися за нові для себе задачі. Дмитро не боїться роботи, навіть якщо раніше не працював із певною технологією чи підходом. Він досить швидко розбирається в новому, здобуває необхідні навички та доводить задачу до результату.',
				'Окремо хочеться відзначити його ставлення до якості роботи. Дмитро не просто виконує поставлену задачу за принципом «зробити як сказали», а намагається зрозуміти, як саме все повинно працювати, звертає увагу на логіку, деталі та можливі проблеми. Це допомагає уникати ситуацій, коли задача формально виконана, але результат не працює так, як потрібно бізнесу чи користувачу.',
				'Також Дмитро достатньо відкрито комунікує свої побажання та ставлення до задач. Наприклад, він прямо може сказати, що певна дрібна або рутинна робота не відповідає його рівню чи професійним інтересам. При цьому, якщо така задача потрібна команді або проєкту, він не уникає її та виконує належним чином.',
				'Загалом Дмитро — самостійний, відповідальний і досить гнучкий спеціаліст, якому можна довірити як знайомі задачі, так і новий для нього напрямок. Він добре доповнює команду не лише своїми технічними навичками, а й здоровим підходом до роботи, комунікації та відповідальності за результат.'
			],
			en: [
				'Dmytro is a very pleasant colleague to work with - communicating and working together in a team feels comfortable. He is open, takes responsibility for his tasks, and is always ready to get involved.',
				'Professionally, one of his strongest sides is his willingness to take on tasks that are new to him. Dmytro isn’t afraid of the work, even if he hasn’t used a particular technology or approach before. He gets up to speed quickly, picks up the skills he needs, and sees the task through to the result.',
				'I’d especially point out his attitude to quality. Dmytro doesn’t just complete a task on a “do as you’re told” basis - he tries to understand how everything should actually work, paying attention to logic, details, and possible problems. This helps avoid situations where a task is formally done but the result doesn’t work the way the business or the user needs.',
				'Dmytro also communicates his preferences and attitude toward tasks quite openly. For example, he may say directly that certain small or routine work doesn’t match his level or professional interests. Still, if the team or the project needs it, he doesn’t avoid it and does it properly.',
				'Overall, Dmytro is an independent, responsible, and quite flexible specialist who can be trusted with both familiar tasks and directions that are new to him. He complements a team not only with his technical skills but also with a healthy approach to work, communication, and ownership of the result.'
			]
		}
	}
]
