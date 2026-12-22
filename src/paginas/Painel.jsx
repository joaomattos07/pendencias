import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import TelaVidro from '../componentes/TelaVidro'

const campo =
  'w-full min-w-0 rounded-xl border border-transparent bg-white/8 px-4 py-3 text-white outline-none focus:border-white [color-scheme:dark]'

const niveis = {
  calmo: 'border-white/15 bg-white/5',
  atencao: 'border-orange-300/30 bg-orange-500/15',
  urgente: 'border-orange-300/60 bg-orange-600/35',
}

function hojeTexto() {
  const d = new Date()
  const mes = String(d.getMonth() + 1).padStart(2, '0')
  const dia = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${mes}-${dia}`
}

function diasParados(desde) {
  const [ano, mes, dia] = desde.split('-').map(Number)
  const inicio = Date.UTC(ano, mes - 1, dia)
  const agora = new Date()
  const hoje = Date.UTC(agora.getFullYear(), agora.getMonth(), agora.getDate())
  return Math.round((hoje - inicio) / 86400000)
}

function nivel(dias) {
  if (dias >= 7) return 'urgente'
  if (dias >= 3) return 'atencao'
  return 'calmo'
}

function textoDias(dias) {
  if (dias <= 0) return 'Desde hoje'
  if (dias === 1) return 'Há 1 dia'
  return `Há ${dias} dias`
}

export default function Painel() {
  const [pendencias, setPendencias] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [salvando, setSalvando] = useState(false)
  const [ocupado, setOcupado] = useState(null)
  const [erro, setErro] = useState('')
  const navigate = useNavigate()

  async function carregar() {
    const { data, error } = await supabase
      .from('pendencias')
      .select('*')
      .is('resolvida_em', null)
      .order('desde', { ascending: true })

    if (error) {
      setErro('Não foi possível carregar as pendências.')
      return
    }

    setPendencias(data)
  }

  useEffect(() => {
    carregar().finally(() => setCarregando(false))
  }, [])

  async function adicionar(e) {
    e.preventDefault()

    const form = e.target
    const quem = form.quem.value.trim()
    const oQue = form.oque.value.trim()
    const desde = form.desde.value
    const prazo = form.prazo.value

    if (!quem || !oQue) {
      setErro('Preencha de quem você espera e o que espera.')
      return
    }

    setErro('')
    setSalvando(true)

    const { error } = await supabase.from('pendencias').insert({
      quem,
      o_que: oQue,
      desde: desde || undefined,
      prazo: prazo || null,
    })

    setSalvando(false)

    if (error) {
      setErro('Não foi possível salvar. Tente de novo.')
      return
    }

    form.reset()
    carregar()
  }

  async function resolver(id) {
    setErro('')
    setOcupado(id)

    const { error } = await supabase
      .from('pendencias')
      .update({ resolvida_em: new Date().toISOString() })
      .eq('id', id)

    setOcupado(null)

    if (error) {
      setErro('Não foi possível marcar como resolvida.')
      return
    }

    carregar()
  }

  async function sair() {
    await supabase.auth.signOut()
    navigate('/')
  }

  const hoje = hojeTexto()
  const urgentes = pendencias.filter((p) => nivel(diasParados(p.desde)) === 'urgente').length
  const vencidas = pendencias.filter((p) => p.prazo && p.prazo < hoje).length

  const resumo = [
    { rotulo: 'Em aberto', valor: pendencias.length, destaque: false },
    { rotulo: 'Há 7 dias ou mais', valor: urgentes, destaque: urgentes > 0 },
    { rotulo: 'Prazo vencido', valor: vencidas, destaque: vencidas > 0 },
  ]

  return (
    <TelaVidro largura="max-w-5xl">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-white">Pendências</h1>
        <button onClick={sair} className="text-sm text-stone-300 hover:text-white">
          Sair
        </button>
      </header>

      <div className="mt-8 grid gap-8 md:grid-cols-[20rem_1fr]">
        <form noValidate onSubmit={adicionar} className="grid h-fit gap-4">
          <div className="grid gap-1.5">
            <label htmlFor="quem" className="text-sm text-stone-200">De quem</label>
            <input id="quem" type="text" className={campo} />
          </div>

          <div className="grid gap-1.5">
            <label htmlFor="oque" className="text-sm text-stone-200">O que você espera</label>
            <input id="oque" type="text" className={campo} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="grid min-w-0 gap-1.5">
              <label htmlFor="desde" className="text-sm text-stone-200">Desde</label>
              <input id="desde" type="date" className={campo} />
            </div>
            <div className="grid min-w-0 gap-1.5">
              <label htmlFor="prazo" className="text-sm text-stone-200">Prazo</label>
              <input id="prazo" type="date" className={campo} />
            </div>
          </div>

          {erro && <p className="text-sm text-red-300">{erro}</p>}

          <button
            type="submit"
            disabled={salvando}
            className="rounded-xl bg-white py-3 font-medium text-stone-950 hover:bg-stone-200 active:bg-stone-300 disabled:opacity-60"
          >
            {salvando ? 'Salvando...' : 'Adicionar'}
          </button>
        </form>

        <section>
          {carregando ? null : pendencias.length === 0 ? (
            <p className="text-stone-300">
              Nada pendente. Quando alguém ficar te devendo uma resposta, anote aqui.
            </p>
          ) : (
            <>
              <div className="mb-4 grid grid-cols-3 gap-3">
                {resumo.map((item) => (
                  <div
                    key={item.rotulo}
                    className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3"
                  >
                    <p
                      className={`text-2xl font-semibold ${item.destaque ? 'text-orange-300' : 'text-white'
                        }`}
                    >
                      {item.valor}
                    </p>
                    <p className="text-sm text-stone-300">{item.rotulo}</p>
                  </div>
                ))}
              </div>

              <ul className="grid gap-3">
                {pendencias.map((p) => {
                  const dias = diasParados(p.desde)

                  return (
                    <li key={p.id} className={`rounded-2xl border p-4 ${niveis[nivel(dias)]}`}>
                      <div className="flex items-baseline justify-between gap-4">
                        <p className="font-medium text-white">{p.quem}</p>
                        <p className="text-sm text-stone-200">{textoDias(dias)}</p>
                      </div>

                      <p className="mt-1 text-stone-200">{p.o_que}</p>

                      {p.prazo && (
                        <p className="mt-2 text-sm text-stone-300">
                          Prazo: {p.prazo.split('-').reverse().join('/')}
                        </p>
                      )}

                      <button
                        onClick={() => resolver(p.id)}
                        disabled={ocupado === p.id}
                        className="mt-4 rounded-lg border border-white/25 px-3 py-1.5 text-sm text-white hover:bg-white/10 active:bg-white/20 disabled:opacity-60"
                      >
                        Resolvida
                      </button>
                    </li>
                  )
                })}
              </ul>
            </>
          )}
        </section>
      </div>
    </TelaVidro>
  )
}