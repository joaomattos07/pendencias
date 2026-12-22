export default function Fundo({ children }) {
    return (
        <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[#050507] p-6">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 right-[18%] h-[130vh] w-40 origin-top rotate-[26deg] bg-linear-to-b from-white/40 to-transparent blur-2xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 right-[10%] h-[130vh] w-72 origin-top rotate-[26deg] bg-linear-to-b from-white/15 to-transparent blur-3xl"
            />
            {children}
        </main>
    )
}