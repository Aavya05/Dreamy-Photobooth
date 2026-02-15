export default function TimerOverlay({ number }: any) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm text-white text-6xl font-bold">
      {number}
    </div>
  )
}
