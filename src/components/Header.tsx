'use client'

import { useEffect, useRef, useState } from 'react'
import { site } from '@data/site'
import { LanguageSwitch } from './LanguageSwitch'
import { scrollGuard, useLocale } from './LocaleProvider'
import { Arrow } from './Arrow'
import { FlipText } from './FlipText'
import { ScrollToTop } from './ScrollToTop'

export function Header() {
	const { t } = useLocale()
	const [hidden, setHidden] = useState(false)
	const [dark, setDark] = useState(false)
	const [menuOpen, setMenuOpen] = useState(false)
	const lastScrollY = useRef(0)
	const menuButtonRef = useRef<HTMLButtonElement>(null)

	useEffect(() => {
		const darkSections = document.querySelectorAll<HTMLElement>(
			"[data-header-theme='dark']"
		)

		const onScroll = () => {
			const currentScrollY = window.scrollY
			const scrollingDown = currentScrollY > lastScrollY.current
			const headerProbe = 32

			if (performance.now() > scrollGuard.until) {
				setHidden(currentScrollY > 180 && scrollingDown)
			}
			setDark(
				Array.from(darkSections).some(section => {
					const bounds = section.getBoundingClientRect()
					return bounds.top <= headerProbe && bounds.bottom > headerProbe
				})
			)
			lastScrollY.current = currentScrollY
		}

		lastScrollY.current = window.scrollY
		onScroll()
		window.addEventListener('scroll', onScroll, { passive: true })
		return () => window.removeEventListener('scroll', onScroll)
	}, [])

	useEffect(() => {
		if (!menuOpen) return

		const previousOverflow = document.body.style.overflow
		const closeOnEscape = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				setMenuOpen(false)
				window.requestAnimationFrame(() => menuButtonRef.current?.focus())
			}
		}
		const closeOnDesktop = () => {
			if (window.innerWidth > 680) setMenuOpen(false)
		}

		document.body.style.overflow = 'hidden'
		window.addEventListener('keydown', closeOnEscape)
		window.addEventListener('resize', closeOnDesktop)

		return () => {
			document.body.style.overflow = previousOverflow
			window.removeEventListener('keydown', closeOnEscape)
			window.removeEventListener('resize', closeOnDesktop)
		}
	}, [menuOpen])

	const toggleMenu = () => {
		setHidden(false)
		setMenuOpen(open => !open)
	}

	const closeMenu = () => setMenuOpen(false)

	return (
		<header
			className={`site-header${hidden && !menuOpen ? ' site-header--hidden' : ''}${dark || menuOpen ? ' site-header--dark' : ''}${menuOpen ? ' site-header--menu-open' : ''}`}
		>
			<ScrollToTop
				className='monogram'
				label={site.shortName}
				suffix='.'
				ariaLabel={`${t.name}, ${t.header.backToTop}`}
			/>
			<nav className='desktop-nav' aria-label={t.header.primaryNav}>
				{t.nav.map(item => (
					<a key={item.href} href={item.href}>
						<FlipText>{item.label}</FlipText>
					</a>
				))}
			</nav>
			<div className='header-actions'>
				<LanguageSwitch />
				<a className='header-contact' href={`mailto:${site.email}`}>
					<FlipText>{t.header.contact}</FlipText> <Arrow />
				</a>
			</div>
			<button
				ref={menuButtonRef}
				className='mobile-menu-toggle'
				type='button'
				aria-expanded={menuOpen}
				aria-controls='mobile-menu'
				aria-label={menuOpen ? t.header.closeMenu : t.header.openMenu}
				onClick={toggleMenu}
			>
				<span className='mobile-menu-toggle-copy' aria-hidden='true'>
					<span>{t.header.menu}</span>
					<span>{t.header.close}</span>
				</span>
				<span className='mobile-menu-toggle-icon' aria-hidden='true'>
					<span />
					<span />
				</span>
			</button>
			<div className='mobile-menu' id='mobile-menu' aria-hidden={!menuOpen}>
				<p className='mobile-menu-kicker'>{t.header.menuKicker}</p>
				<nav className='mobile-menu-links' aria-label={t.header.mobileNav}>
					{t.nav.map((item, index) => (
						<a key={item.href} href={item.href} onClick={closeMenu}>
							<span>0{index + 1}</span>
							<FlipText>{item.label}</FlipText>
							<Arrow direction='down-right' />
						</a>
					))}
				</nav>
				<div className='mobile-menu-footer'>
					<p>{t.availability}</p>
					<a href={`mailto:${site.email}`} onClick={closeMenu}>
						<FlipText>{site.email}</FlipText> <Arrow />
					</a>
				</div>
			</div>
		</header>
	)
}
