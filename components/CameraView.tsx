"use client"

import { useEffect, useRef, useState } from "react"
import TimerOverlay from "./TimerOverlay"

export default function CameraView({ setPhotos }: any) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [countdown, setCountdown] = useState<number | null>(null)

  useEffect(() => {
    async function startCamera() {
      const media = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" }
      })
      setStream(media)
      if (videoRef.current) {
        videoRef.current.srcObject = media
      }
    }
    startCamera()

    return () => {
      stream?.getTracks().forEach(track => track.stop())
    }
  }, [])

  const capturePhoto = () => {
    const canvas = document.createElement("canvas")
    const video = videoRef.current!
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const ctx = canvas.getContext("2d")!
    ctx.drawImage(video, 0, 0)
    return canvas.toDataURL("image/png")
  }

  const startSession = async () => {
    const newPhotos = []

    for (let i = 0; i < 4; i++) {
      for (let t = 3; t > 0; t--) {
        setCountdown(t)
        await new Promise(r => setTimeout(r, 1000))
      }
      setCountdown(null)
      newPhotos.push(capturePhoto())
      await new Promise(r => setTimeout(r, 800))
    }
    document.body.style.backgroundColor = "white"
setTimeout(() => {
  document.body.style.backgroundColor = ""
}, 100)


    setPhotos(newPhotos)
  }

  return (
    <div className="relative w-full md:w-[350px] rounded-xl overflow-hidden shadow-xl">
      <video ref={videoRef} autoPlay playsInline className="w-full" />

      {countdown && <TimerOverlay number={countdown} />}

      <button
        onClick={startSession}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-purple-500 text-white px-6 py-2 rounded-full"
      >
        Start 💜
      </button>
    </div>
  )
}
