import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as Sonner } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AuthProvider } from '@/hooks/use-auth'
import Layout from '@/components/Layout'
import Login from '@/pages/Login'
import CriarConta from '@/pages/CriarConta'
import VarejaoIdCallback from '@/pages/VarejaoIdCallback'
import Inicio from '@/pages/Inicio'
import Trilha from '@/pages/Trilha'
import Modulo from '@/pages/Modulo'
import Quiz from '@/pages/Quiz'
import Jogos from '@/pages/Jogos'
import Ranking from '@/pages/Ranking'
import Medalhas from '@/pages/Medalhas'
import Biblioteca from '@/pages/Biblioteca'
import Certificados from '@/pages/Certificados'
import Painel from '@/pages/Painel'
import ComoUsar from '@/pages/ComoUsar'
import Conta from '@/pages/Conta'
import NotFound from '@/pages/NotFound'

const App = () => (
  <BrowserRouter>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/criar-conta" element={<CriarConta />} />
          <Route path="/varejao-id/callback" element={<VarejaoIdCallback />} />
          <Route element={<Layout />}>
            <Route path="/" element={<Inicio />} />
            <Route path="/trilha" element={<Trilha />} />
            <Route path="/modulo/:slug" element={<Modulo />} />
            <Route path="/quiz/:slug" element={<Quiz />} />
            <Route path="/jogos" element={<Jogos />} />
            <Route path="/ranking" element={<Ranking />} />
            <Route path="/medalhas" element={<Medalhas />} />
            <Route path="/biblioteca" element={<Biblioteca />} />
            <Route path="/certificados" element={<Certificados />} />
            <Route path="/painel" element={<Painel />} />
            <Route path="/como-usar" element={<ComoUsar />} />
            <Route path="/conta" element={<Conta />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </TooltipProvider>
  </BrowserRouter>
)

export default App
