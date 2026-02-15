const backgrounds = [
  "/backgrounds/lavender.jpg",
  "/backgrounds/pink.jpg",
  "/backgrounds/cream.jpg"
]

export default function BackgroundSelector({ selected, setSelected }: any) {
  return (
    <div className="flex gap-3 overflow-x-auto">
      {backgrounds.map(bg => (
        <img
          key={bg}
          src={bg}
          onClick={() => setSelected(bg)}
          className={`w-20 h-28 object-cover rounded-lg cursor-pointer 
          ${selected === bg ? "ring-4 ring-purple-300" : ""}`}
        />
      ))}
    </div>
  )
}
