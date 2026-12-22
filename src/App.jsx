import { Routes, Route } from 'react-router-dom'
import Inicio from './paginas/Inicio'
import Entrar from './paginas/Entrar'
import CriarConta from './paginas/CriarConta'
import Painel from './paginas/Painel'
import RotaProtegida from './componentes/RotaProtegida'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/entrar" element={<Entrar />} />
      <Route path="/criar-conta" element={<CriarConta />} />
      <Route element={<RotaProtegida />}>
        <Route path="/painel" element={<Painel />} />
      </Route>
    </Routes>
  )
}