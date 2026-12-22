import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import TelaVidro from '../componentes/TelaVidro'
import Cabecalho from '../componentes/Cabecalho'

const campo =
  'w-full rounded-xl border border-transparent bg-white/8 px-4 py-3 text-white outline-none placeholder:text-white/45 focus:border-white/40 [color-scheme:dark]'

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
        <Cabecalho
          titulo="Confira seu e-mail"
          subtitulo="Enviamos um link de confirmação. Clique nele e depois entre com a sua conta."
        />
        <Link to="/entrar" className="mt-8 block text-center font-medium text-white hover:underline">
          Ir para o login
        </Link>
      </TelaVidro>
    )
  }

  return (
    <TelaVidro>
      <Cabecalho titulo="Criar conta" subtitulo="Crie sua conta para começar a anotar suas pendências." />

      <form noValidate onSubmit={criar} className="mt-8 grid gap-4">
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
            autoComplete="new-password"
            placeholder="Crie uma senha"
            className={campo}
          />
          {erros.senha && <p className="text-sm text-red-300">{erros.senha}</p>}
        </div>

        <div className="grid gap-1.5">
          <label htmlFor="confirmar" className="sr-only">Confirmar senha</label>
          <input
            id="confirmar"
            type={visivel ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="Confirme a senha"
            className={campo}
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
        Já tem conta? <Link to="/entrar" className="font-medium text-white hover:underline">Entrar</Link>
      </p>
    </TelaVidro>
  )
}