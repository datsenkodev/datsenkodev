import type { Metadata, Viewport } from 'next'
import { Geist } from 'next/font/google'
import '../globals.css'
import { site } from '@data/site'
import { dictionaries, localePaths, type Locale } from '@data/i18n'
import { LocaleProvider } from '@components/LocaleProvider'
import { PageLoader } from '@components/PageLoader'
import { SiteAnalytics } from '@components/SiteAnalytics'

const geist = Geist({ subsets: ['latin', 'cyrillic'], display: 'swap', variable: '--font-geist' })

type LayoutProps = {
	children: React.ReactNode
	params: Promise<{ lang?: string[] }>
}

// Only `/` (English) and `/uk` (Ukrainian) exist; everything else is a 404.
export const dynamicParams = false

export function generateStaticParams() {
	return [{ lang: [] }, { lang: ['uk'] }]
}

function resolveLocale(lang?: string[]): Locale {
	return lang?.[0] === 'uk' ? 'uk' : 'en'
}

export async function generateMetadata({ params }: Omit<LayoutProps, 'children'>): Promise<Metadata> {
	const locale = resolveLocale((await params).lang)
	const { seo, name } = dictionaries[locale]
	const path = localePaths[locale]

	return {
		metadataBase: new URL(site.url),
		title: seo.title,
		description: seo.description,
		alternates: {
			canonical: path,
			languages: { en: localePaths.en, uk: localePaths.uk, 'x-default': localePaths.en }
		},
		openGraph: {
			title: seo.title,
			description: seo.description,
			url: path,
			siteName: name,
			type: 'website',
			locale: locale === 'uk' ? 'uk_UA' : 'en_US',
			alternateLocale: locale === 'uk' ? 'en_US' : 'uk_UA'
		},
		twitter: { card: 'summary_large_image', title: seo.title, description: seo.description },
		icons: { icon: '/favicon.svg' }
	}
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#f1efe9' }

export default async function RootLayout({ children, params }: LayoutProps) {
	const locale = resolveLocale((await params).lang)

	return (
		<html lang={locale} className={geist.variable}>
			<body>
				<PageLoader text={dictionaries[locale].loader} />
				<LocaleProvider initialLocale={locale}>{children}</LocaleProvider>
				<SiteAnalytics />
			</body>
		</html>
	)
}
