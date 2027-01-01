"use client"
import React, { useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import { FaAws } from 'react-icons/fa';
import {
    SiCloudflare, SiDocker, SiExpress, SiFigma, SiFirebase, SiFramer, SiGit, SiGithubactions, SiJavascript,
    SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiPandas, SiPhp, SiPostman, SiReact, SiScikitlearn,
    SiShadcnui, SiSupabase, SiTailwindcss, SiTurborepo, SiTypescript, SiVercel,
} from 'react-icons/si';
import { TbApi, TbBulb, TbChartBar, TbInfinity, TbTrees } from 'react-icons/tb';
import { VscVscode } from 'react-icons/vsc';
import { cn } from '@/lib/utils';
import { config } from '@/config';
import SectionBackground from '@/components/ui/section-background';
import styles from './Skills.module.css';

// Keyed by the skill names in config.js. A name missing here shows its first letter.
const ICONS = {
    'Next.js': SiNextdotjs, React: SiReact, TailwindCSS: SiTailwindcss, JavaScript: SiJavascript,
    'Framer Motion': SiFramer, TypeScript: SiTypescript, ShadCN: SiShadcnui,
    'Node.js': SiNodedotjs, MongoDB: SiMongodb, 'Express.js': SiExpress, MySQL: SiMysql, PHP: SiPhp,
    Supabase: SiSupabase, Firebase: SiFirebase, 'REST API Design': TbApi,
    'VS Code': VscVscode, Postman: SiPostman, Git: SiGit, Figma: SiFigma,
    AWS: FaAws, Docker: SiDocker, Vercel: SiVercel, Cloudflare: SiCloudflare, 'CI/CD': TbInfinity,
    'GitHub Actions': SiGithubactions, Turborepo: SiTurborepo,
    'scikit-learn': SiScikitlearn, XGBoost: TbTrees, LightGBM: TbBulb, SHAP: TbChartBar, pandas: SiPandas,
};

// Logo spots on wide screens: across (0 = near the dial, 1 = page edge), down (-1 to 1), size in px.
const RIGHT = [[.18, -.9, 62], [.7, -.68, 76], [.3, -.38, 66], [.82, -.12, 58], [.16, .1, 60], [.62, .36, 72], [.28, .66, 64], [.84, .86, 60]];
const LEFT = [[.76, -.88, 64], [.22, -.64, 60], [.6, -.34, 76], [.2, -.04, 62], [.8, .22, 60], [.32, .48, 72], [.74, .74, 62], [.2, .92, 58]];

// The dial goes round twice: frontend and backend first, then everything else.
// ponytail: 16 spots per lap; past that logos overlap, so add a third lap.
const LAPS = [config.skills.slice(0, 2), config.skills.slice(2)].map((categories) => {
    const skills = categories.flatMap((category) => category.skills.map((skill) => ({ ...skill, category })));
    const n = skills.length;
    const half = Math.ceil(n / 2);
    return {
        titles: categories.map((category) => category.title).join(' · '),
        skills: skills.map((skill, i) => {
            // Right side runs down, left side runs up, so the logos follow the dial clockwise.
            const [x, y, size] = i < half ? RIGHT[i % 8] : LEFT[(n - 1 - i) % 8];
            return { ...skill, style: { '--i': i, '--n': n, '--side': i < half ? 1 : -1, '--x': x, '--y': y, '--s': `${size}px` } };
        }),
    };
});
const ALL = LAPS.flatMap((lap) => lap.skills);

// Rounded so the server and the browser print the same coordinates.
const point = (turn, r) => [Math.sin(turn * Math.PI * 2) * r, -Math.cos(turn * Math.PI * 2) * r].map((v) => v.toFixed(3));
const clamp = (v) => Math.min(1, Math.max(0, v));

const SkillIcon = ({ name }) => {
    const Icon = ICONS[name];
    return Icon ? <Icon aria-hidden /> : <b aria-hidden="true">{name[0]}</b>;
};

// Layout modelled on the Kabir Sen portfolio concept by @ux_by_ayush: a pinned dial that fills as you scroll,
// with the logos around it. Pointing at a logo shows it in the middle.
const SkillsSection = () => {
    const ref = useRef(null);
    const [lap, setLap] = useState(0);
    const [picked, setPicked] = useState(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.45', 'end end'] });

    useMotionValueEvent(scrollYProgress, 'change', (p) => {
        const current = p < 0.5 ? 0 : 1;
        const local = (p - current * 0.5) * 2;
        const n = LAPS[current].skills.length;
        const swept = clamp(local / 0.6);
        const style = ref.current.style;
        style.setProperty('--fill', swept * (n + 2));
        style.setProperty('--hand', `${(current + swept) * 360}deg`);
        style.setProperty('--turn', `${p * 30}deg`);
        // The first lap clears before the second one starts.
        style.setProperty('--vis', current === 0 ? 1 - clamp((local - 0.9) / 0.1) : 1);
        if (current !== lap) {
            setLap(current);
            setPicked(null);
        }
    });

    const { titles, skills } = LAPS[lap];

    return (
        <section ref={ref} id="skills" className={cn(styles.kit, picked && styles.picked)}>
            <div className={styles.stage}>
                <SectionBackground src="/backgrounds/serenox.webp" opacity="opacity-50" />
                <h2 className={styles.heading}>
                    <span>Technical Proficiency,</span> the tools I build and ship with.
                </h2>

                <svg className={styles.dial} viewBox="-110 -110 220 220" aria-hidden="true">
                    <defs>
                        <linearGradient id="kit-ray" gradientUnits="userSpaceOnUse" x1="0" y1="-40" x2="0" y2="-82">
                            <stop offset="0" stopColor="#a1a1aa" stopOpacity="0" />
                            <stop offset="1" stopColor="#a1a1aa" />
                        </linearGradient>
                    </defs>
                    <g className={styles.ring}>
                        {Array.from({ length: 96 }, (_, i) => {
                            const [x1, y1] = point(i / 96, 78);
                            const [x2, y2] = point(i / 96, 80.5);
                            return <line key={i} className={styles.tick} x1={x1} y1={y1} x2={x2} y2={y2} />;
                        })}
                        {skills.map((skill, i) => (
                            <g key={skill.name} transform={`rotate(${((i / skills.length) * 360).toFixed(3)})`} style={{ '--i': i }}>
                                <line className={styles.ray} x1="0" y1="-38" x2="0.01" y2="-74" stroke="url(#kit-ray)" />
                                <line className={styles.pin} x1="0" y1="-85" x2="0" y2={i % 2 ? -95 : -91} />
                                <circle className={styles.dot} cx="0" cy={i % 2 ? -97 : -93} r="3.1" />
                            </g>
                        ))}
                        <line className={styles.hand} x1="0" y1="-52" x2="0" y2="-82" />
                    </g>
                </svg>

                {LAPS.map((group, g) => (
                    <ul key={group.titles} className={cn(styles.logos, g !== lap && styles.away)}>
                        {group.skills.map((skill) => (
                            <li key={skill.name} style={skill.style}>
                                <button
                                    type="button"
                                    className={cn(picked === skill && styles.on)}
                                    onPointerEnter={(e) => e.pointerType === 'mouse' && setPicked(skill)}
                                    onPointerLeave={(e) => e.pointerType === 'mouse' && setPicked(null)}
                                    onFocus={(e) => e.currentTarget.matches(':focus-visible') && setPicked(skill)}
                                    onBlur={() => setPicked(null)}
                                    onClick={() => setPicked(skill)}
                                >
                                    <i className={styles.tile}><SkillIcon name={skill.name} /></i>
                                    <span className={styles.name}>{skill.name}</span>
                                    <small>{skill.level}</small>
                                </button>
                            </li>
                        ))}
                    </ul>
                ))}

                <div className={styles.hub}>
                    <div className={styles.line}>
                        <p>{ALL.length} skills.</p>
                        <small>{titles}</small>
                    </div>
                    <div className={styles.info} aria-live="polite">
                        {picked && (
                            <>
                                <i className={styles.infoIcon}><SkillIcon name={picked.name} /></i>
                                <strong>{picked.name}</strong>
                                <p>{picked.level}</p>
                                <em className={cn(picked.category.bgClass, picked.category.iconClass)}>{picked.category.title}</em>
                            </>
                        )}
                    </div>
                </div>

                {/* Only one lap is exposed at a time, so screen readers get the full list here. */}
                <ul className={cn('sr-only', styles.fullList)}>
                    {ALL.map((skill) => <li key={skill.name}>{skill.name}, {skill.category.title}, {skill.level}</li>)}
                </ul>
            </div>
        </section>
    );
};

export default SkillsSection;
