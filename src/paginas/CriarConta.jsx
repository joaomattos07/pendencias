import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import TelaVidro from '../componentes/TelaVidro'

export default function CriarConta() {
  const [visivel, setVisivel] = useState(false)
  const [erros, setErros] = useState({})
  const [carregando, setCarregando] = useState(false)
  const [enviado, setEnviado] = useState(false)
  const navigate = useNavigate()

  async function criar(e) {
    e.preventDefault()

    const email = e.target.email.value
    const senha = e.target.senha.value
    const confirmar = e.target.confirmar.value
    const novosErros = {}

    if (!email.includes('@')) {
      novosErros.email = 'Digite um e-mail válido.'
    }

    if (senha.length < 6) {
      novosErros.senha = 'A senha precisa ter pelo menos 6 caracteres.'
    }

    if (confirmar !== senha) {
      novosErros.confirmar = 'As senhas não são iguais.'
    }

    setErros(novosErros)

    if (Object.keys(novosErros).length > 0) return

    setCarregando(true)

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password: senha,
      })

      if (error) {
        setErros({
          geral:
            error.code === 'user_already_exists'
              ? 'Este e-mail já tem uma conta.'
              : 'Não foi possível criar a conta. Tente de novo.',
        })
        return
      }

      if (data.session) {
        navigate('/painel')
        return
      }

      setEnviado(true)
    } finally {
      setCarregando(false)
    }
  }

  if (enviado) {
    return (
      <TelaVidro>
        <h1 className="text-2xl font-semibold text-white">Confira seu e-mail</h1>
        <p className="mt-4 text-stone-200">
          Enviamos um link de confirmação. Clique nele e depois entre com a sua conta.
        </p>
        <Link to="/" className="mt-6 block text-center font-medium text-white hover:underline">
          Ir para o login
        </Link>
      </TelaVidro>
    )
  }

  return (
    <TelaVidro>
      <h1 className="text-2xl font-semibold text-white">Criar conta</h1>

      <form noValidate onSubmit={criar} className="mt-6 grid gap-4">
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
            autoComplete="new-password"
            className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none focus:border-white"
          />
          {erros.senha && <p className="text-sm text-red-300">{erros.senha}</p>}
        </div>

        <div className="grid gap-1.5">
          <label htmlFor="confirmar" className="text-sm text-stone-200">Confirmar senha</label>
          <input
            id="confirmar"
            type={visivel ? 'text' : 'password'}
            autoComplete="new-password"
            className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none focus:border-white"
          />
          {erros.confirmar && <p className="text-sm text-red-300">{erros.confirmar}</p>}
          <button
            type="button"
            onClick={() => setVisivel(!visivel)}
            className="justify-self-start text-sm text-stone-300 hover:text-white"
          >
            {visivel ? 'Ocultar senhas' : 'Mostrar senhas'}
          </button>
        </div>

        {erros.geral && <p className="text-sm text-red-300">{erros.geral}</p>}

        <button
          type="submit"
          disabled={carregando}
          className="rounded-xl bg-white py-3 font-medium text-stone-950 hover:bg-stone-200 active:bg-stone-300 disabled:opacity-60"
        >
          {carregando ? 'Criando...' : 'Criar conta'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-stone-300">
        Já tem conta? <Link to="/" className="font-medium text-white hover:underline">Entrar</Link>
      </p>
    </TelaVidro>
  )
}