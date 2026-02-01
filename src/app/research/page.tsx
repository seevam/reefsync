'use client'

import { motion } from 'framer-motion'
import {
  Calendar,
  CheckCircle,
  Circle,
  Clock,
  TrendingUp,
  AlertTriangle,
  Fish,
  Droplets,
  Thermometer,
  Sun,
  Eye,
  Zap,
  BookOpen,
  ExternalLink,
  ArrowRight,
} from 'lucide-react'
import {
  FadeIn,
  SlideIn,
  StaggerContainer,
  StaggerItem,
} from '@/components/AnimatedSection'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from 'recharts'

const timeline = [
  {
    phase: 'Planning & Research',
    period: 'Month 1',
    status: 'completed',
    items: [
      'Literature review on coral reef monitoring',
      'Sensor selection and sourcing',
      'System architecture design',
      'Budget planning',
    ],
  },
  {
    phase: 'Sensor Testing',
    period: 'Month 2-3',
    status: 'completed',
    items: [
      'Individual sensor calibration',
      'Accuracy testing in controlled environment',
      'Power consumption analysis',
      'Waterproofing solutions',
    ],
  },
  {
    phase: 'System Integration',
    period: 'Month 4',
    status: 'completed',
    items: [
      'Arduino programming',
      'Sensor integration',
      'Data logging implementation',
      'Enclosure design',
    ],
  },
  {
    phase: 'Data Collection',
    period: 'Month 5-6',
    status: 'in_progress',
    items: [
      'Field deployment testing',
      'Real-time monitoring setup',
      'Data validation',
      'Remote access configuration',
    ],
  },
  {
    phase: 'Analysis & Reporting',
    period: 'Month 7',
    status: 'upcoming',
    items: [
      'Data analysis and visualization',
      'Correlation studies',
      'Report writing',
      'Presentation preparation',
    ],
  },
  {
    phase: 'Future Expansion',
    period: 'Ongoing',
    status: 'upcoming',
    items: [
      'Multi-location deployment',
      'Cloud data platform',
      'Community engagement',
      'Research partnerships',
    ],
  },
]

const coralStats = [
  { label: 'Global Reef Decline', value: '50%', description: 'Lost in the last 30 years' },
  { label: 'Species Dependent', value: '25%', description: 'Of all marine species rely on reefs' },
  { label: 'Economic Value', value: '$375B', description: 'Annual global economic value' },
  { label: 'At Risk', value: '90%', description: 'Could be gone by 2050' },
]

const parameters = [
  {
    name: 'Temperature',
    icon: Thermometer,
    optimal: '24-29°C',
    critical: '>30°C',
    description: 'Coral bleaching occurs when temperatures exceed optimal ranges for extended periods',
    color: '#FF6B6B',
  },
  {
    name: 'pH Level',
    icon: Droplets,
    optimal: '8.1-8.4',
    critical: '<7.8',
    description: 'Ocean acidification reduces coral calcification rates and weakens reef structures',
    color: '#2EC4B6',
  },
  {
    name: 'Turbidity',
    icon: Eye,
    optimal: '<10 NTU',
    critical: '>25 NTU',
    description: 'High sediment levels block light needed for photosynthesis by symbiotic algae',
    color: '#84A59D',
  },
  {
    name: 'TDS',
    icon: Zap,
    optimal: '32-35 ppt',
    critical: '>40 ppt',
    description: 'Salinity and dissolved solids affect coral osmoregulation and nutrient uptake',
    color: '#9B5DE5',
  },
  {
    name: 'Light',
    icon: Sun,
    optimal: '10-30K lux',
    critical: '<5K lux',
    description: 'Adequate light drives photosynthesis in zooxanthellae, providing energy to corals',
    color: '#FFB703',
  },
]

const weeklyData = [
  { day: 'Mon', temp: 26.5, pH: 8.2, turbidity: 8 },
  { day: 'Tue', temp: 26.8, pH: 8.1, turbidity: 10 },
  { day: 'Wed', temp: 27.2, pH: 8.2, turbidity: 9 },
  { day: 'Thu', temp: 27.5, pH: 8.0, turbidity: 15 },
  { day: 'Fri', temp: 27.1, pH: 8.1, turbidity: 12 },
  { day: 'Sat', temp: 26.9, pH: 8.2, turbidity: 8 },
  { day: 'Sun', temp: 26.6, pH: 8.3, turbidity: 7 },
]

const references = [
  {
    title: 'Coral Reef Watch - NOAA',
    description: 'Global satellite monitoring of coral reef bleaching conditions',
    url: 'https://coralreefwatch.noaa.gov/',
  },
  {
    title: 'Global Coral Reef Monitoring Network',
    description: 'International network for reef assessment and monitoring',
    url: 'https://gcrmn.net/',
  },
  {
    title: 'IPCC Ocean & Cryosphere Report',
    description: 'Climate change impacts on marine ecosystems',
    url: 'https://www.ipcc.ch/',
  },
  {
    title: 'Arduino Environmental Monitoring',
    description: 'Open-source sensor networks for environmental research',
    url: 'https://www.arduino.cc/',
  },
]

export default function ResearchPage() {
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
              Research & Data
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
              Understanding Reef Health Through Data
            </h1>
            <p className="text-lg text-gray-300">
              Explore our research timeline, environmental parameters, and
              data insights that drive coral reef conservation efforts.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Coral Reefs Matter */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <SlideIn direction="left">
              <span className="text-coral-accent font-semibold uppercase tracking-wider text-sm">
                The Crisis
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-deep-ocean mt-2 mb-6">
                Why Coral Reefs Matter
              </h2>
              <p className="text-gray-600 mb-6">
                Coral reefs are among the most biodiverse ecosystems on Earth, often called
                the &quot;rainforests of the sea.&quot; They cover less than 1% of the ocean floor but
                support approximately 25% of all known marine species.
              </p>
              <p className="text-gray-600 mb-6">
                Beyond biodiversity, reefs protect coastlines from storm damage, support
                fishing industries that feed millions, and contribute to local economies
                through tourism. In Southeast Asia alone, over 100 million people depend
                directly on coral reefs for their livelihoods.
              </p>
              <div className="bg-coral-accent/10 rounded-lg p-4 border-l-4 border-coral-accent">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-coral-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-deep-ocean mb-1">Urgent Action Needed</h4>
                    <p className="text-sm text-gray-600">
                      At current rates, 90% of the world&apos;s coral reefs could be gone by 2050
                      due to climate change, pollution, and overfishing.
                    </p>
                  </div>
                </div>
              </div>
            </SlideIn>

            <SlideIn direction="right" delay={0.2}>
              <StaggerContainer className="grid grid-cols-2 gap-4" staggerDelay={0.1}>
                {coralStats.map((stat) => (
                  <StaggerItem key={stat.label}>
                    <div className="card-aqua text-center">
                      <div className="text-3xl md:text-4xl font-bold text-deep-ocean mb-1">
                        {stat.value}
                      </div>
                      <div className="font-semibold text-turquoise-data text-sm mb-1">
                        {stat.label}
                      </div>
                      <p className="text-xs text-gray-500">{stat.description}</p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* Project Timeline */}
      <section className="section-padding bg-light-aqua/30">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <span className="text-turquoise-data font-semibold uppercase tracking-wider text-sm">
              Project Journey
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-deep-ocean mt-2 mb-4">
              Research Timeline
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Follow the development of ReefSync from initial concept to deployment
              and beyond.
            </p>
          </FadeIn>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-turquoise-data/30 -translate-x-1/2 hidden md:block" />

            <div className="space-y-8">
              {timeline.map((phase, index) => (
                <FadeIn key={phase.phase} delay={index * 0.1}>
                  <div className={`flex flex-col md:flex-row gap-4 md:gap-8 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                    <div className="md:w-1/2 md:text-right">
                      {index % 2 === 0 && (
                        <div className={`card ${phase.status === 'in_progress' ? 'ring-2 ring-turquoise-data' : ''}`}>
                          <div className="flex items-center gap-2 mb-3 md:justify-end">
                            {phase.status === 'completed' && (
                              <CheckCircle className="w-5 h-5 text-success-green" />
                            )}
                            {phase.status === 'in_progress' && (
                              <Clock className="w-5 h-5 text-turquoise-data animate-pulse" />
                            )}
                            {phase.status === 'upcoming' && (
                              <Circle className="w-5 h-5 text-gray-300" />
                            )}
                            <span className="text-sm font-mono text-gray-500">{phase.period}</span>
                          </div>
                          <h3 className="font-heading font-bold text-deep-ocean text-lg mb-3">
                            {phase.phase}
                          </h3>
                          <ul className="space-y-2">
                            {phase.items.map((item) => (
                              <li key={item} className="text-sm text-gray-600 flex items-start gap-2 md:justify-end">
                                <span className="md:order-2">{item}</span>
                                <ArrowRight className="w-4 h-4 text-turquoise-data flex-shrink-0 mt-0.5 md:order-1 md:rotate-180" />
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                    <div className="hidden md:flex items-center justify-center">
                      <div className={`w-4 h-4 rounded-full border-4 border-white ${
                        phase.status === 'completed' ? 'bg-success-green' :
                        phase.status === 'in_progress' ? 'bg-turquoise-data' : 'bg-gray-300'
                      }`} />
                    </div>
                    <div className="md:w-1/2">
                      {index % 2 === 1 && (
                        <div className={`card ${phase.status === 'in_progress' ? 'ring-2 ring-turquoise-data' : ''}`}>
                          <div className="flex items-center gap-2 mb-3">
                            {phase.status === 'completed' && (
                              <CheckCircle className="w-5 h-5 text-success-green" />
                            )}
                            {phase.status === 'in_progress' && (
                              <Clock className="w-5 h-5 text-turquoise-data animate-pulse" />
                            )}
                            {phase.status === 'upcoming' && (
                              <Circle className="w-5 h-5 text-gray-300" />
                            )}
                            <span className="text-sm font-mono text-gray-500">{phase.period}</span>
                          </div>
                          <h3 className="font-heading font-bold text-deep-ocean text-lg mb-3">
                            {phase.phase}
                          </h3>
                          <ul className="space-y-2">
                            {phase.items.map((item) => (
                              <li key={item} className="text-sm text-gray-600 flex items-start gap-2">
                                <ArrowRight className="w-4 h-4 text-turquoise-data flex-shrink-0 mt-0.5" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Monitoring Parameters */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <span className="text-turquoise-data font-semibold uppercase tracking-wider text-sm">
              What We Monitor
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-deep-ocean mt-2 mb-4">
              Environmental Parameters
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Understanding the optimal ranges for each parameter helps identify
              stress conditions before they become critical.
            </p>
          </FadeIn>

          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
            {parameters.map((param) => (
              <StaggerItem key={param.name}>
                <div className="card h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${param.color}20` }}
                    >
                      <param.icon className="w-6 h-6" style={{ color: param.color }} />
                    </div>
                    <h3 className="font-heading font-semibold text-deep-ocean text-lg">
                      {param.name}
                    </h3>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{param.description}</p>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                        Optimal Range
                      </div>
                      <div className="font-mono text-success-green font-medium">
                        {param.optimal}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                        Critical Level
                      </div>
                      <div className="font-mono text-coral-accent font-medium">
                        {param.critical}
                      </div>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Data Insights */}
      <section className="section-padding bg-gray-50" id="data">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <span className="text-turquoise-data font-semibold uppercase tracking-wider text-sm">
              Sample Data
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-deep-ocean mt-2 mb-4">
              Data Insights
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Visualizations from our sample data collection showing typical
              daily and weekly patterns in reef environments.
            </p>
          </FadeIn>

          <div className="grid lg:grid-cols-2 gap-8">
            <FadeIn delay={0.1}>
              <div className="card p-6">
                <h3 className="font-heading font-semibold text-deep-ocean mb-4">
                  Weekly Temperature & pH Trends
                </h3>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={weeklyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis dataKey="day" stroke="#84A59D" />
                      <YAxis yAxisId="temp" orientation="left" stroke="#FF6B6B" />
                      <YAxis yAxisId="pH" orientation="right" stroke="#2EC4B6" domain={[7.5, 8.5]} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#fff',
                          border: '1px solid #E5E7EB',
                          borderRadius: '8px',
                        }}
                      />
                      <Legend />
                      <Area
                        yAxisId="temp"
                        type="monotone"
                        dataKey="temp"
                        stroke="#FF6B6B"
                        fill="#FF6B6B"
                        fillOpacity={0.2}
                        name="Temperature (°C)"
                      />
                      <Area
                        yAxisId="pH"
                        type="monotone"
                        dataKey="pH"
                        stroke="#2EC4B6"
                        fill="#2EC4B6"
                        fillOpacity={0.2}
                        name="pH Level"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="card p-6">
                <h3 className="font-heading font-semibold text-deep-ocean mb-4">
                  Daily Turbidity Levels
                </h3>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis dataKey="day" stroke="#84A59D" />
                      <YAxis stroke="#84A59D" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#fff',
                          border: '1px solid #E5E7EB',
                          borderRadius: '8px',
                        }}
                      />
                      <Bar
                        dataKey="turbidity"
                        fill="#0A2463"
                        radius={[4, 4, 0, 0]}
                        name="Turbidity (NTU)"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 text-sm text-gray-500 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-success-green" />
                  <span>Thursday spike likely due to increased wave activity</span>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* References */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <span className="text-turquoise-data font-semibold uppercase tracking-wider text-sm">
              Learn More
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-deep-ocean mt-2 mb-4">
              References & Resources
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore these resources to learn more about coral reef science,
              monitoring techniques, and conservation efforts.
            </p>
          </FadeIn>

          <StaggerContainer className="grid md:grid-cols-2 gap-6" staggerDelay={0.1}>
            {references.map((ref) => (
              <StaggerItem key={ref.title}>
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-turquoise-data/10 flex items-center justify-center flex-shrink-0 group-hover:bg-turquoise-data/20 transition-colors">
                    <BookOpen className="w-6 h-6 text-turquoise-data" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading font-semibold text-deep-ocean group-hover:text-turquoise-data transition-colors flex items-center gap-2">
                      {ref.title}
                      <ExternalLink className="w-4 h-4" />
                    </h3>
                    <p className="text-gray-600 text-sm mt-1">{ref.description}</p>
                  </div>
                </a>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  )
}
