'use client'

import { useState } from 'react'
import { useAccount, useBalance } from 'wagmi'
import { WalletConnect } from '@/components/WalletConnect'
import { RealTransaction } from '@/components/RealTransaction'
import { Music, Send, DollarSign, Clock, Users, ExternalLink } from 'lucide-react'

export default function EventPage({ params }: { params: { id: string } }) {
  const { address, isConnected, chain } = useAccount()
  const { data: balance } = useBalance({ address })
  const [song, setSong] = useState('')
  const [artist, setArtist] = useState('')
  const [tipAmount, setTipAmount] = useState('0.001')
  const [useRealTx, setUseRealTx] = useState(false)

  const submitRequest = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isConnected || !song || !artist) return

    if (useRealTx) {
      return
    }

    alert(`Song request submitted!\n\n"${song}" by ${artist}\nTip: ${tipAmount} ETH\n\nThe DJ will see your request!`)
    setSong('')
    setArtist('')
  }

  const tipAmounts = [
    { value: '0.0005', label: '0.0005 ETH' },
    { value: '0.001', label: '0.001 ETH' },
    { value: '0.005', label: '0.005 ETH' },
    { value: '0.01', label: '0.01 ETH' },
  ]

  return (
    <div className="min-h-screen p-4 md:p-8 bg-gradient-to-br from-base-dark to-black">
      <nav className="glass-heavy rounded-2xl p-4 mb-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-base-blue/20 rounded-xl">
              <Music className="h-6 w-6 text-base-cyan" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Event #{params.id}</h1>
              <p className="text-sm text-gray-400">Live DJ Session on Base</p>
            </div>
          </div>
          <WalletConnect />
        </div>
      </nav>

      <div className="max-w-2xl mx-auto">
        {isConnected && chain && (
          <div className="glass p-4 rounded-xl mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${chain.id === 84532 ? 'bg-green-400' : 'bg-yellow-400'}`}></div>
                <span className="text-sm font-medium">
                  {chain.id === 84532 ? 'Connected to Base Sepolia' : `Connected to ${chain.name}`}
                </span>
              </div>
              {balance && (
                <span className="text-sm text-green-400">
                  {parseFloat(balance.formatted).toFixed(4)} ETH
                </span>
              )}
            </div>
          </div>
        )}

        <div className="glass-heavy p-6 rounded-2xl mb-8">
          <h1 className="text-3xl font-bold mb-2 text-gradient">Request a Song</h1>
          <p className="text-gray-400 mb-6">
            Support the DJ and get your song played by tipping with crypto on Base Network
          </p>

          {!isConnected ? (
            <div className="text-center py-8">
              <div className="p-4 bg-yellow-500/20 rounded-xl mb-4">
                <p className="text-yellow-200">Connect your wallet to request songs</p>
              </div>
              <WalletConnect />
            </div>
          ) : (
            <form onSubmit={submitRequest} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Song Title *</label>
                  <input
                    type="text"
                    value={song}
                    onChange={(e) => setSong(e.target.value)}
                    className="w-full bg-black/50 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-base-cyan transition-colors"
                    placeholder="Enter song title"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Artist *</label>
                  <input
                    type="text"
                    value={artist}
                    onChange={(e) => setArtist(e.target.value)}
                    className="w-full bg-black/50 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-base-cyan transition-colors"
                    placeholder="Enter artist name"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-3">Tip Amount (ETH)</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
                  {tipAmounts.map((amount) => (
                    <button
                      key={amount.value}
                      type="button"
                      onClick={() => setTipAmount(amount.value)}
                      className={`py-3 rounded-lg transition-all ${
                        tipAmount === amount.value
                          ? 'bg-base-cyan text-black font-bold'
                          : 'glass hover:bg-white/20'
                      }`}
                    >
                      {amount.label}
                    </button>
                  ))}
                </div>
                <div className="relative">
                  <input
                    type="text"
                    value={tipAmount}
                    onChange={(e) => setTipAmount(e.target.value)}
                    className="w-full bg-black/50 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-base-cyan transition-colors"
                    placeholder="Custom amount"
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                    ETH
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-blue-500/10 rounded-lg">
                <input
                  type="checkbox"
                  id="realTx"
                  checked={useRealTx}
                  onChange={(e) => setUseRealTx(e.target.checked)}
                  className="w-4 h-4 text-base-cyan bg-gray-700 border-gray-600 rounded focus:ring-base-cyan focus:ring-2"
                />
                <label htmlFor="realTx" className="text-sm font-medium">
                  Enable Real Onchain Transactions (Base Sepolia)
                </label>
              </div>

              {useRealTx ? (
                <RealTransaction song={song} artist={artist} tipAmount={tipAmount} />
              ) : (
                <button
                  type="submit"
                  disabled={!song || !artist}
                  className="w-full bg-gradient-to-r from-base-blue to-base-cyan hover:from-blue-600 hover:to-cyan-600 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed py-4 rounded-xl font-bold transition-all transform hover:scale-[1.02] disabled:scale-100"
                >
                  <div className="flex items-center justify-center gap-3">
                    <Send size={20} />
                    Submit Song Request - Tip {tipAmount} ETH
                  </div>
                </button>
              )}
            </form>
          )}
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="glass p-4 rounded-xl text-center">
            <Users className="h-8 w-8 text-base-cyan mx-auto mb-2" />
            <div className="text-2xl font-bold">24</div>
            <div className="text-sm text-gray-400">Listeners</div>
          </div>
          <div className="glass p-4 rounded-xl text-center">
            <Clock className="h-8 w-8 text-base-cyan mx-auto mb-2" />
            <div className="text-2xl font-bold">2:45</div>
            <div className="text-sm text-gray-400">Hours Live</div>
          </div>
          <div className="glass p-4 rounded-xl text-center">
            <DollarSign className="h-8 w-8 text-base-cyan mx-auto mb-2" />
            <div className="text-2xl font-bold">0.42</div>
            <div className="text-sm text-gray-400">ETH Earned</div>
          </div>
        </div>

        <div className="glass p-6 rounded-2xl">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
            Now Playing
          </h3>
          <div className="flex items-center gap-4">
            <div className="bg-base-blue/20 p-4 rounded-xl">
              <Music className="h-8 w-8 text-base-cyan" />
            </div>
            <div className="flex-1">
              <div className="font-bold text-xl">Blinding Lights</div>
              <div className="text-gray-400">The Weeknd</div>
              <div className="text-sm text-gray-500 mt-1">Requested by 0x8a3...f21 • Tip: 0.05 ETH</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
