// ATENA — Varejão ID: quando alguém entra pelo login único (OIDC), encaixa a
// função vinda do ATLAS na trilha ATENA correspondente (antes do e.next()).
onRecordAuthWithOAuth2Request((e) => {
  const oauth = e.oauth2User
  if (oauth && oauth.rawUser && oauth.rawUser.role) {
    const MAPA = {
      Gerencia: 'gerencia',
      Compras: 'vendedor',
      Administrativo: 'caixa',
      Loja: 'vendedor',
      Entregador: 'entregador',
    }
    const roleAtena = MAPA[oauth.rawUser.role] || 'vendedor'
    if (e.record && e.record.get('role') !== roleAtena) {
      e.record.set('role', roleAtena)
    }
  }
  return e.next()
}, 'users')
