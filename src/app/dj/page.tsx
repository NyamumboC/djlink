'use client'

import { useState, useEffect } from 'react'
import { useAccount, useBalance, useBlockNumber } from 'wagmi'
import { WalletConnect } from '@/components/WalletConnect'
import { QRCodeGenerator } from '@/components/QRCodeGenerator'
import { Music, Play, Check, X, DollarSign, Users, TrendingUp, Clock } from 'lucide-react'

interface SongRequest {
  id: string
  song: string
  artist: string
  tip: string
  from: string
  status: 'pending' | 'playing' | 'completed'
  txHash: string
  timestamp: number
}

export default function DJDashboard() {
  const { address, isConnected } = useAccount()
  const { data: balance } = useBalance({ address })
  const { data: blockNumber } = useBlockNumber({ watch: true })
  const [requests, setRequests] = useState<SongRequest[]>([])
  const [totalEarnings, setTotalEarnings] = useState('0')

  // Initialize with demo data
  useEffect(() => {
    if (isConnected) {
      const mockRequests: SongRequest[] = [
        {
          id: '1',
          song: 'Starboy',
          artist: 'The Weeknd',
          tip: '0.05',
          from: '0x742d35Cc6634C0532925a3b8D4B',
          status: 'pending',
          txHash: '0x8aa...f3c1',
          timestamp: Date.now() - 300000
        },
        {
          id: '2',
          song: 'One Dance',
          artist: 'Drake ft. Kyla & Wizkid',
          tip: '0.01',
          from: '0x8a3b2f5c9d1e8a7b4c6d9f2a1b3',
          status: 'pending',
          txHash: '0x4bb...a2d9',
          timestamp: Date.now() - 180000
        },
        {
          id: '3',
          song: 'Blinding Lights',
          artist: 'The Weeknd',
          tip: '0.1',
          from: '0x3c8a1f8b2e5d0c7a6b9f4e2c3a',
          status: 'playing',
          txHash: '0x7cc...b8e2',
          timestamp: Date.now() - 60000
        }
      ]
      setRequests(mockRequests)
      setTotalEarnings('0.16')
    } else {
      setRequests([])
      setTotalEarnings('0')
    }
  }, [isConnected])

  const updateRequestStatus = (id: string, status: SongRequest['status']) => {
    setRequests(prev => prev.map(req => 
      req.id === id ? { ...req, status } : req
    ))
    
    // Update earnings when completing a request
    if (status === 'completed') {
      const request = requests.find(r => r.id === id)
      if (request) {
        const currentEarnings = parseFloat(totalEarnings)
        const tipEarnings = parseFloat(request.tip)
        setTotalEarnings((currentEarnings + tipEarnings).toFixed(3))
      }
    }
  }

  const pendingRequests = requests.filter(r => r.status === 'pending')
  const playingRequests = requests.filter(r => r.status === 'playing')
  const completedCount = requests.filter(r => r.status === 'completed').length

  if (!isConnected) {
    return (
      <div className="min-h-screen p-8 bg-gradient-to-br from-base-dark to-black">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-8 text-gradient">DJ Dashboard</h1>
          <p className="text-xl mb-8 text-gray-300">
            Connect your wallet to manage your events and song requests
          </p>
          <WalletConnect />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-4 md:p-8 bg-gradient-to-br from-base-dark to-black">
      {/* Navigation */}
      <nav className="glass-heavy rounded-2xl p-4 mb-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-base-blue/20 rounded-xl">
              <Music className="h-6 w-6 text-base-cyan" />
            </div>
            <div>
              <h1 className="text-xl font-bold">DJ Dashboard</h1>
              <p className="text-sm text-gray-400">Powered by DJlink on Base</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-400 hidden sm:block">
              Block: {blockNumber?.toString()}
            </div>
            <WalletConnect />
          </div>
        </div>
      </nav>

      <div className="grid lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {/* Stats Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-heavy p-6 rounded-2xl">
            <h3 className="text-lg font-bold mb-4">Event Stats</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-base-cyan" />
                  <span>Listeners</span>
                </div>
                <span className="text-base-cyan font-bold">42</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp size={16} className="text-green-400" />
                  <span>Total Earnings</span>
                </div>
                <span className="text-green-400 font-bold">{totalEarnings} ETH</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-yellow-400" />
                  <span>Pending</span>
                </div>
                <span className="text-yellow-400 font-bold">{pendingRequests.length}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Play size={16} className="text-blue-400" />
                  <span>Now Playing</span>
                </div>
                <span className="text-blue-400 font-bold">{playingRequests.length}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Check size={16} className="text-green-400" />
                  <span>Completed</span>
                </div>
                <span className="text-green-400 font-bold">{completedCount}</span>
              </div>
            </div>
          </div>

          <QRCodeGenerator eventId="your-live-event" />
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-8">
          {/* Now Playing */}
          {playingRequests.length > 0 && (
            <div className="gradient-border">
              <div className="glass-heavy p-6 rounded-2xl">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Play className="text-base-cyan" />
                  Now Playing
                </h2>
                {playingRequests.map((request) => (
                  <div key={request.id} className="flex items-center justify-between p-4 bg-base-blue/10 rounded-xl">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold">{request.song}</h3>
                      <p className="text-gray-400">{request.artist}</p>
                      <p className="text-sm text-gray-500">From: {request.from}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 text-green-400 text-lg font-bold">
                        <DollarSign size={20} />
                        {request.tip} ETH
                      </div>
                      <button
                        onClick={() => updateRequestStatus(request.id, 'completed')}
                        className="mt-2 bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg transition-colors"
                      >
                        Complete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Request Queue */}
          <div className="glass-heavy p-6 rounded-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Request Queue</h2>
              <span className="glass px-3 py-1 rounded-full text-sm">
                {pendingRequests.length} pending
              </span>
            </div>

            {pendingRequests.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <Music className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p>No pending song requests</p>
                <p className="text-sm mt-2">Share your QR code to get requests!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingRequests.map((request) => (
                  <div key={request.id} className="glass p-4 rounded-xl hover:bg-white/5 transition-colors">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg">{request.song}</h3>
                        <p className="text-gray-400">{request.artist}</p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                          <span>From: {request.from.slice(0, 8)}...{request.from.slice(-6)}</span>
                          <span>TX: {request.txHash.slice(0, 10)}...</span>
                        </div>
                      </div>
                      
                      <div className="flex flex-col sm:items-end gap-3">
                        <div className="flex items-center gap-2 text-green-400 text-xl font-bold">
                          <DollarSign size={20} />
                          {request.tip} ETH
                        </div>
                        
                        <div className="flex gap-2">
                          <button
                            onClick={() => updateRequestStatus(request.id, 'playing')}
                            className="flex items-center gap-2 bg-base-blue hover:bg-blue-600 px-4 py-2 rounded-lg transition-colors"
                          >
                            <Play size={16} />
                            Play Now
                          </button>
                          <button
                            onClick={() => updateRequestStatus(request.id, 'completed')}
                            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition-colors"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
