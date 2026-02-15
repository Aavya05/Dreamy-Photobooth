"use client"
const frames = [
  { src: "/frames/lavender-doodle.jpg", name: "Lavender" },
  { src: "/frames/bear-polaroid.jpg", name: "Bear Polaroid" },
  { src: "/frames/panda-cute.jpg", name: "Panda Cute" },
  { src: "/frames/pink-hearts.jpg", name: "Pink Hearts" },
  { src: "/frames/blue-stars.webp", name: "Blue Stars" },
  { src: "/frames/y2k-glitter.jpg", name: "Y2K Glitter" },
  { src: "/frames/film-vintage.png", name: "Vintage Film" },
  { src: "/frames/sky-cloud.jpg", name: "Sky Cloud" },
  { src: "/frames/newyear-kawaii.png", name: "New Year" }
]


export default function FrameSelector({ selected, setSelected }: any) {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <h2 className="text-xl font-semibold text-purple-700 mb-6 text-center">
        Choose Your Aesthetic ✨
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {frames.map((frame) => {
          const isActive = selected === frame.src

          return (
            <div
              key={frame.src}
              onClick={() => setSelected(frame.src)}
              className="relative cursor-pointer group"
            >
              {/* Glow */}
              <div
                className={`absolute inset-0 rounded-2xl transition-all duration-300
                ${isActive ? "ring-4 ring-purple-400 scale-105" : ""}`}
              />

              <img
                src={frame.src}
                className={`rounded-2xl shadow-lg border border-white/50
                transition-all duration-300
                group-hover:scale-105 group-hover:shadow-2xl
                ${isActive ? "scale-105" : ""}`}
              />

              <p className="text-sm text-center mt-2 text-purple-700 font-medium">
                {frame.name}
              </p>

              {isActive && (
                <div className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs px-2 py-1 rounded-full shadow-lg">
                  Selected 💜
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

