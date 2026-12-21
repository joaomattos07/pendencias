export default function TelaVidro({ children, largura = 'max-w-sm' }) {
  return (
    <main className="relative min-h-screen overflow-hidden grid place-items-center p-6 bg-stone-950">
      <div className="absolute top-[12%] left-[calc(50%-18rem)] size-72 rounded-full bg-orange-700" />
      <div className="absolute bottom-[10%] right-[calc(50%-17rem)] size-64 rounded-full bg-stone-300" />

      <div className={`relative w-full ${largura} rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-2xl`}>
        {children}
      </div>
    </main>
  )
}