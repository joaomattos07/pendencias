import { Link } from 'react-router-dom'
import Fundo from '../componentes/Fundo'
import Logo from '../componentes/Logo'

const base =
    'flex h-12 flex-1 items-center justify-center rounded-2xl text-[15px] font-medium transition active:scale-[0.98] sm:w-44 sm:flex-none'

export default function Inicio() {
    return (
        <Fundo>
            <div className="relative w-full max-w-3xl text-center">
                <Logo className="mx-auto size-10 text-white" />

                <h1 className="mt-6 text-4xl font-semibold text-white sm:text-5xl">
                    Pendências
                </h1>

                <p className="mx-auto mt-4 max-w-lg text-stone-300">
                    Respostas, pagamentos, aprovações. Anote quem te deve uma resposta.
                </p>

                <div className="mt-10 flex justify-center gap-3">
                    <Link
                        to="/criar-conta"
                        className={`${base} bg-white text-stone-950 hover:bg-stone-200 active:bg-stone-300`}
                    >
                        Começar
                    </Link>
                    <Link
                        to="/entrar"
                        className={`${base} border border-white/15 bg-white/10 text-white backdrop-blur-xl hover:bg-white/15 active:bg-white/20`}
                    >
                        Entrar
                    </Link>
                </div>
            </div>
        </Fundo>
    )
}