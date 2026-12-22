import Fundo from './Fundo'

export default function TelaVidro({ children, largura = 'max-w-sm' }) {
  return (
    <Fundo>
      <div className={`relative w-full ${largura} rounded-3xl border border-white/15 bg-white/[0.07] p-8 backdrop-blur-2xl`}>
        {children}
      </div>
    </Fundo>
  )
}