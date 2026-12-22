import Logo from './Logo'

export default function Cabecalho({ titulo, subtitulo }) {
    return (
        <header className="flex flex-col items-center text-center">
            <Logo className="size-10 text-white" />
            <h1 className="mt-4 text-2xl font-semibold text-white">{titulo}</h1>
            <p className="mt-1 text-sm text-stone-300">{subtitulo}</p>
        </header>
    )
}