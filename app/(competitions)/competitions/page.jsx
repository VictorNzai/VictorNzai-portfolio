import Image from 'next/image';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { Button } from '@/components/ui/button';
import { config } from '@/config';

export const metadata = {
    title: "Competitions",
    description: "Competition entries Victor has built, with the brief each one answered and a live demo.",
};

const CompetitionsPage = () => (
    <section className="py-16">
        <div className="container mx-auto px-6 lg:px-32 xl:px-64">
            <div className="mb-16 max-w-2xl space-y-4">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary tracking-tight">Competitions</h1>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    What I build when there is a brief, a deadline and a panel of judges.
                </p>
            </div>

            <div className="space-y-20">
                {config.competitions.map((entry, index) => (
                    <article key={entry.id} className="space-y-8">
                        {entry.image && (
                            <Image
                                src={entry.image}
                                alt={entry.imageAlt}
                                width={entry.imageSize?.[0] ?? 1600}
                                height={entry.imageSize?.[1] ?? 900}
                                sizes="(min-width: 1280px) 768px, 100vw"
                                className="w-full h-auto rounded-xl border border-white/10"
                                priority={index === 0}
                            />
                        )}

                        <header className="space-y-2">
                            {entry.result && (
                                <p className="w-fit rounded-full bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground">{entry.result}</p>
                            )}
                            <h2 className="text-2xl sm:text-3xl font-bold text-primary tracking-tight">{entry.title}</h2>
                            <p className="text-base text-primary/90">{entry.event}</p>
                            <p className="text-sm text-muted-foreground">{[entry.date, entry.role].filter(Boolean).join(' · ')}</p>
                            <p className="text-sm text-muted-foreground">
                                With{' '}
                                {entry.team.map((mate, i) => (
                                    <span key={mate.href}>
                                        {i > 0 && ' and '}
                                        <a href={mate.href} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:no-underline">{mate.name}</a>
                                    </span>
                                ))}
                            </p>
                        </header>

                        <div className="grid gap-8 md:grid-cols-2">
                            <div className="space-y-2">
                                <h3 className="text-lg font-semibold text-primary">The brief</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">{entry.brief}</p>
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-lg font-semibold text-primary">Our answer</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">{entry.solution}</p>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <h3 className="text-lg font-semibold text-primary">{entry.highlightsTitle}</h3>
                            <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground leading-relaxed max-w-2xl">
                                {entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                            </ul>
                        </div>

                        <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
                            {entry.technologies.map((tech) => (
                                <li key={tech} className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">{tech}</li>
                            ))}
                        </ul>

                        <div className="flex flex-wrap items-center gap-4">
                            {entry.link && (
                                <Button className="rounded-full px-5" asChild>
                                    <a href={entry.link.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                                        {entry.link.label}
                                        <FaExternalLinkAlt className="w-3 h-3" aria-hidden="true" />
                                    </a>
                                </Button>
                            )}
                            {entry.note && <p className="text-xs text-muted-foreground">{entry.note}</p>}
                        </div>
                    </article>
                ))}
            </div>
        </div>
    </section>
);

export default CompetitionsPage;
