'use client'

import { Arrow } from '@components/Arrow'
import { Footer } from '@components/Footer'
import { FlipText } from '@components/FlipText'
import { Header } from '@components/Header'
import { ProjectItem } from '@components/ProjectItem'
import { SectionLabel } from '@components/SectionLabel'
import { projects } from '@data/projects'
import { reviews } from '@data/reviews'
import { site } from '@data/site'
import { skillGroups } from '@data/skills'
import { useLocale } from './LocaleProvider'

export function HomePage() {
	const { locale, t } = useLocale()
	const socials = [...site.socials, ...t.cvs]

	return (
		<>
			<Header />
			<main>
				<section className='hero' aria-labelledby='hero-title'>
					<div className='hero-eyebrow reveal'>
						<span>{site.role}</span>
						<span>{t.location}</span>
					</div>
					<h1 id='hero-title' className='reveal reveal--delay'>
						{t.hero.titleStart}
						<em>{t.hero.titleAccent}</em>
						{t.hero.titleEnd}
					</h1>
					<div className='hero-bottom reveal reveal--late'>
						<p>{t.hero.description}</p>
						<a className='text-link' href='#work'>
							<FlipText>{t.hero.cta}</FlipText> <Arrow direction='down' />
						</a>
						<p className='hero-index'>
							{t.hero.index} / {new Date().getFullYear()}
						</p>
					</div>
				</section>

				<section className='about section' id='about' aria-labelledby='about-title'>
					<SectionLabel index='01'>{t.about.label}</SectionLabel>
					<div className='about-grid'>
						<h2 id='about-title'>
							{t.about.title[0]}
							<br />
							{t.about.title[1]}
						</h2>
						<div className='about-copy'>
							{t.about.paragraphs.map(paragraph => (
								<p key={paragraph}>{paragraph}</p>
							))}
						</div>
						<dl>
							{t.about.facts.map(([term, value], index) => (
								<div key={index}>
									<dt>{term}</dt>
									<dd>{value}</dd>
								</div>
							))}
						</dl>
					</div>
				</section>

				<section
					className='stack section'
					id='stack'
					aria-labelledby='stack-title'
					data-header-theme='dark'
				>
					<SectionLabel index='02'>{t.stack.label}</SectionLabel>
					<h2 id='stack-title'>
						{t.stack.title}
						<br />
						<em>{t.stack.accent}</em>
					</h2>
					<div className='skills-list'>
						{skillGroups.map((group, index) => (
							<div className='skill-row' key={group.index}>
								<span>{group.index}</span>
								<h3>{t.stack.groups[index] ?? group.title}</h3>
								<ul>
									{group.items.map(skill => (
										<li key={skill}>{skill}</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</section>

				<section className='work section' id='work' aria-labelledby='work-title'>
					<SectionLabel index='03'>{t.work.label}</SectionLabel>
					<div className='work-heading'>
						<h2 id='work-title'>
							{t.work.title[0]}
							<br />
							{t.work.title[1]}
						</h2>
						<p>
							{t.work.intro[0]}
							<br />
							{t.work.intro[1]}
						</p>
					</div>
					<div className='projects'>
						{projects.map((project, index) => (
							<ProjectItem key={project.id} project={project} position={index} />
						))}
					</div>
				</section>

				<section className='principles section' aria-labelledby='principles-title'>
					<SectionLabel index='04'>{t.principles.label}</SectionLabel>
					<div className='principles-grid'>
						<h2 id='principles-title'>
							{t.principles.title[0]}
							<br />
							{t.principles.title[1]}
						</h2>
						<div>
							{t.principles.items.map(([title, text], index) => (
								<article key={index}>
									<span>0{index + 1}</span>
									<h3>{title}</h3>
									<p>{text}</p>
								</article>
							))}
						</div>
					</div>
				</section>

				<section className='reviews section' id='reviews' aria-labelledby='reviews-title'>
					<SectionLabel index='05'>{t.reviews.label}</SectionLabel>
					<h2 id='reviews-title'>
						{t.reviews.title}
						<br />
						<em>{t.reviews.accent}</em>
					</h2>
					<div className='reviews-list'>
						{reviews.map((review, index) => (
							<figure className='review' key={review.id}>
								<figcaption className='review-author'>
									<span>0{index + 1}</span>
									<div>
										<p className='review-name'>{review.author[locale]}</p>
										<p className='review-role'>{review.role[locale]}</p>
									</div>
									<a href={review.linkedin} target='_blank' rel='noreferrer'>
										<FlipText>LinkedIn</FlipText> <Arrow />
									</a>
								</figcaption>
								<blockquote className='review-text' cite={review.linkedin}>
									{review.text[locale].map((paragraph, paragraphIndex) => (
										<p key={paragraphIndex}>{paragraph}</p>
									))}
									{review.original !== locale && (
										<p className='review-note'>{t.reviews.translated}</p>
									)}
								</blockquote>
							</figure>
						))}
					</div>
				</section>

				<section className='contact section' id='contact' aria-labelledby='contact-title'>
					<SectionLabel index='06'>{t.contact.label}</SectionLabel>
					<p>{t.contact.lead}</p>
					<h2 id='contact-title'>
						{t.contact.titleStart}
						<em>{t.contact.titleAccent}</em>
					</h2>
					<a className='email' href={`mailto:${site.email}`}>
						<FlipText>{site.email}</FlipText> <Arrow />
					</a>
					<div className='socials'>
						{socials.map(social => (
							<a key={social.href} href={social.href} target='_blank' rel='noreferrer'>
								<FlipText>{social.label}</FlipText> <Arrow />
							</a>
						))}
					</div>
				</section>
			</main>
			<Footer />
		</>
	)
}
