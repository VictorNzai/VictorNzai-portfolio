"use client"
import React from 'react';
import { motion } from 'framer-motion';
import { HiChip, HiSparkles } from 'react-icons/hi';
import { cn } from '@/lib/utils';
import { config } from '@/config';
import SectionBackground from '@/components/ui/section-background';

const getLevelPercentage = (level) => {
    switch (level) {
        case 'Master': return 100;
        case 'Expert': return 95;
        case 'Advanced': return 85;
        case 'Intermediate': return 70;
        case 'Beginner': return 50;
        default: return 75;
    }
};

const gradientClasses = {
    'bg-blue-500/10': 'from-blue-500/80 to-blue-500',
    'bg-emerald-500/10': 'from-emerald-500/80 to-emerald-500',
    'bg-orange-500/10': 'from-orange-500/80 to-orange-500',
    'bg-purple-500/10': 'from-purple-500/80 to-purple-500',
    'bg-pink-500/10': 'from-pink-500/80 to-pink-500'
};

const containerAnimation = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemAnimation = {
    hidden: { opacity: 0, y: 20 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.4,
            ease: [0.23, 1, 0.32, 1]
        }
    }
};

// One compact row per skill: name and level on one line, a thin bar underneath.
const SkillRow = ({ skill, gradientClass }) => (
    <li>
        <div className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 min-w-0 text-sm font-medium text-primary/90">
                <span className="truncate">{skill.name}</span>
                {skill.hot && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-500/10 px-1.5 py-0.5 text-[11px] leading-none text-amber-500">
                        <HiSparkles className="w-3 h-3" />
                        Hot
                    </span>
                )}
            </span>
            <span className="shrink-0 text-xs text-muted-foreground">{skill.level}</span>
        </div>
        <div className="mt-1.5 h-1 bg-zinc-800/60 rounded-full overflow-hidden">
            <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${getLevelPercentage(skill.level)}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
                className={cn("h-full bg-gradient-to-r rounded-full", gradientClass)}
            />
        </div>
    </li>
);

const CategoryCard = ({ category }) => {
    const gradientClass = gradientClasses[category.bgClass] || 'from-primary/80 to-primary';

    return (
        <motion.div
            variants={itemAnimation}
            className="rounded-2xl border border-zinc-800/70 bg-black/60 p-5 sm:p-6 backdrop-blur-sm hover:border-zinc-700/70 transition-colors duration-300"
        >
            <div className="flex items-center gap-3 mb-5">
                <div className={cn("p-2.5 rounded-xl", category.bgClass)}>
                    <div className={cn("w-5 h-5", category.iconClass)}>
                        {category.icon}
                    </div>
                </div>
                <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-primary">{category.title}</h3>
                    <p className="text-sm text-muted-foreground">{category.description}</p>
                </div>
            </div>

            <ul className="space-y-3.5">
                {category.skills.map((skill) => (
                    <SkillRow key={skill.name} skill={skill} gradientClass={gradientClass} />
                ))}
            </ul>
        </motion.div>
    );
};

const SkillsSection = () => {
    const skills = config.skills;

    return (
        <section className="relative isolate py-24" id="skills">
            <SectionBackground src="/backgrounds/serenox.webp" opacity="opacity-50" />
            <div className="container mx-auto px-6">
                <motion.div
                    variants={containerAnimation}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="space-y-12"
                >
                    <div className="max-w-2xl mx-auto text-center space-y-6">
                        <motion.div
                            variants={itemAnimation}
                            className="inline-flex items-center space-x-2 bg-secondary/10 border-[1.8px] border-zinc-900/70 px-4 py-2 rounded-full text-primary backdrop-blur-sm"
                        >
                            <HiChip className="w-5 h-5 text-primary" />
                            <span className="text-sm font-medium text-primary">
                                Skills & Technologies
                            </span>
                        </motion.div>

                        <motion.div variants={itemAnimation} className="space-y-2">
                            <h2 className="text-3xl md:text-4xl font-bold text-primary">
                                Technical Proficiency
                            </h2>
                            <p className="text-lg text-muted-foreground">
                                A comprehensive overview of my technical expertise across various
                                development domains and tools.
                            </p>
                        </motion.div>
                    </div>

                    <motion.div
                        variants={containerAnimation}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 max-w-6xl mx-auto"
                    >
                        {skills.map((category) => (
                            <CategoryCard key={category.title} category={category} />
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default SkillsSection;
