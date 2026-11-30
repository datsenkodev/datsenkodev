'use client'

import type { MouseEvent } from 'react'
import { localeLabels, localeNames, localePaths, locales, type Locale } from '@data/i18n'
import { useLocale } from './LocaleProvider'

export function LanguageSwitch({ className }: { className?: string }) {
	const { locale, t, switchLocale } = useLocale()

	const handleClick = (event: MouseEvent<HTMLAnchorElement>, next: Locale) => {
		// Let modified clicks (new tab / window) behave like normal links.
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
		event.preventDefault()
		switchLocale(next)
	}

	return (
		<div className={`lang-switch${className ? ` ${className}` : ''}`} role='group' aria-label={t.header.language}>
			{locales.map(item => (
				<a
					key={item}
					href={localePaths[item]}
					hrefLang={item}
					lang={item}
					aria-label={localeNames[item]}
					aria-current={item === locale ? 'true' : undefined}
					onClick={event => handleClick(event, item)}
				>
					{localeLabels[item]}
				</a>
			))}
		</div>
	)
}
