/* ATENA — retorno do Varejão ID: completa a sessão com o code recebido,
   usando o verificador PKCE guardado no clique (fluxo oficial sem popup). */
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import pb from '@/lib/pocketbase/client'

const REDIRECT_OFICIAL = 'https://atena-076b1.shrd01.internal.goskip.dev/api/oauth2-redirect'

export default function VarejaoIdCallback() {
  const navigate = useNavigate()
  const [erro, setErro] = useState('')

  useEffect(() => {
    const run = async () => {
      const params = new URLSearchParams(window.location.search)
      const code = params.get('code')
      const state = params.get('state')
      const verifier = localStorage.getItem('vb_sso_verifier') || ''
      const stateSalvo = localStorage.getItem('vb_sso_state') || ''

      if (!code) {
        setErro('Código de login ausente. Volte e entre de novo.')
        return
      }
      if (!verifier || !stateSalvo || state !== stateSalvo) {
        setErro('Sessão de login expirou. Volte e entre de novo.')
        return
      }

      try {
        localStorage.removeItem('vb_sso_verifier')
        localStorage.removeItem('vb_sso_state')
        await pb.collection('users').authWithOAuth2Code({
          provider: 'oidc',
          code,
          codeVerifier: verifier,
          redirectURL: REDIRECT_OFICIAL,
        })
        // recarrega o app: a sessão foi gravada no authStore, mas o contexto
        // de auth só revalida no boot — sem o reload a tela volta pro login
        window.location.replace('/')
      } catch {
        setErro('Não deu para completar o login. Tente de novo pelo botão Varejão ID.')
      }
    }
    run()
  }, [navigate])

  return (
    <div className="brand-gradient flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl bg-brand-offwhite p-8 text-center shadow-2xl">
        {erro ? (
          <>
            <p className="text-xl font-black text-brand-navy">{erro}</p>
            <button
              onClick={() => navigate('/login')}
              className="mt-5 w-full rounded-lg bg-brand-navy p-3 font-bold text-white"
            >
              Voltar ao login
            </button>
          </>
        ) : (
          <p className="text-lg font-bold text-brand-navy">Entrando com Varejão ID…</p>
        )}
      </div>
    </div>
  )
}
