'use client'

import { useAccount } from 'wagmi'

export function Basenames() {
  const { address } = useAccount()

  return (
    <div className="glass p-4 rounded-xl mb-4">
      <h4 className="font-semibold text-base-cyan mb-2">Base Identity</h4>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span>Wallet Address:</span>
          <span className="font-mono">{address?.slice(0, 8)}...{address?.slice(-6)}</span>
        </div>
        <div className="flex justify-between">
          <span>Basename:</span>
          <span className="text-yellow-400">Available for registration</span>
        </div>
        <button className="w-full bg-base-blue hover:bg-blue-600 py-2 rounded-lg text-xs transition-colors">
          Register Basename (.base.eth)
        </button>
      </div>
    </div>
  )
}
