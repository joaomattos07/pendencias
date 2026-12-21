import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import TelaVidro from '../componentes/TelaVidro'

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
      <h1 className="text-2xl font-semibold text-white">Entrar</h1>

      <form noValidate onSubmit={entrar} className="mt-6 grid gap-4">
        <div className="grid gap-1.5">
          <label htmlFor="email" className="text-sm text-stone-200">E-mail</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none focus:border-white"
          />
          {erros.email && <p className="text-sm text-red-300">{erros.email}</p>}
        </div>

        <div className="grid gap-1.5">
          <label htmlFor="senha" className="text-sm text-stone-200">Senha</label>
          <input
            id="senha"
            type={visivel ? 'text' : 'password'}
            autoComplete="current-password"
            className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none focus:border-white"
          />
          {erros.senha && <p className="text-sm text-red-300">{erros.senha}</p>}
          <div className="flex justify-between text-sm text-stone-300">
            <button type="button" onClick={() => setVisivel(!visivel)} className="hover:text-white">
              {visivel ? 'Ocultar senha' : 'Mostrar senha'}
            </button>
            <a href="#" className="hover:text-white">Esqueci minha senha</a>
          </div>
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