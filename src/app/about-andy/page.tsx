'use client'

import { motion } from 'framer-motion'
import {
  GraduationCap,
  MapPin,
  Mail,
  Github,
  Linkedin,
  Code,
  Cpu,
  Waves,
  Microscope,
  BarChart3,
  Users,
  Heart,
  Lightbulb,
  Target,
  Award,
  BookOpen,
  ArrowRight,
  Send,
} from 'lucide-react'
import {
  FadeIn,
  SlideIn,
  StaggerContainer,
  StaggerItem,
} from '@/components/AnimatedSection'

const skills = [
  { name: 'Arduino Programming', level: 90, icon: Cpu },
  { name: 'Circuit Design', level: 85, icon: Code },
  { name: 'Environmental Science', level: 80, icon: Microscope },
  { name: 'Data Analysis', level: 75, icon: BarChart3 },
  { name: 'Marine Biology', level: 70, icon: Waves },
  { name: 'Project Management', level: 80, icon: Users },
]

const journey = [
  {
    year: '2023',
    title: 'The Spark',
    description: 'First learned about coral bleaching crisis during a family trip to the Great Barrier Reef. Decided to combine passion for technology with marine conservation.',
  },
  {
    year: '2024',
    title: 'Learning Phase',
    description: 'Dove deep into Arduino programming, sensor technology, and marine biology. Built first prototype sensor systems for basic water monitoring.',
  },
  {
    year: '2025',
    title: 'ReefSync Born',
    description: 'Developed the multi-sensor coral reef monitoring concept. Designed, built, and tested the complete system with five environmental sensors.',
  },
  {
    year: '2026',
    title: 'Deployment & Beyond',
    description: 'Working on field deployment in Singapore waters. Planning expansion to multiple monitoring sites and seeking research collaborations.',
  },
]

const motivations = [
  {
    icon: Heart,
    title: 'Passion for Ocean Conservation',
    description: 'Growing up in Singapore, surrounded by marine life, instilled a deep connection to our oceans that drives everything I do.',
  },
  {
    icon: Lightbulb,
    title: 'Technology for Good',
    description: 'I believe technology should solve real-world problems. Combining engineering with environmental science creates meaningful impact.',
  },
  {
    icon: Target,
    title: 'Making Data Accessible',
    description: 'Professional marine monitoring is expensive. Open-source solutions can democratize access to critical environmental data.',
  },
]

export default function AboutAndyPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-deep-ocean to-dark-navy text-white py-20 md:py-28">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-2 bg-turquoise-data/20 rounded-full text-turquoise-data text-sm font-medium mb-6">
                The Creator
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
                Hi, I&apos;m Andy
              </h1>
              <p className="text-lg text-gray-300 mb-4">
                High school student, aspiring engineer, and passionate marine conservationist
                based in Singapore.
              </p>
              <div className="flex flex-wrap items-center gap-4 text-gray-400 mb-8">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Singapore</span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" />
                  <span>High School Senior</span>
                </div>
              </div>
              <div className="flex gap-4">
                <a
                  href="mailto:andy@example.com"
                  className="btn-primary"
                >
                  <Mail className="mr-2 w-5 h-5" />
                  Get in Touch
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <Github className="mr-2 w-5 h-5" />
                  GitHub
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-turquoise-data to-coral-accent rounded-2xl transform rotate-6 opacity-50" />
                <div className="absolute inset-0 bg-gradient-to-br from-deep-ocean to-turquoise-data rounded-2xl shadow-2xl flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-32 h-32 mx-auto rounded-full bg-white/10 flex items-center justify-center mb-6">
                      <Waves className="w-16 h-16 text-turquoise-data" />
                    </div>
                    <p className="text-white/80 italic text-lg">
                      &quot;Technology should serve the planet, not just consume it.&quot;
                    </p>
                    <p className="text-turquoise-data mt-4 font-medium">— Andy</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Me */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <SlideIn direction="left">
              <span className="text-turquoise-data font-semibold uppercase tracking-wider text-sm">
                My Story
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-deep-ocean mt-2 mb-6">
                Why I Built ReefSync
              </h2>
              <div className="prose text-gray-600 space-y-4">
                <p>
                  I&apos;ve always been fascinated by the intersection of technology and nature.
                  Growing up in Singapore, I was fortunate to experience the beauty of Southeast
                  Asia&apos;s marine ecosystems through snorkeling trips and aquarium visits. But I
                  also witnessed the degradation—coral bleaching, pollution, and declining fish
                  populations.
                </p>
                <p>
                  When I learned about the scale of the coral reef crisis—that we could lose 90%
                  of the world&apos;s reefs by 2050—I knew I had to do something. As someone passionate
                  about engineering and coding, I asked myself: how can technology help?
                </p>
                <p>
                  The answer was ReefSync. Professional marine monitoring equipment costs thousands
                  of dollars, putting it out of reach for most researchers, schools, and communities.
                  I wanted to create an affordable, open-source alternative that anyone could build
                  and deploy.
                </p>
                <p>
                  This project represents my belief that young people can make meaningful contributions
                  to solving global challenges. By combining Arduino sensors, careful engineering, and
                  open data principles, I hope ReefSync can help protect the reefs I love for future
                  generations.
                </p>
              </div>
            </SlideIn>

            <SlideIn direction="right" delay={0.2}>
              <div className="space-y-6">
                {motivations.map((motivation, index) => (
                  <FadeIn key={motivation.title} delay={index * 0.1}>
                    <div className="card-aqua flex gap-4">
                      <div className="w-12 h-12 rounded-xl bg-turquoise-data/20 flex items-center justify-center flex-shrink-0">
                        <motivation.icon className="w-6 h-6 text-turquoise-data" />
                      </div>
                      <div>
                        <h3 className="font-heading font-semibold text-deep-ocean mb-1">
                          {motivation.title}
                        </h3>
                        <p className="text-gray-600 text-sm">
                          {motivation.description}
                        </p>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* Skills & Expertise */}
      <section className="section-padding bg-light-aqua/30">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <span className="text-turquoise-data font-semibold uppercase tracking-wider text-sm">
              Capabilities
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-deep-ocean mt-2 mb-4">
              Skills & Expertise
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A blend of technical skills and scientific knowledge acquired through
              self-learning and hands-on project experience.
            </p>
          </FadeIn>

          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
            {skills.map((skill) => (
              <StaggerItem key={skill.name}>
                <div className="card h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-turquoise-data/10 flex items-center justify-center">
                      <skill.icon className="w-5 h-5 text-turquoise-data" />
                    </div>
                    <h3 className="font-heading font-semibold text-deep-ocean">
                      {skill.name}
                    </h3>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <motion.div
                      className="bg-gradient-to-r from-turquoise-data to-coral-accent h-3 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                    />
                  </div>
                  <div className="text-right text-sm text-gray-500 mt-2">
                    {skill.level}%
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeIn delay={0.3} className="mt-8">
            <div className="flex flex-wrap justify-center gap-3">
              {[
                'C/C++', 'Python', 'JavaScript', 'Git', 'CAD Design',
                'Data Visualization', 'Technical Writing', 'Public Speaking'
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 bg-white rounded-full text-sm font-medium text-deep-ocean shadow-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Project Journey */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <span className="text-turquoise-data font-semibold uppercase tracking-wider text-sm">
              Timeline
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-deep-ocean mt-2 mb-4">
              My Journey
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From initial inspiration to ongoing development—the story of how ReefSync
              came to life.
            </p>
          </FadeIn>

          <div className="max-w-3xl mx-auto">
            {journey.map((milestone, index) => (
              <FadeIn key={milestone.year} delay={index * 0.15}>
                <div className="flex gap-6 mb-8 last:mb-0">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-turquoise-data to-deep-ocean flex items-center justify-center text-white font-bold shadow-lg">
                      {milestone.year}
                    </div>
                    {index < journey.length - 1 && (
                      <div className="flex-1 w-0.5 bg-turquoise-data/30 mt-4" />
                    )}
                  </div>
                  <div className="flex-1 pt-3">
                    <h3 className="font-heading font-bold text-deep-ocean text-xl mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-gray-600">{milestone.description}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Goals */}
      <section className="section-padding bg-gradient-to-br from-deep-ocean to-dark-navy text-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <SlideIn direction="left">
              <span className="text-turquoise-data font-semibold uppercase tracking-wider text-sm">
                Future Plans
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 mb-6">
                Academic & Career Goals
              </h2>
              <p className="text-gray-300 mb-6">
                I&apos;m currently applying to universities in the US to pursue a degree in
                Environmental Engineering or a related field. My goal is to continue developing
                technology solutions for environmental challenges.
              </p>
              <div className="space-y-4">
                {[
                  {
                    icon: GraduationCap,
                    title: 'Education',
                    text: 'Pursuing Environmental Engineering or Mechanical Engineering with a focus on sustainability',
                  },
                  {
                    icon: Award,
                    title: 'Research',
                    text: 'Contributing to academic research in marine conservation technology',
                  },
                  {
                    icon: BookOpen,
                    title: 'Outreach',
                    text: 'Teaching others to build monitoring systems and engage with environmental science',
                  },
                ].map((goal) => (
                  <div key={goal.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                      <goal.icon className="w-5 h-5 text-turquoise-data" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{goal.title}</h3>
                      <p className="text-gray-400 text-sm">{goal.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </SlideIn>

            <SlideIn direction="right" delay={0.2}>
              <div className="bg-white/5 rounded-2xl p-8 backdrop-blur-sm border border-white/10">
                <h3 className="font-heading font-bold text-xl mb-6">Dream Schools</h3>
                <div className="space-y-4">
                  {[
                    'Stanford University - Environmental Systems Engineering',
                    'MIT - Mechanical Engineering',
                    'Georgia Tech - Environmental Engineering',
                    'UC Berkeley - Civil & Environmental Engineering',
                  ].map((school, index) => (
                    <div key={school} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-turquoise-data/20 flex items-center justify-center text-turquoise-data font-mono text-sm">
                        {index + 1}
                      </div>
                      <span className="text-gray-300">{school}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-white" id="contact">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <span className="text-turquoise-data font-semibold uppercase tracking-wider text-sm">
              Get in Touch
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-deep-ocean mt-2 mb-4">
              Let&apos;s Connect
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              I&apos;m always excited to discuss marine conservation, technology projects,
              or potential collaborations. Feel free to reach out!
            </p>
          </FadeIn>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6">
              <FadeIn delay={0.1}>
                <a
                  href="mailto:andy@example.com"
                  className="card text-center group hover:border-turquoise-data border-2 border-transparent transition-colors"
                >
                  <div className="w-16 h-16 rounded-full bg-turquoise-data/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-turquoise-data/20 transition-colors">
                    <Mail className="w-8 h-8 text-turquoise-data" />
                  </div>
                  <h3 className="font-heading font-semibold text-deep-ocean mb-2">Email</h3>
                  <p className="text-gray-600 text-sm">andy@example.com</p>
                </a>
              </FadeIn>

              <FadeIn delay={0.2}>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card text-center group hover:border-deep-ocean border-2 border-transparent transition-colors"
                >
                  <div className="w-16 h-16 rounded-full bg-deep-ocean/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-deep-ocean/20 transition-colors">
                    <Github className="w-8 h-8 text-deep-ocean" />
                  </div>
                  <h3 className="font-heading font-semibold text-deep-ocean mb-2">GitHub</h3>
                  <p className="text-gray-600 text-sm">@andy-reefsync</p>
                </a>
              </FadeIn>

              <FadeIn delay={0.3}>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card text-center group hover:border-coral-accent border-2 border-transparent transition-colors"
                >
                  <div className="w-16 h-16 rounded-full bg-coral-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-coral-accent/20 transition-colors">
                    <Linkedin className="w-8 h-8 text-coral-accent" />
                  </div>
                  <h3 className="font-heading font-semibold text-deep-ocean mb-2">LinkedIn</h3>
                  <p className="text-gray-600 text-sm">Connect with me</p>
                </a>
              </FadeIn>
            </div>

            <FadeIn delay={0.4} className="mt-12">
              <div className="bg-light-aqua/50 rounded-2xl p-8 text-center">
                <h3 className="font-heading font-bold text-deep-ocean text-xl mb-4">
                  Want to Collaborate?
                </h3>
                <p className="text-gray-600 mb-6 max-w-lg mx-auto">
                  Whether you&apos;re a fellow student, researcher, educator, or organization,
                  I&apos;d love to hear from you about potential projects and partnerships.
                </p>
                <a
                  href="mailto:andy@example.com?subject=ReefSync Collaboration"
                  className="btn-primary inline-flex items-center"
                >
                  <Send className="mr-2 w-5 h-5" />
                  Send Me a Message
                </a>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  )
}
