'use client'

import { motion } from 'framer-motion'
import {
  Cpu,
  Thermometer,
  Droplets,
  Eye,
  Zap,
  Sun,
  ArrowRight,
  Cable,
  Battery,
  Wifi,
  HardDrive,
  Github,
  FileCode,
  Download,
  ExternalLink,
} from 'lucide-react'
import {
  FadeIn,
  SlideIn,
  StaggerContainer,
  StaggerItem,
} from '@/components/AnimatedSection'

const sensors = [
  {
    name: 'Temperature Sensor',
    model: 'DS18B20',
    icon: Thermometer,
    parameter: 'Water Temperature',
    range: '-55°C to +125°C',
    accuracy: '±0.5°C',
    interface: 'OneWire Digital',
    color: 'from-red-400 to-orange-500',
    description: 'Waterproof digital temperature sensor ideal for underwater applications. Critical for monitoring thermal stress that can cause coral bleaching.',
    importance: 'Temperature above 29°C for extended periods can trigger coral bleaching events.',
  },
  {
    name: 'pH Sensor',
    model: 'PH-4502C',
    icon: Droplets,
    parameter: 'Acidity/Alkalinity',
    range: '0 - 14 pH',
    accuracy: '±0.1 pH',
    interface: 'Analog',
    color: 'from-blue-400 to-indigo-500',
    description: 'Measures hydrogen ion concentration in water. Essential for tracking ocean acidification which affects coral calcification.',
    importance: 'Healthy reef pH ranges from 8.1-8.4. Values below 8.0 indicate acidification stress.',
  },
  {
    name: 'Turbidity Sensor',
    model: 'SEN0189',
    icon: Eye,
    parameter: 'Water Clarity',
    range: '0 - 1000 NTU',
    accuracy: '±5%',
    interface: 'Analog',
    color: 'from-emerald-400 to-teal-500',
    description: 'Detects suspended particles affecting light penetration. High turbidity blocks sunlight needed for coral photosynthesis.',
    importance: 'Corals require clear water (<10 NTU) for adequate light reaching their symbiotic algae.',
  },
  {
    name: 'TDS Sensor',
    model: 'TDS Meter V1.0',
    icon: Zap,
    parameter: 'Total Dissolved Solids',
    range: '0 - 1000 ppm',
    accuracy: '±10%',
    interface: 'Analog',
    color: 'from-purple-400 to-pink-500',
    description: 'Measures concentration of dissolved substances including minerals and salts. Indicates water quality and pollution levels.',
    importance: 'Unusual TDS levels can indicate pollution, runoff, or changes in water composition.',
  },
  {
    name: 'Light Sensor',
    model: 'BH1750',
    icon: Sun,
    parameter: 'Light Intensity',
    range: '0 - 65535 lux',
    accuracy: '±20%',
    interface: 'I2C Digital',
    color: 'from-yellow-400 to-amber-500',
    description: 'Measures ambient light levels reaching the coral. Sunlight drives photosynthesis in zooxanthellae algae.',
    importance: 'Corals need 10,000-30,000 lux for optimal photosynthesis in shallow reefs.',
  },
]

const components = [
  {
    name: 'Arduino Uno R3',
    category: 'Microcontroller',
    icon: Cpu,
    description: 'Main processing unit that reads sensor data and performs calculations',
    specs: ['ATmega328P', '16 MHz', '32KB Flash', '2KB SRAM'],
  },
  {
    name: 'Breadboard',
    category: 'Prototyping',
    icon: Cable,
    description: 'Allows for easy circuit assembly and modification without soldering',
    specs: ['830 tie points', 'Reusable', 'Color-coded rails'],
  },
  {
    name: 'Power Supply',
    category: 'Power',
    icon: Battery,
    description: 'Provides stable voltage for the system components',
    specs: ['9V Battery', 'USB Option', 'Voltage Regulator'],
  },
  {
    name: 'Data Storage',
    category: 'Storage',
    icon: HardDrive,
    description: 'SD card module for local data logging and backup',
    specs: ['MicroSD Support', 'SPI Interface', 'FAT32 Format'],
  },
  {
    name: 'Communication',
    category: 'Connectivity',
    icon: Wifi,
    description: 'Optional WiFi module for remote data transmission',
    specs: ['ESP8266', '2.4GHz WiFi', 'TCP/IP Stack'],
  },
]

const codeSnippet = `// ReefSync Sensor Reading Example
#include <OneWire.h>
#include <DallasTemperature.h>

#define ONE_WIRE_BUS 2
OneWire oneWire(ONE_WIRE_BUS);
DallasTemperature sensors(&oneWire);

void setup() {
  Serial.begin(9600);
  sensors.begin();
}

void loop() {
  sensors.requestTemperatures();
  float temp = sensors.getTempCByIndex(0);

  Serial.print("Temperature: ");
  Serial.print(temp);
  Serial.println(" °C");

  delay(1000);
}`

export default function TechnologyPage() {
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
              Technical Deep Dive
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
              The Technology Behind ReefSync
            </h1>
            <p className="text-lg text-gray-300 mb-8">
              Explore the hardware, sensors, and software that power our coral reef
              monitoring system. From Arduino programming to environmental sensing,
              discover how each component works together.
            </p>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center"
            >
              <Github className="mr-2 w-5 h-5" />
              View Source Code
            </a>
          </motion.div>
        </div>
      </section>

      {/* System Architecture */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <span className="text-turquoise-data font-semibold uppercase tracking-wider text-sm">
              How It Works
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-deep-ocean mt-2 mb-4">
              System Architecture
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A modular design that allows for easy expansion and customization
              based on monitoring requirements.
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="bg-light-aqua/30 rounded-2xl p-8 lg:p-12">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                {['Sensors', 'Arduino Uno', 'Data Processing', 'Analysis', 'Insights'].map((step, index) => (
                  <div key={step} className="flex items-center">
                    <div className="text-center">
                      <div className="w-20 h-20 rounded-2xl bg-white shadow-lg flex items-center justify-center mb-3 mx-auto">
                        <span className="text-2xl font-mono font-bold text-turquoise-data">
                          {index + 1}
                        </span>
                      </div>
                      <span className="font-semibold text-deep-ocean">{step}</span>
                    </div>
                    {index < 4 && (
                      <ArrowRight className="w-8 h-8 text-turquoise-data mx-4 hidden lg:block" />
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-5 gap-4 text-sm text-gray-600">
                <p>5 specialized sensors measure environmental parameters</p>
                <p>ATmega328P microcontroller reads and processes signals</p>
                <p>Algorithms convert raw data to meaningful measurements</p>
                <p>Data is logged, visualized, and analyzed for patterns</p>
                <p>Actionable insights support conservation decisions</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Sensor Specifications */}
      <section className="section-padding bg-gray-50" id="sensors">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <span className="text-turquoise-data font-semibold uppercase tracking-wider text-sm">
              Sensor Details
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-deep-ocean mt-2 mb-4">
              Environmental Sensors
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Each sensor is carefully selected to monitor critical parameters
              affecting coral reef health.
            </p>
          </FadeIn>

          <div className="space-y-6">
            {sensors.map((sensor, index) => (
              <FadeIn key={sensor.name} delay={index * 0.1}>
                <div className="card overflow-hidden">
                  <div className="flex flex-col lg:flex-row">
                    <div className={`lg:w-48 p-6 bg-gradient-to-br ${sensor.color} flex items-center justify-center`}>
                      <sensor.icon className="w-16 h-16 text-white" />
                    </div>
                    <div className="flex-1 p-6">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div>
                          <h3 className="text-xl font-heading font-bold text-deep-ocean mb-1">
                            {sensor.name}
                          </h3>
                          <p className="text-turquoise-data font-mono text-sm mb-3">
                            Model: {sensor.model}
                          </p>
                          <p className="text-gray-600 mb-4">
                            {sensor.description}
                          </p>
                          <div className="bg-light-aqua/50 rounded-lg p-3 text-sm text-deep-ocean">
                            <strong>Why it matters:</strong> {sensor.importance}
                          </div>
                        </div>
                        <div className="md:text-right space-y-2 text-sm">
                          <div>
                            <span className="text-gray-500">Parameter:</span>{' '}
                            <span className="font-medium text-deep-ocean">{sensor.parameter}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">Range:</span>{' '}
                            <span className="font-mono text-deep-ocean">{sensor.range}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">Accuracy:</span>{' '}
                            <span className="font-mono text-deep-ocean">{sensor.accuracy}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">Interface:</span>{' '}
                            <span className="font-medium text-deep-ocean">{sensor.interface}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Hardware Components */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <span className="text-turquoise-data font-semibold uppercase tracking-wider text-sm">
              Hardware
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-deep-ocean mt-2 mb-4">
              Core Components
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The building blocks of our monitoring system, designed for reliability
              and ease of assembly.
            </p>
          </FadeIn>

          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
            {components.map((component) => (
              <StaggerItem key={component.name}>
                <div className="card h-full">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-turquoise-data/10 flex items-center justify-center">
                      <component.icon className="w-6 h-6 text-turquoise-data" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-deep-ocean">
                        {component.name}
                      </h3>
                      <span className="text-xs text-gray-500 uppercase tracking-wider">
                        {component.category}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{component.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {component.specs.map((spec) => (
                      <span
                        key={spec}
                        className="px-2 py-1 bg-gray-100 rounded text-xs font-mono text-gray-600"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Code Section */}
      <section className="section-padding bg-dark-navy text-white" id="documentation">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <SlideIn direction="left">
              <span className="text-turquoise-data font-semibold uppercase tracking-wider text-sm">
                Open Source
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 mb-6">
                Code & Documentation
              </h2>
              <p className="text-gray-300 mb-6">
                The entire project is open source and available on GitHub. Whether you&apos;re
                looking to replicate the system, contribute improvements, or learn from the
                code, all resources are freely available.
              </p>
              <div className="space-y-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors group"
                >
                  <Github className="w-6 h-6 text-turquoise-data" />
                  <div className="flex-1">
                    <div className="font-medium">GitHub Repository</div>
                    <div className="text-sm text-gray-400">Full source code and documentation</div>
                  </div>
                  <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-turquoise-data transition-colors" />
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors group"
                >
                  <FileCode className="w-6 h-6 text-coral-accent" />
                  <div className="flex-1">
                    <div className="font-medium">Wiring Diagram</div>
                    <div className="text-sm text-gray-400">Circuit schematic and connections</div>
                  </div>
                  <Download className="w-5 h-5 text-gray-400 group-hover:text-coral-accent transition-colors" />
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors group"
                >
                  <Download className="w-6 h-6 text-yellow-400" />
                  <div className="flex-1">
                    <div className="font-medium">Bill of Materials</div>
                    <div className="text-sm text-gray-400">Complete parts list with links</div>
                  </div>
                  <Download className="w-5 h-5 text-gray-400 group-hover:text-yellow-400 transition-colors" />
                </a>
              </div>
            </SlideIn>

            <SlideIn direction="right" delay={0.2}>
              <div className="bg-[#1e1e1e] rounded-xl overflow-hidden shadow-2xl">
                <div className="flex items-center gap-2 px-4 py-3 bg-[#2d2d2d] border-b border-gray-700">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-gray-400 text-sm ml-2">sensor_reading.ino</span>
                </div>
                <pre className="p-4 text-sm overflow-x-auto">
                  <code className="text-gray-300 font-mono">{codeSnippet}</code>
                </pre>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* Bill of Materials */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <span className="text-turquoise-data font-semibold uppercase tracking-wider text-sm">
              Build Your Own
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-deep-ocean mt-2 mb-4">
              Bill of Materials
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Everything you need to build your own coral reef monitoring system.
              Total estimated cost: $50-75 USD.
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-light-aqua/50">
                    <th className="px-6 py-4 text-left font-heading font-semibold text-deep-ocean">Component</th>
                    <th className="px-6 py-4 text-left font-heading font-semibold text-deep-ocean">Model/Type</th>
                    <th className="px-6 py-4 text-center font-heading font-semibold text-deep-ocean">Qty</th>
                    <th className="px-6 py-4 text-right font-heading font-semibold text-deep-ocean">Est. Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-deep-ocean">Arduino Uno R3</td>
                    <td className="px-6 py-4 font-mono text-sm text-gray-600">ATmega328P</td>
                    <td className="px-6 py-4 text-center">1</td>
                    <td className="px-6 py-4 text-right font-mono">$12.00</td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-deep-ocean">Temperature Sensor</td>
                    <td className="px-6 py-4 font-mono text-sm text-gray-600">DS18B20 Waterproof</td>
                    <td className="px-6 py-4 text-center">1</td>
                    <td className="px-6 py-4 text-right font-mono">$4.00</td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-deep-ocean">pH Sensor Module</td>
                    <td className="px-6 py-4 font-mono text-sm text-gray-600">PH-4502C</td>
                    <td className="px-6 py-4 text-center">1</td>
                    <td className="px-6 py-4 text-right font-mono">$15.00</td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-deep-ocean">Turbidity Sensor</td>
                    <td className="px-6 py-4 font-mono text-sm text-gray-600">SEN0189</td>
                    <td className="px-6 py-4 text-center">1</td>
                    <td className="px-6 py-4 text-right font-mono">$10.00</td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-deep-ocean">TDS Sensor</td>
                    <td className="px-6 py-4 font-mono text-sm text-gray-600">TDS Meter V1.0</td>
                    <td className="px-6 py-4 text-center">1</td>
                    <td className="px-6 py-4 text-right font-mono">$8.00</td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-deep-ocean">Light Sensor</td>
                    <td className="px-6 py-4 font-mono text-sm text-gray-600">BH1750</td>
                    <td className="px-6 py-4 text-center">1</td>
                    <td className="px-6 py-4 text-right font-mono">$3.00</td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-deep-ocean">Breadboard & Wires</td>
                    <td className="px-6 py-4 font-mono text-sm text-gray-600">830 points + jumpers</td>
                    <td className="px-6 py-4 text-center">1</td>
                    <td className="px-6 py-4 text-right font-mono">$5.00</td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-deep-ocean">Resistors & Misc</td>
                    <td className="px-6 py-4 font-mono text-sm text-gray-600">4.7kΩ, capacitors</td>
                    <td className="px-6 py-4 text-center">-</td>
                    <td className="px-6 py-4 text-right font-mono">$2.00</td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr className="bg-deep-ocean text-white">
                    <td className="px-6 py-4 font-heading font-semibold" colSpan={3}>Total Estimated Cost</td>
                    <td className="px-6 py-4 text-right font-mono font-bold">$59.00</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
