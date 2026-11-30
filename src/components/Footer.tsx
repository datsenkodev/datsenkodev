'use client'

import { Arrow } from './Arrow'
import { useLocale } from './LocaleProvider'
import { ScrollToTop } from './ScrollToTop'

export function Footer() {
	const { t } = useLocale()

	return (
		<footer className='footer'>
			<p>
				© {new Date().getFullYear()} {t.name}
			</p>
			<p className='status'>
				<span aria-hidden='true' />
				<strong>{t.availability}</strong>
			</p>
			<ScrollToTop
				className='footer-top'
				label={t.footer.backToTop}
				suffix={<Arrow direction='up' />}
			/>
		</footer>
	)
}
