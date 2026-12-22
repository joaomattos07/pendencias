import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import TelaVidro from '../componentes/TelaVidro'
import Cabecalho from '../componentes/Cabecalho'

const campo =
  'w-full rounded-xl border border-transparent bg-white/8 px-4 py-3 text-white outline-none placeholder:text-white/45 focus:border-white/40 [color-scheme:dark]'

export default function Entrar() {
  const [visivel, setVisivel] = useState(false)
  const [erros, setErros] = useState({})
  const [carregando, setCarregando] = useState(false)
  const navigate = useNavigate()

  async function entrar(e) {
    e.preventDefault()

    const email = e.target.email.value
    const senha = e.target.senha.value
    const novosErros = {}

    if (!email.includes('@')) {
      novosErros.email = 'Digite um e-mail válido.'
    }

    if (senha === '') {
      novosErros.senha = 'Digite sua senha.'
    }

    setErros(novosErros)

    if (Object.keys(novosErros).length > 0) return

    setCarregando(true)

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password: senha,
      })

      if (error) {
        setErros({ geral: 'E-mail ou senha incorretos.' })
        return
      }

      navigate('/painel')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <TelaVidro>
      <Cabecalho titulo="Entrar" subtitulo="Digite seus dados para acessar o painel." />

      <form noValidate onSubmit={entrar} className="mt-8 grid gap-4">
        <div className="grid gap-1.5">
          <label htmlFor="email" className="sr-only">E-mail</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="Digite seu e-mail"
            className={campo}
          />
          {erros.email && <p className="text-sm text-red-300">{erros.email}</p>}
        </div>

        <div className="grid gap-1.5">
          <label htmlFor="senha" className="sr-only">Senha</label>
          <input
            id="senha"
            type={visivel ? 'text' : 'password'}
            autoComplete="current-password"
            placeholder="Digite sua senha"
            className={campo}
          />
          {erros.senha && <p className="text-sm text-red-300">{erros.senha}</p>}
          <button
            type="button"
            onClick={() => setVisivel(!visivel)}
            className="justify-self-start text-sm text-stone-300 hover:text-white"
          >
            {visivel ? 'Ocultar senha' : 'Mostrar senha'}
          </button>
        </div>

        {erros.geral && <p className="text-sm text-red-300">{erros.geral}</p>}

        <button
          type="submit"
          disabled={carregando}
          className="rounded-xl bg-white py-3 font-medium text-stone-950 hover:bg-stone-200 active:bg-stone-300 disabled:opacity-60"
        >
          {carregando ? 'Entrando...' : 'Entrar'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-stone-300">
        Não tem conta? <Link to="/criar-conta" className="font-medium text-white hover:underline">Criar conta</Link>
      </p>
    </TelaVidro>
  )
}