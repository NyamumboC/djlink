'use client'

import { useAccount, useBalance } from 'wagmi'

export function BaseFeatures() {
  const { address, isConnected } = useAccount()
  const { data: balance } = useBalance({ address })

  return (
    <div className="glass p-6 rounded-2xl mb-8">
      <h3 className="text-xl font-bold mb-4 text-gradient">Base Network Features</h3>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <h4 className="font-semibold text-base-cyan">‚úÖ Built on Base</h4>
          <p className="text-sm text-gray-400">Leveraging Base's low fees and high speed</p>
        </div>
        <div className="space-y-2">
          <h4 className="font-semibold text-base-cyan">Ì¥ó Onchain Identity</h4>
          <p className="text-sm text-gray-400">Build your reputation onchain</p>
        </div>
        <div className="space-y-2">
          <h4 className="font-semibold text-base-cyan">Ì≤∏ Micro-transactions</h4>
          <p className="text-sm text-gray-400">$0.01 fees enable small tips</p>
        </div>
        <div className="space-y-2">
          <h4 className="font-semibold text-base-cyan">Ìºç Global Access</h4>
          <p className="text-sm text-gray-400">Anyone with internet can participate</p>
        </div>
      </div>
      
      {isConnected && (
        <div className="mt-4 p-4 bg-green-500/20 rounded-lg">
          <p className="text-green-400 text-sm">
            ‚úÖ Connected to Base {balance && `‚Ä¢ Balance: ${parseFloat(balance.formatted).toFixed(4)} ETH`}
          </p>
        </div>
      )}
    </div>
  )
}
