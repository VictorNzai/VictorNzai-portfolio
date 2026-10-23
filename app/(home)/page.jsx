"use client"
import React from 'react'
import HeroSection from './components/HeroSection'
import GithubProjects from './components/GithubProjects'
import SkillsSection from './components/Skills'
import ExperienceSection from './components/Experience'
import Link from 'next/link'
import { motion } from 'framer-motion'
import SectionBackground from '@/components/ui/section-background'
import { HiArrowRight, HiDownload, HiSparkles } from 'react-icons/hi'
import { config } from '@/config'

// GitHub, LinkedIn and Email from config.contactInfo (location has no link).
const socials = config.contactInfo.filter((info) => info.link)

const Home = () => {
  return (
    <div>
      <HeroSection />
      <ExperienceSection />
      <GithubProjects />
      <SkillsSection />
      
      {/* Contact Button Section */}
      <section className="relative isolate py-28 md:py-40">
        <SectionBackground
          src="/backgrounds/valley-poster.webp"
          video="/backgrounds/valley.mp4"
          opacity="opacity-100"
          fadeClassName="via-[#0a0a0a]/35 via-40% to-transparent"
        />
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto flex flex-col items-center text-center [text-shadow:0_2px_16px_rgba(0,0,0,0.65)]"
          >
            <div className="inline-flex items-center space-x-2 bg-secondary/10 border-[1.8px] border-zinc-900/70 px-4 py-2 rounded-full text-primary backdrop-blur-sm">
              <HiSparkles className="w-5 h-5 text-amber-500" />
              <span className="text-sm font-medium">Open to Remote</span>
            </div>

            <h2 className="mt-6 text-3xl md:text-5xl font-bold text-primary tracking-tight">
              Let&apos;s build something people depend on
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/70 leading-relaxed">
              Hiring for a frontend or full stack role, or building a product that needs
              one? Tell me what you&apos;re working on and I&apos;ll get back to you.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-gray-900 hover:bg-gray-200 text-sm font-semibold transition-colors duration-300"
              >
                <span>Get In Touch</span>
                <HiArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a
                href="/Victor-Musembi-Nzai-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/30 text-white text-sm font-medium transition-all duration-300 backdrop-blur-sm"
              >
                <HiDownload className="w-4 h-4" />
                <span>Download CV</span>
              </a>
            </div>

            <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3">
              {socials.map((info) => (
                <li key={info.label}>
                  <a
                    href={info.link}
                    {...(info.link.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                    className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {info.icon}
                    <span>{info.label === 'Email' ? info.value : info.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home