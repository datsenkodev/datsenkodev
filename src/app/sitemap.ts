import type { MetadataRoute } from 'next'
import { site } from '@data/site'
import { localePaths, locales } from '@data/i18n'

const languages = { en: `${site.url}${localePaths.en}`, uk: `${site.url}${localePaths.uk}` }

export default function sitemap(): MetadataRoute.Sitemap {
	return locales.map(locale => ({
		url: languages[locale],
		lastModified: new Date(),
		changeFrequency: 'monthly',
		priority: locale === 'en' ? 1 : 0.9,
		alternates: { languages }
	}))
}
