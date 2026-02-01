'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  Shield,
  TrendingUp,
  Users,
  Globe,
  GraduationCap,
  Building,
  Handshake,
  Leaf,
  Target,
  MapPin,
  Network,
  Database,
  ArrowRight,
  CheckCircle,
  Lightbulb,
} from 'lucide-react'
import {
  FadeIn,
  SlideIn,
  StaggerContainer,
  StaggerItem,
} from '@/components/AnimatedSection'

const environmentalBenefits = [
  {
    icon: Shield,
    title: 'Early Warning System',
    description: 'Detect environmental stress before visible damage occurs, enabling proactive conservation measures.',
  },
  {
    icon: TrendingUp,
    title: 'Trend Analysis',
    description: 'Long-term data collection reveals patterns and correlations crucial for understanding reef health.',
  },
  {
    icon: Database,
    title: 'Open Data',
    description: 'Freely available data supports broader research efforts and informed policy decisions.',
  },
  {
    icon: Leaf,
    title: 'Conservation Support',
    description: 'Evidence-based insights help prioritize protection efforts and measure intervention effectiveness.',
  },
]

const applications = [
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'Teaching tool for marine biology and environmental science programs',
    examples: ['School science projects', 'University research', 'STEM workshops'],
  },
  {
    icon: Building,
    title: 'Marine Research',
    description: 'Support academic studies on coral reef ecosystems',
    examples: ['Biodiversity surveys', 'Climate impact studies', 'Water quality monitoring'],
  },
  {
    icon: Users,
    title: 'Community Science',
    description: 'Enable citizen scientists to contribute to conservation',
    examples: ['Dive club monitoring', 'Beach cleanups data', 'Local reef surveys'],
  },
  {
    icon: Globe,
    title: 'Policy Making',
    description: 'Provide data for environmental regulations and marine protected areas',
    examples: ['MPA designation', 'Pollution control', 'Development planning'],
  },
]

const collaborators = [
  {
    type: 'Research Institutions',
    description: 'Universities and marine research centers studying coral ecosystems',
    potential: ['Data sharing partnerships', 'Joint research projects', 'Validation studies'],
  },
  {
    type: 'Conservation Organizations',
    description: 'NGOs working on marine protection and reef restoration',
    potential: ['Monitoring deployment', 'Reef restoration tracking', 'Community programs'],
  },
  {
    type: 'Government Agencies',
    description: 'Environmental departments and marine park authorities',
    potential: ['Official monitoring networks', 'Regulatory compliance', 'Protected area management'],
  },
  {
    type: 'Educational Institutions',
    description: 'Schools and universities for STEM education',
    potential: ['Curriculum integration', 'Student projects', 'Hands-on learning'],
  },
]

const scalingPhases = [
  {
    phase: 'Phase 1',
    title: 'Local Deployment',
    status: 'current',
    description: 'Single-location testing and data collection in Singapore waters',
    goals: ['Validate sensor accuracy', 'Refine data collection', 'Establish baselines'],
  },
  {
    phase: 'Phase 2',
    title: 'Regional Network',
    status: 'planned',
    description: 'Multiple monitoring stations across Singapore coral habitats',
    goals: ['5-10 monitoring points', 'Centralized data platform', 'Real-time alerts'],
  },
  {
    phase: 'Phase 3',
    title: 'Southeast Asia Expansion',
    status: 'vision',
    description: 'Extend monitoring network to the Coral Triangle region',
    goals: ['Partner with regional institutions', 'Standardized protocols', 'Cross-border data sharing'],
  },
  {
    phase: 'Phase 4',
    title: 'Global Platform',
    status: 'vision',
    description: 'Open-source platform for worldwide reef monitoring community',
    goals: ['Global sensor network', 'AI-powered analysis', 'Community science platform'],
  },
]

export default function ImpactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-deep-ocean to-dark-navy text-white py-20 md:py-28">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-2 bg-turquoise-data/20 rounded-full text-turquoise-data text-sm font-medium mb-6">
              Making a Difference
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
              Impact & Future Vision
            </h1>
            <p className="text-lg text-gray-300">
              From environmental protection to global collaboration, discover how
              ReefSync contributes to coral reef conservation and its potential
              for worldwide impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Environmental Impact */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <span className="text-turquoise-data font-semibold uppercase tracking-wider text-sm">
              Conservation
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-deep-ocean mt-2 mb-4">
              Environmental Impact
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Real-time monitoring provides crucial data that supports coral reef
              conservation at multiple levels.
            </p>
          </FadeIn>

          <StaggerContainer className="grid md:grid-cols-2 gap-6" staggerDelay={0.1}>
            {environmentalBenefits.map((benefit) => (
              <StaggerItem key={benefit.title}>
                <div className="card h-full flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-turquoise-data/10 flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-7 h-7 text-turquoise-data" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-deep-ocean text-lg mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeIn delay={0.3} className="mt-12">
            <div className="bg-gradient-to-r from-turquoise-data/10 to-coral-accent/10 rounded-2xl p-8 lg:p-12">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-heading font-bold text-deep-ocean mb-4">
                    Why Real-Time Monitoring Matters
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Traditional reef surveys happen infrequently—sometimes only once or
                    twice per year. By the time stress indicators are noticed, significant
                    damage may have already occurred. Continuous monitoring changes this paradigm.
                  </p>
                  <ul className="space-y-3">
                    {[
                      'Detect temperature spikes before bleaching events',
                      'Track pH changes indicating acidification trends',
                      'Identify pollution events from unusual turbidity',
                      'Monitor light levels affecting coral photosynthesis',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2 text-gray-600">
                        <CheckCircle className="w-5 h-5 text-success-green flex-shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex justify-center">
                  <div className="relative">
                    <div className="w-64 h-64 rounded-full bg-turquoise-data/20 flex items-center justify-center">
                      <div className="w-48 h-48 rounded-full bg-turquoise-data/30 flex items-center justify-center">
                        <div className="w-32 h-32 rounded-full bg-turquoise-data/50 flex items-center justify-center">
                          <Target className="w-12 h-12 text-turquoise-data" />
                        </div>
                      </div>
                    </div>
                    <div className="absolute -top-4 -right-4 bg-white rounded-lg shadow-lg p-3">
                      <div className="text-2xl font-bold text-deep-ocean">24/7</div>
                      <div className="text-xs text-gray-500">Monitoring</div>
                    </div>
                    <div className="absolute -bottom-4 -left-4 bg-white rounded-lg shadow-lg p-3">
                      <div className="text-2xl font-bold text-coral-accent">5</div>
                      <div className="text-xs text-gray-500">Parameters</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Applications */}
      <section className="section-padding bg-light-aqua/30">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <span className="text-turquoise-data font-semibold uppercase tracking-wider text-sm">
              Use Cases
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-deep-ocean mt-2 mb-4">
              Applications
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The ReefSync system can be adapted for various contexts, from
              education to professional research.
            </p>
          </FadeIn>

          <StaggerContainer className="grid md:grid-cols-2 gap-6" staggerDelay={0.1}>
            {applications.map((app) => (
              <StaggerItem key={app.title}>
                <div className="card h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-deep-ocean to-turquoise-data flex items-center justify-center">
                      <app.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-heading font-semibold text-deep-ocean text-lg">
                      {app.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 mb-4">{app.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {app.examples.map((example) => (
                      <span
                        key={example}
                        className="px-3 py-1 bg-light-aqua rounded-full text-sm text-deep-ocean"
                      >
                        {example}
                      </span>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Potential Collaborations */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <span className="text-turquoise-data font-semibold uppercase tracking-wider text-sm">
              Partnerships
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-deep-ocean mt-2 mb-4">
              Potential Collaborations
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We&apos;re actively seeking partnerships with organizations that share our
              passion for marine conservation.
            </p>
          </FadeIn>

          <div className="grid lg:grid-cols-2 gap-6">
            {collaborators.map((collab, index) => (
              <FadeIn key={collab.type} delay={index * 0.1}>
                <div className="card h-full group hover:border-turquoise-data border-2 border-transparent transition-colors">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-turquoise-data/10 flex items-center justify-center group-hover:bg-turquoise-data/20 transition-colors">
                      <Handshake className="w-5 h-5 text-turquoise-data" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-deep-ocean">
                        {collab.type}
                      </h3>
                      <p className="text-gray-600 text-sm">{collab.description}</p>
                    </div>
                  </div>
                  <div className="pl-14">
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">
                      Collaboration Opportunities
                    </div>
                    <ul className="space-y-2">
                      {collab.potential.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                          <ArrowRight className="w-3 h-3 text-turquoise-data" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Future Scaling */}
      <section className="section-padding bg-gradient-to-b from-deep-ocean to-dark-navy text-white">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <span className="text-turquoise-data font-semibold uppercase tracking-wider text-sm">
              Vision
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 mb-4">
              Future Scaling Roadmap
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              From a single monitoring station to a global network—our vision for
              expanding coral reef monitoring worldwide.
            </p>
          </FadeIn>

          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-white/10 hidden lg:block" />

            <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.15}>
              {scalingPhases.map((phase, index) => (
                <StaggerItem key={phase.phase}>
                  <div className={`relative p-6 rounded-xl ${
                    phase.status === 'current'
                      ? 'bg-turquoise-data/20 border-2 border-turquoise-data'
                      : 'bg-white/5'
                  }`}>
                    {/* Phase indicator */}
                    <div className={`absolute -top-3 left-6 px-3 py-1 rounded-full text-xs font-bold ${
                      phase.status === 'current'
                        ? 'bg-turquoise-data text-white'
                        : phase.status === 'planned'
                          ? 'bg-coral-accent text-white'
                          : 'bg-white/20 text-white/60'
                    }`}>
                      {phase.phase}
                    </div>

                    <div className="pt-4">
                      <div className="flex items-center gap-2 mb-3">
                        {index === 0 && <MapPin className="w-5 h-5 text-turquoise-data" />}
                        {index === 1 && <Network className="w-5 h-5 text-coral-accent" />}
                        {index === 2 && <Globe className="w-5 h-5 text-gray-400" />}
                        {index === 3 && <Lightbulb className="w-5 h-5 text-yellow-400" />}
                        <h3 className="font-heading font-semibold">{phase.title}</h3>
                      </div>
                      <p className="text-gray-400 text-sm mb-4">{phase.description}</p>
                      <ul className="space-y-2">
                        {phase.goals.map((goal) => (
                          <li key={goal} className="flex items-center gap-2 text-sm text-gray-300">
                            <CheckCircle className={`w-4 h-4 ${
                              phase.status === 'current' ? 'text-turquoise-data' : 'text-gray-500'
                            }`} />
                            {goal}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <FadeIn>
            <div className="bg-light-aqua rounded-2xl p-8 lg:p-12 text-center">
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-deep-ocean mb-4">
                Want to Get Involved?
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto mb-8">
                Whether you&apos;re a researcher, educator, conservationist, or fellow student,
                there are many ways to contribute to or benefit from ReefSync.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/about-andy" className="btn-primary">
                  Contact Andy
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  Explore on GitHub
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
