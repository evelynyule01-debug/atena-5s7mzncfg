// ATENA — Varejão ID: depois do login único completar (e.next()), encaixa a
// função vinda do ATLAS na trilha ATENA correspondente. O e.next() vem primeiro
// porque é ele que cria/atualiza a conta; depois salvamos o papel certo.
onRecordAuthWithOAuth2Request((e) => {
  e.next()
  try {
    const raw = e.oauth2User && e.oauth2User.rawUser ? e.oauth2User.rawUser : null
    if (!raw || !raw.role) return
    const MAPA = {
      Gerencia: 'gerencia',
      Compras: 'vendedor',
      Administrativo: 'caixa',
      Loja: 'vendedor',
      Entregador: 'entregador',
    }
    const roleAtena = MAPA[raw.role]
    if (!roleAtena) return
    const rec = e.record
    if (rec && rec.get('role') !== roleAtena) {
      rec.set('role', roleAtena)
      $app.save(rec)
    }
  } catch (err) {
    // papel não veio — mantém o que a conta já tem
  }
}, 'users')
