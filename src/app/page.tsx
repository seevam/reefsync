'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Thermometer,
  Droplets,
  Eye,
  Zap,
  Sun,
  ArrowRight,
  Activity,
  Clock,
  Database,
  Globe,
  Github,
  Mail,
  ChevronDown,
} from 'lucide-react'
import {
  FadeIn,
  SlideIn,
  StaggerContainer,
  StaggerItem,
} from '@/components/AnimatedSection'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

// Sample sensor data for visualization
const sampleData = [
  { time: '6AM', temperature: 26.2, pH: 8.1, turbidity: 12 },
  { time: '9AM', temperature: 26.8, pH: 8.2, turbidity: 15 },
  { time: '12PM', temperature: 27.5, pH: 8.1, turbidity: 18 },
  { time: '3PM', temperature: 27.8, pH: 8.0, turbidity: 20 },
  { time: '6PM', temperature: 27.2, pH: 8.1, turbidity: 16 },
  { time: '9PM', temperature: 26.5, pH: 8.2, turbidity: 13 },
]

const metrics = [
  { value: '5', label: 'Active Sensors', icon: Activity },
  { value: '24/7', label: 'Real-time Monitoring', icon: Clock },
  { value: '10K+', label: 'Data Points', icon: Database },
  { value: '∞', label: 'Scaling Potential', icon: Globe },
]

const sensors = [
  {
    name: 'Temperature',
    icon: Thermometer,
    description: 'Monitor water temperature critical for coral health',
    color: 'from-red-400 to-orange-500',
  },
  {
    name: 'pH Level',
    icon: Droplets,
    description: 'Track ocean acidification and water chemistry',
    color: 'from-blue-400 to-indigo-500',
  },
  {
    name: 'Turbidity',
    icon: Eye,
    description: 'Measure water clarity affecting light penetration',
    color: 'from-emerald-400 to-teal-500',
  },
  {
    name: 'TDS',
    icon: Zap,
    description: 'Analyze total dissolved solids concentration',
    color: 'from-purple-400 to-pink-500',
  },
  {
    name: 'Light Intensity',
    icon: Sun,
    description: 'Track sunlight levels essential for photosynthesis',
    color: 'from-yellow-400 to-amber-500',
  },
]

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-dark-navy via-deep-ocean to-deep-ocean">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-turquoise-data/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-coral-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-turquoise-data/5 rounded-full blur-3xl" />
        </div>

        {/* Wave SVG at bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path
              d="M0 60L48 55C96 50 192 40 288 45C384 50 480 70 576 75C672 80 768 70 864 60C960 50 1056 40 1152 45C1248 50 1344 70 1392 80L1440 90V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0V60Z"
              fill="white"
            />
          </svg>
        </div>

        <div className="container-custom relative z-10 text-center text-white py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6 border border-white/20">
              Student-Led Environmental Innovation
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold mb-6 leading-tight">
              Monitoring Coral Reefs
              <br />
              <span className="text-turquoise-data">Through Innovation</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-8">
              A multi-sensor Arduino system for real-time coral reef health assessment,
              combining technology with marine conservation efforts in Singapore.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/technology" className="btn-primary text-lg">
                Explore the Technology
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link href="/research" className="btn-secondary text-lg">
                View Research Data
              </Link>
            </div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="absolute bottom-32 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ChevronDown className="w-8 h-8 text-white/50" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Impact Metrics Section */}
      <section className="py-16 bg-white relative -mt-1">
        <div className="container-custom">
          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.1}>
            {metrics.map((metric) => (
              <StaggerItem key={metric.label}>
                <div className="card-aqua text-center group cursor-default">
                  <metric.icon className="w-8 h-8 text-turquoise-data mx-auto mb-3 group-hover:scale-110 transition-transform" />
                  <div className="metric-number">{metric.value}</div>
                  <div className="metric-label mt-2">{metric.label}</div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Project Overview Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <SlideIn direction="left">
              <span className="text-turquoise-data font-semibold uppercase tracking-wider text-sm">
                About the Project
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-deep-ocean mt-2 mb-6">
                Protecting Our Oceans with Real-Time Data
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Coral reefs are among the most biodiverse ecosystems on Earth, yet they face
                unprecedented threats from climate change, ocean acidification, and pollution.
                Our monitoring system provides critical real-time data to understand and protect
                these vital ecosystems.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Using an Arduino-based multi-sensor approach, we continuously track five key
                environmental parameters essential for coral health. This data enables early
                detection of stress conditions and supports evidence-based conservation strategies.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/technology" className="btn-outline">
                  Learn How It Works
                </Link>
                <Link href="/about-andy" className="text-deep-ocean font-medium hover:text-coral-accent transition-colors inline-flex items-center">
                  Meet the Creator
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </SlideIn>

            <SlideIn direction="right" delay={0.2}>
              <div className="relative">
                <div className="bg-gradient-to-br from-light-aqua to-turquoise-data/30 rounded-2xl p-8 lg:p-10">
                  <div className="bg-white rounded-xl p-6 shadow-lg">
                    <h3 className="font-heading font-semibold text-deep-ocean mb-4">
                      System Architecture
                    </h3>
                    <div className="space-y-3">
                      {['Sensors', 'Arduino Uno', 'Data Processing', 'Analysis', 'Insights'].map((step, index) => (
                        <div key={step} className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-turquoise-data/20 flex items-center justify-center text-turquoise-data font-mono text-sm">
                            {index + 1}
                          </div>
                          <span className="text-deep-ocean font-medium">{step}</span>
                          {index < 4 && (
                            <ArrowRight className="w-4 h-4 text-gray-300 ml-auto" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-coral-accent/20 rounded-full blur-2xl" />
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* Technology Showcase Section */}
      <section className="section-padding bg-light-aqua/30">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <span className="text-turquoise-data font-semibold uppercase tracking-wider text-sm">
              Our Sensors
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-deep-ocean mt-2 mb-4">
              Multi-Parameter Monitoring
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Five specialized sensors work together to provide a comprehensive view of
              reef health, enabling early detection of environmental stressors.
            </p>
          </FadeIn>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6" staggerDelay={0.1}>
            {sensors.map((sensor) => (
              <StaggerItem key={sensor.name}>
                <div className="card group text-center h-full">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${sensor.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                    <sensor.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-heading font-semibold text-deep-ocean mb-2">
                    {sensor.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {sensor.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Data Visualization Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <span className="text-turquoise-data font-semibold uppercase tracking-wider text-sm">
              Live Data Insights
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-deep-ocean mt-2 mb-4">
              Real-Time Sensor Readings
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Sample visualization of sensor data collected throughout a typical day,
              showing the dynamic nature of reef environments.
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="card p-6 lg:p-8">
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={sampleData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="time" stroke="#84A59D" />
                    <YAxis stroke="#84A59D" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#fff',
                        border: '1px solid #E5E7EB',
                        borderRadius: '8px',
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="temperature"
                      stroke="#FF6B6B"
                      strokeWidth={3}
                      dot={{ fill: '#FF6B6B', strokeWidth: 2 }}
                      name="Temperature (°C)"
                    />
                    <Line
                      type="monotone"
                      dataKey="pH"
                      stroke="#2EC4B6"
                      strokeWidth={3}
                      dot={{ fill: '#2EC4B6', strokeWidth: 2 }}
                      name="pH Level"
                    />
                    <Line
                      type="monotone"
                      dataKey="turbidity"
                      stroke="#0A2463"
                      strokeWidth={3}
                      dot={{ fill: '#0A2463', strokeWidth: 2 }}
                      name="Turbidity (NTU)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p className="text-center text-sm text-gray-500 mt-4">
                Sample data visualization • Actual readings may vary based on deployment location
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="section-padding bg-gradient-to-br from-deep-ocean to-dark-navy text-white relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-turquoise-data/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-1/2 -left-1/4 w-96 h-96 bg-coral-accent/10 rounded-full blur-3xl" />
        </div>

        <div className="container-custom relative z-10">
          <FadeIn className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              Interested in Collaboration?
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Whether you&apos;re a marine researcher, conservation organization, or fellow student
              passionate about environmental technology, I&apos;d love to connect and explore
              how we can work together to protect our coral reefs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:andy@example.com"
                className="btn-primary text-lg inline-flex items-center justify-center"
              >
                <Mail className="mr-2 w-5 h-5" />
                Get in Touch
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-lg inline-flex items-center justify-center"
              >
                <Github className="mr-2 w-5 h-5" />
                View on GitHub
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
