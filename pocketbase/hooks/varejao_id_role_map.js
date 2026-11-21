// ATENA — Varejão ID: depois do login único completar (e.next()), grava a
// função vinda do ATLAS na conta ATENA (trilha certa).
// O papel vem no rawUser do provedor; o runtime expõe campos Go (RawUser) —
// lemos os dois formatos e, se ainda estiver vazio, buscamos direto no ATLAS
// com o access_token (fallback garantido).
onRecordAuthWithOAuth2Request((e) => {
  e.next()
  try {
    const o = e.oauth2User || {}
    const raw = o.rawUser || o.RawUser || {}
    let roleAtlas = raw.role || raw.Role || ''

    const access = o.accessToken || o.AccessToken || ''
    if (!roleAtlas && access) {
      const res = $http.send({
        url: 'https://atlas-gestao-interna-765f6.shrd03.internal.goskip.dev/backend/v1/varejao-id/userinfo',
        method: 'GET',
        headers: { Authorization: 'Bearer ' + access },
        timeout: 10,
      })
      if (res.statusCode === 200 && res.json && res.json.role) {
        roleAtlas = res.json.role
      }
    }

    if (!roleAtlas || !e.record) return

    const MAPA = {
      Gerencia: 'gerencia',
      Compras: 'vendedor',
      Administrativo: 'caixa',
      Loja: 'vendedor',
      Entregador: 'entregador',
    }
    const roleAtena = MAPA[roleAtlas]
    if (!roleAtena) return

    if (e.record.get('role') !== roleAtena) {
      e.record.set('role', roleAtena)
      $app.save(e.record)
    }
  } catch (err) {
    // papel não veio — mantém o que a conta já tem
  }
}, 'users')
