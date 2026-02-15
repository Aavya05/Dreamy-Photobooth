"use client"

import { useState } from "react"
import CameraView from "@/components/CameraView"
import FrameSelector from "@/components/FrameSelector"
import PhotoStrip from "@/components/PhotoStrip"

export default function Home() {
  const [photos, setPhotos] = useState<string[]>([])
  const [selectedFrame, setSelectedFrame] = useState(
    "/frames/lavender-doodle.jpg"
  )

  return (
    <main className="min-h-screen relative overflow-hidden 
    bg-gradient-to-br from-[#F4ECFF] via-[#E9E0F8] to-[#D8CCF3] p-6">

      {/* Background Blobs */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-purple-300/30 rounded-full blur-3xl" />
      <div className="absolute bottom-[-120px] right-[-80px] w-[280px] h-[280px] bg-pink-300/30 rounded-full blur-3xl" />

      <div className="relative z-10">

        {/* Header */}
        <h1 className="text-5xl font-extrabold text-center 
        bg-gradient-to-r from-purple-600 to-pink-500 
        bg-clip-text text-transparent tracking-wide drop-shadow-sm mb-14">
          Dreamy PhotoBooth 💜
        </h1>

        {/* Main Layout */}
        <div className="grid lg:grid-cols-2 gap-14 max-w-6xl mx-auto">

          {/* LEFT SIDE — Camera */}
          <div className="bg-white/60 backdrop-blur-xl p-8 rounded-[40px] 
          shadow-2xl border border-white/40">

            <h2 className="text-xl font-semibold text-purple-700 mb-6 text-center">
              Take Your Photos 📸
            </h2>

            <CameraView setPhotos={setPhotos} />
          </div>

          {/* RIGHT SIDE — Frame Selector */}
          <div className="bg-white/60 backdrop-blur-xl p-8 rounded-[40px] 
          shadow-2xl border border-white/40">

            <h2 className="text-xl font-semibold text-purple-700 mb-6 text-center">
             
            </h2>

            <FrameSelector
              selected={selectedFrame}
              setSelected={setSelectedFrame}
            />
          </div>
        </div>

        {/* Photo Output */}
        {photos.length > 0 && (
          <div className="mt-20 flex justify-center">
            <PhotoStrip
              photos={photos}
              selectedFrame={selectedFrame}
            />
          </div>
        )}

      </div>
    </main>
  )
}



