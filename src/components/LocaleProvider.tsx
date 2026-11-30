'use client'

import { usePathname } from 'next/navigation'
import {
	createContext,
	useCallback,
	useContext,
	useLayoutEffect,
	useMemo,
	useRef,
	type ReactNode
} from 'react'
import {
	dictionaries,
	localeFromPath,
	localePaths,
	type Dictionary,
	type Locale
} from '@data/i18n'

type LocaleContextValue = {
	locale: Locale
	t: Dictionary
	switchLocale: (next: Locale) => void
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

/**
 * Scroll corrections made while switching language fire `scroll` events.
 * Listeners (e.g. the auto-hiding header) can check this to ignore them.
 */
export const scrollGuard = { until: 0 }

type ScrollAnchor = { element: Element; top: number }

function findScrollAnchor(): ScrollAnchor | null {
	const blocks = document.querySelectorAll('main > section, body footer')
	for (const element of blocks) {
		const { top, bottom } = element.getBoundingClientRect()
		if (bottom > 0) return { element, top }
	}
	return null
}

export function LocaleProvider({
	initialLocale,
	children
}: {
	initialLocale: Locale
	children: ReactNode
}) {
	const pathname = usePathname()
	const locale = pathname ? localeFromPath(pathname) : initialLocale
	const t = dictionaries[locale]
	const anchor = useRef<ScrollAnchor | null>(null)

	// Switch language in place: update the URL without a navigation, so nothing
	// reloads or remounts. Next.js syncs `usePathname` with history.pushState,
	// and back / forward between the two URLs re-renders the right language.
	const switchLocale = useCallback(
		(next: Locale) => {
			if (next === locale) return
			anchor.current = findScrollAnchor()
			window.history.pushState(null, '', `${localePaths[next]}${window.location.hash}`)
		},
		[locale]
	)

	useLayoutEffect(() => {
		document.documentElement.lang = locale
		document.title = t.seo.title
		document
			.querySelector('meta[name="description"]')
			?.setAttribute('content', t.seo.description)

		// Text length differs between languages; keep the section the reader
		// was looking at in the same place on screen.
		const saved = anchor.current
		anchor.current = null
		if (!saved?.element.isConnected) return
		const delta = saved.element.getBoundingClientRect().top - saved.top
		if (Math.abs(delta) < 1) return
		scrollGuard.until = performance.now() + 200
		window.scrollBy({ top: delta, behavior: 'instant' })
	}, [locale, t])

	const value = useMemo(() => ({ locale, t, switchLocale }), [locale, t, switchLocale])

	return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
	const context = useContext(LocaleContext)
	if (!context) throw new Error('useLocale must be used inside LocaleProvider')
	return context
}
