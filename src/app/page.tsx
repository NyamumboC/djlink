'use client'

import Link from 'next/link'
import { WalletConnect } from '@/components/WalletConnect'
import { QRCodeGenerator } from '@/components/QRCodeGenerator'
import { Music, Zap, Users, Shield, Star, Rocket, Coins, Globe, QrCode } from 'lucide-react'

export default function Home() {
  const features = [
    {
      icon: Zap,
      title: 'Instant Payments',
      description: 'Get paid instantly with ~$0.01 transaction fees on Base'
    },
    {
      icon: Users,
      title: 'Global Access',
      description: 'Anyone with internet can join and participate in your events'
    },
    {
      icon: Shield,
      title: 'Fully Transparent',
      description: 'All transactions visible on BaseScan - no hidden fees'
    },
    {
      icon: Rocket,
      title: 'Gas Optimized',
      description: 'Built on Base for the lowest gas fees in the ecosystem'
    },
    {
      icon: Coins,
      title: 'Base Native',
      description: 'Built specifically for Base with account abstraction ready'
    },
    {
      icon: QrCode,
      title: 'QR Code Access',
      description: 'Scan to join events instantly - no downloads needed'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-base-dark via-black to-base-dark">
      {/* Navigation */}
      <nav className="glass-heavy border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="p-2 bg-gradient-to-r from-base-blue to-base-cyan rounded-xl mr-3">
                <Music className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-base-blue to-base-cyan bg-clip-text text-transparent">
                DJlink
              </span>
            </div>
            <WalletConnect />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-20 px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          <span className="bg-gradient-to-r from-base-blue via-base-cyan to-base-blue bg-clip-text text-transparent">
            Onchain DJ Experience
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-3xl mx-auto">
          Request songs and tip DJs with crypto. Built on Base for instant, low-fee transactions.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link 
            href="/dj"
            className="bg-gradient-to-r from-base-blue to-blue-600 hover:from-blue-600 hover:to-blue-700 px-8 py-4 rounded-xl text-lg font-semibold transition-all transform hover:scale-105 shadow-lg shadow-blue-500/25"
          >
            Start DJing
          </Link>
          <Link 
            href="/event/demo"
            className="glass-heavy hover:bg-white/10 px-8 py-4 rounded-xl text-lg font-semibold transition-all transform hover:scale-105 border border-white/20"
          >
            Join Demo Event
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mb-20">
          <div className="text-center">
            <div className="text-3xl font-bold text-base-cyan">$0.01</div>
            <div className="text-gray-400">Avg. Fee</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-base-cyan">2s</div>
            <div className="text-gray-400">Tx Time</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-base-cyan">100%</div>
            <div className="text-gray-400">Onchain</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-base-cyan">Global</div>
            <div className="text-gray-400">Access</div>
          </div>
        </div>

        {/* QR Code Demo Section */}
        <div className="max-w-2xl mx-auto mb-20">
          <div className="glass-heavy p-8 rounded-2xl text-center">
            <h2 className="text-3xl font-bold mb-4 text-gradient">Scan. Request. Tip.</h2>
            <p className="text-gray-400 mb-6">
              Experience the future of live music with our simple QR code flow
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="bg-base-blue/20 p-4 rounded-xl w-fit mx-auto mb-3">
                  <QrCode className="h-8 w-8 text-base-cyan" />
                </div>
                <h3 className="font-bold mb-2">1. Scan QR Code</h3>
                <p className="text-sm text-gray-400">Join any DJ event instantly</p>
              </div>
              <div className="text-center">
                <div className="bg-base-blue/20 p-4 rounded-xl w-fit mx-auto mb-3">
                  <Music className="h-8 w-8 text-base-cyan" />
                </div>
                <h3 className="font-bold mb-2">2. Request Songs</h3>
                <p className="text-sm text-gray-400">Choose your favorite tracks</p>
              </div>
              <div className="text-center">
                <div className="bg-base-blue/20 p-4 rounded-xl w-fit mx-auto mb-3">
                  <Coins className="h-8 w-8 text-base-cyan" />
                </div>
                <h3 className="font-bold mb-2">3. Tip with Crypto</h3>
                <p className="text-sm text-gray-400">Support artists instantly</p>
              </div>
            </div>

            {/* Demo QR Code */}
            <div className="max-w-xs mx-auto">
              <QRCodeGenerator eventId="demo" />
            </div>
          </div>
        </div>

        {/* Features */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gradient">Why DJlink?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="glass p-6 rounded-2xl hover:bg-white/5 transition-all group"
              >
                <div className="p-3 bg-base-blue/20 rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="h-6 w-6 text-base-cyan" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 p-8 rounded-2xl gradient-border max-w-4xl mx-auto">
          <div className="bg-base-dark rounded-2xl p-8">
            <h2 className="text-3xl font-bold mb-4">Ready to Revolutionize DJing?</h2>
            <p className="text-gray-300 mb-6">
              Join the future of music performance with instant crypto payments and global accessibility.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/dj"
                className="bg-base-blue hover:bg-blue-600 px-6 py-3 rounded-lg font-semibold transition-colors text-center"
              >
                Start DJing on Base
              </Link>
              <Link 
                href="/event/demo"
                className="border border-base-cyan text-base-cyan hover:bg-base-cyan hover:text-black px-6 py-3 rounded-lg font-semibold transition-colors text-center"
              >
                Try Demo Event
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
