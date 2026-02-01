import Link from 'next/link'
import { Waves, Github, Mail, Linkedin, Heart } from 'lucide-react'

const footerLinks = {
  navigation: [
    { href: '/', label: 'Home' },
    { href: '/technology', label: 'Technology' },
    { href: '/research', label: 'Research' },
    { href: '/impact', label: 'Impact' },
    { href: '/about-andy', label: 'About Andy' },
  ],
  resources: [
    { href: 'https://github.com', label: 'GitHub Repository', external: true },
    { href: '/technology#documentation', label: 'Documentation' },
    { href: '/research#data', label: 'Research Data' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-deep-ocean text-white">
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-turquoise-data to-coral-accent rounded-lg flex items-center justify-center">
                <Waves className="w-6 h-6 text-white" />
              </div>
              <span className="font-heading font-bold text-xl">ReefSync</span>
            </Link>
            <p className="text-gray-300 mb-6 max-w-md">
              An innovative Arduino-based coral reef monitoring system designed to protect
              marine ecosystems through real-time sensor data collection and analysis.
            </p>
            <div className="flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-turquoise-data transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="mailto:andy@example.com"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-turquoise-data transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-turquoise-data transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Navigation</h3>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-turquoise-data transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Resources</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-turquoise-data transition-colors"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-gray-300 hover:text-turquoise-data transition-colors"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} ReefSync. Built with{' '}
            <Heart className="w-4 h-4 inline text-coral-accent" /> for ocean conservation.
          </p>
          <p className="text-gray-400 text-sm">
            A project by Andy • Singapore
          </p>
        </div>
      </div>
    </footer>
  )
}
