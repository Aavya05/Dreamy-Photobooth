"use client"

import { toPng } from "html-to-image"
import { useRef, useState } from "react"
import { Rnd } from "react-rnd"

const stickerList = [
  "/stickers/bear.webp",
  "/stickers/cloud.png",
  "/stickers/doodle-arrow.webp",
  "/stickers/flower.webp",
  "/stickers/gift.webp",
  "/stickers/heart.avif",
  "/stickers/panda.webp",
  "/stickers/ribbon.png",
  "/stickers/sparkle.webp",
  "/stickers/star.webp",
]

export default function PhotoStrip({ photos, selectedFrame }: any) {
  const stripRef = useRef<HTMLDivElement>(null)
  const [stickers, setStickers] = useState<any[]>([])
  const [caption, setCaption] = useState("Lavender Booth 💜")

  const addSticker = (src: string) => {
    setStickers([
      ...stickers,
      {
        id: Date.now(),
        src,
        x: 60,
        y: 60,
        width: 80,
        height: 80,
      },
    ])
  }

  // ✅ CLEAN WORKING DOWNLOAD
  const download = async () => {
    if (!stripRef.current) return

    try {
      const dataUrl = await toPng(stripRef.current, {
        cacheBust: true,
        pixelRatio: 2,
      })

      const link = document.createElement("a")
      link.download = `lavender-booth-${Date.now()}.png`
      link.href = dataUrl
      link.click()
    } catch (err) {
      console.error("Download failed:", err)
    }
  }

  return (
    <div className="flex flex-col items-center gap-6">

      {/* Sticker Picker */}
      <div className="flex flex-wrap gap-3 justify-center">
        {stickerList.map((sticker) => (
          <img
            key={sticker}
            src={sticker}
            onClick={() => addSticker(sticker)}
            className="w-12 cursor-pointer hover:scale-110 transition"
          />
        ))}
      </div>

      {/* MAIN FRAME */}
      <div
        ref={stripRef}
        className="relative w-[380px] aspect-[3/4] rounded-3xl shadow-2xl overflow-hidden bg-white"
      >

        <img
          src={selectedFrame}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* PANDA */}
        {selectedFrame === "/frames/panda-cute.jpg" && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white p-6 rounded-3xl shadow-xl">
              <div className="grid grid-cols-2 gap-4 w-[280px] h-[280px]">
                {photos.slice(0, 4).map((photo: string, i: number) => (
                  <img key={i} src={photo} className="w-full h-full object-cover rounded-xl" />
                ))}
              </div>
              <p className="text-center text-gray-600 text-sm mt-4">
                {caption}
              </p>
            </div>
          </div>
        )}

        {/* BEAR */}
        {selectedFrame === "/frames/bear-polaroid.jpg" && photos.length > 0 && (
          <>
            <img
              src={photos[0]}
              className="absolute top-[18%] left-[10%] w-[80%] h-[65%] object-cover rounded-lg"
            />
            <p className="absolute bottom-[8%] left-1/2 -translate-x-1/2 text-yellow-700 font-semibold">
              {caption}
            </p>
          </>
        )}

        {/* FILM VINTAGE */}
        {selectedFrame === "/frames/film-vintage.png" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-10">
            {photos.slice(0, 4).map((photo: string, i: number) => (
              <img key={i} src={photo} className="w-full aspect-[4/3] object-cover" />
            ))}
          </div>
        )}

        {/* NEW YEAR */}
        {selectedFrame === "/frames/newyear-kawaii.png" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-12 pt-14">
            {photos.slice(0, 3).map((photo: string, i: number) => (
              <img key={i} src={photo} className="w-full aspect-[4/3] object-cover rounded-lg" />
            ))}
            <p className="text-center text-white font-semibold drop-shadow-lg">
              {caption}
            </p>
          </div>
        )}

        {/* SKY CLOUD */}
        {selectedFrame === "/frames/sky-cloud.jpg" && (
          <>
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(to bottom, rgba(255,255,255,0.3), rgba(200,180,255,0.4))",
              }}
            />

            <div className="absolute inset-0 flex items-center justify-center p-6">
              <div className="bg-white/90 rounded-3xl shadow-xl w-[75%] flex flex-col gap-5 p-6">
                {photos.slice(0, 4).map((photo: string, i: number) => (
                  <img key={i} src={photo} className="w-full aspect-[4/5] object-cover rounded-2xl" />
                ))}
                <p className="text-center text-purple-700 font-medium mt-2">
                  {caption}
                </p>
              </div>
            </div>
          </>
        )}

        {/* Y2K */}
        {selectedFrame === "/frames/y2k-glitter.jpg" && (
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <div className="bg-white/95 rounded-3xl shadow-xl w-[75%] flex flex-col gap-5 p-6 border border-pink-300">
              {photos.slice(0, 4).map((photo: string, i: number) => (
                <img
                  key={i}
                  src={photo}
                  className="w-full aspect-[4/5] object-cover rounded-2xl"
                  style={{ boxShadow: "0 0 20px rgba(255,105,180,0.6)" }}
                />
              ))}
              <p className="text-center text-pink-600 font-semibold mt-2">
                {caption}
              </p>
            </div>
          </div>
        )}

        {/* LAVENDER / BLUE / PINK */}
        {[
          "/frames/lavender-doodle.jpg",
          "/frames/blue-stars.webp",
          "/frames/pink-hearts.jpg",
        ].includes(selectedFrame) && (
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <div className="bg-white/95 rounded-3xl shadow-xl w-[75%] flex flex-col gap-5 p-6">
              {photos.slice(0, 4).map((photo: string, i: number) => (
                <img key={i} src={photo} className="w-full aspect-[4/5] object-cover rounded-2xl" />
              ))}
              <p className="text-center text-gray-600 text-sm font-medium mt-2">
                {caption}
              </p>
            </div>
          </div>
        )}

        {/* STICKERS */}
        {stickers.map((sticker) => (
          <Rnd
            key={sticker.id}
            default={{
              x: sticker.x,
              y: sticker.y,
              width: sticker.width,
              height: sticker.height,
            }}
            bounds="parent"
          >
            <img src={sticker.src} className="w-full h-full object-contain" />
          </Rnd>
        ))}

      </div>

      {/* Caption Input */}
      <input
        type="text"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        className="border rounded-xl px-4 py-2 w-[300px] text-center"
        placeholder="Write something cute 💜"
      />

      <button
        onClick={download}
        className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-full shadow-lg active:scale-95"
      >
        Download ✨
      </button>

    </div>
  )
}
