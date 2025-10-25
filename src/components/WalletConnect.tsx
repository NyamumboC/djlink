'use client'

import { useAccount, useConnect, useDisconnect, useBalance } from 'wagmi'
import { useState } from 'react'
import { Copy, Check, ExternalLink } from 'lucide-react'

export function WalletConnect() {
  const { address, isConnected } = useAccount()
  const { connect, connectors } = useConnect()
  const { disconnect } = useDisconnect()
  const { data: balance } = useBalance({ address })
  const [copied, setCopied] = useState(false)

  const copyAddress = async () => {
    if (address) {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const openBaseScan = () => {
    if (address) {
      window.open(`https://sepolia.basescan.org/address/${address}`, '_blank')
    }
  }

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-3">
        {/* Balance Display */}
        <div className="glass px-3 py-2 rounded-lg text-sm">
          <span className="text-green-400 font-medium">
            {balance ? parseFloat(balance.formatted).toFixed(4) : '0.0000'} ETH
          </span>
        </div>

        {/* Address with Actions */}
        <div className="glass px-3 py-2 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">
                {address.slice(0, 6)}...{address.slice(-4)}
              </span>
            </div>
            
            <div className="flex items-center gap-1">
              <button
                onClick={copyAddress}
                className="p-1 hover:bg-white/10 rounded transition-colors"
                title="Copy address"
              >
                {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
              </button>
              
              <button
                onClick={openBaseScan}
                className="p-1 hover:bg-white/10 rounded transition-colors"
                title="View on BaseScan"
              >
                <ExternalLink size={14} />
              </button>
              
              <button
                onClick={() => disconnect()}
                className="p-1 hover:bg-red-500/20 rounded transition-colors text-red-400 text-sm"
                title="Disconnect"
              >
                Disconnect
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Only show one connect button instead of multiple
  return (
    <button
      onClick={() => connect({ connector: connectors[0] })}
      className="bg-base-blue hover:bg-blue-600 px-4 py-2 rounded-lg transition-colors font-medium"
    >
      Connect Wallet
    </button>
  )
}
