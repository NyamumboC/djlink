'use client'

import { useState } from 'react'
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { CONTRACT_ADDRESSES } from '@/app/providers'

const SONG_REQUEST_ABI = [
  {
    "inputs": [],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "uint256",
        "name": "requestId",
        "type": "uint256"
      }
    ],
    "name": "RequestFulfilled",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "uint256",
        "name": "requestId",
        "type": "uint256"
      },
      {
        "indexed": true,
        "internalType": "address",
        "name": "patron",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "string",
        "name": "song",
        "type": "string"
      },
      {
        "indexed": false,
        "internalType": "string",
        "name": "artist",
        "type": "string"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "tip",
        "type": "uint256"
      }
    ],
    "name": "SongRequested",
    "type": "event"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "_requestId",
        "type": "uint256"
      }
    ],
    "name": "fulfillRequest",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "_song",
        "type": "string"
      },
      {
        "internalType": "string",
        "name": "_artist",
        "type": "string"
      }
    ],
    "name": "requestSong",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "withdrawEarnings",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
] as const

export function RealTransaction({ song, artist, tipAmount }: { 
  song: string; 
  artist: string; 
  tipAmount: string 
}) {
  const { isConnected } = useAccount()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { writeContract, data: hash, isPending, error } = useWriteContract()

  const { isLoading: isConfirming, isSuccess: isConfirmed } = 
    useWaitForTransactionReceipt({ hash })

  const submitRealRequest = async () => {
    if (!isConnected || !song || !artist) return

    setIsSubmitting(true)

    try {
      writeContract({
        address: CONTRACT_ADDRESSES.songRequest as `0x${string}`,
        abi: SONG_REQUEST_ABI,
        functionName: 'requestSong',
        args: [song, artist],
        value: BigInt(parseFloat(tipAmount) * 1e18)
      })
    } catch (err) {
      console.error('Transaction failed:', err)
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="bg-blue-500/20 border border-blue-500/50 rounded-lg p-4">
        <p className="text-blue-300 text-sm font-semibold mb-2">Ready for Real Transactions</p>
        <p className="text-blue-200 text-xs">
          Contract deployed to Base Sepolia. Connect wallet with test ETH to submit real onchain song requests!
        </p>
      </div>

      <button
        onClick={submitRealRequest}
        disabled={isPending || !song || !artist}
        className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed py-4 rounded-xl font-bold transition-all transform hover:scale-[1.02] disabled:scale-100"
      >
        {isPending ? (
          <div className="flex items-center justify-center gap-2">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            Sending Onchain Transaction...
          </div>
        ) : (
          <div className="flex items-center justify-center gap-3">
            Submit Real Transaction - Tip {tipAmount} ETH
          </div>
        )}
      </button>

      {isConfirming && (
        <div className="bg-yellow-500/20 rounded-lg p-3">
          <p className="text-yellow-300 text-sm">Waiting for confirmation...</p>
        </div>
      )}

      {isConfirmed && (
        <div className="bg-green-500/20 rounded-lg p-3">
          <p className="text-green-300 text-sm">Transaction confirmed on Base!</p>
        </div>
      )}

      {error && (
        <div className="bg-red-500/20 rounded-lg p-3">
          <p className="text-red-300 text-sm">Error: {error.message}</p>
        </div>
      )}
    </div>
  )
}
