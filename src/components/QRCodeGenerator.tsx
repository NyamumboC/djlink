'use client'

import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Copy, Download, Share2 } from 'lucide-react'

interface QRCodeGeneratorProps {
  eventId: string
}

export function QRCodeGenerator({ eventId }: QRCodeGeneratorProps) {
  const [copied, setCopied] = useState(false)
  const eventUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/event/${eventId}`

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(eventUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const downloadQR = () => {
    // Create a canvas element to render the QR code for download
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    const svg = document.getElementById('qr-code')
    
    if (svg && ctx) {
      const svgData = new XMLSerializer().serializeToString(svg)
      const img = new Image()
      const blob = new Blob([svgData], { type: 'image/svg+xml' })
      const url = URL.createObjectURL(blob)
      
      img.onload = () => {
        canvas.width = img.width
        canvas.height = img.height
        ctx.drawImage(img, 0, 0)
        
        const pngUrl = canvas.toDataURL('image/png')
        const link = document.createElement('a')
        link.download = `djlink-event-${eventId}.png`
        link.href = pngUrl
        link.click()
        URL.revokeObjectURL(url)
      }
      
      img.src = url
    }
  }

  const shareEvent = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Join my DJ Event on DJLink Pro',
          text: 'Scan the QR code to request songs and tip me with crypto!',
          url: eventUrl,
        })
      } catch (err) {
        console.log('Error sharing:', err)
      }
    } else {
      copyToClipboard()
    }
  }

  return (
    <div className="glass-heavy p-6 rounded-2xl text-center">
      <h3 className="text-xl font-bold mb-4 text-gradient">Event QR Code</h3>
      <p className="text-sm text-gray-400 mb-4">Scan to join event</p>
      
      <div className="flex justify-center mb-4 p-4 bg-white rounded-xl">
        <QRCodeSVG
          id="qr-code"
          value={eventUrl}
          size={200}
          level="H"
          includeMargin
          fgColor="#0052FF"
          bgColor="#ffffff"
        />
      </div>
      
      <div className="space-y-3">
        <div className="text-xs bg-black/50 p-2 rounded-lg break-all">
          {eventUrl}
        </div>
        
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={copyToClipboard}
            className="flex flex-col items-center gap-1 p-3 glass rounded-lg hover:bg-white/10 transition-colors"
          >
            <Copy size={16} />
            <span className="text-xs">{copied ? 'Copied!' : 'Copy'}</span>
          </button>
          
          <button
            onClick={downloadQR}
            className="flex flex-col items-center gap-1 p-3 glass rounded-lg hover:bg-white/10 transition-colors"
          >
            <Download size={16} />
            <span className="text-xs">Download</span>
          </button>
          
          <button
            onClick={shareEvent}
            className="flex flex-col items-center gap-1 p-3 glass rounded-lg hover:bg-white/10 transition-colors"
          >
            <Share2 size={16} />
            <span className="text-xs">Share</span>
          </button>
        </div>
      </div>
    </div>
  )
}
