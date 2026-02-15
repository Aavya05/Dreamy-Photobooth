const stickers = [
  "/stickers/bear.png",
  "/stickers/panda.png",
  "/stickers/heart.png",
  "/stickers/star.png",
  "/stickers/sparkle.png",
]

export default function StickerPanel({ addSticker }: any) {
  return (
    <div className="flex gap-3 flex-wrap">
      {stickers.map(sticker => (
        <img
          key={sticker}
          src={sticker}
          onClick={() => addSticker(sticker)}
          className="w-12 cursor-pointer hover:scale-110 transition"
        />
      ))}
    </div>
  )
}
