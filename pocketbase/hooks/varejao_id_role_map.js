// ATENA — Varejão ID: grava a função vinda do ATLAS na conta ATENA.
// Diagnóstico: registra o formato real do oauth2User para acertar a leitura.
onRecordAuthWithOAuth2Request((e) => {
  e.next()
  try {
    const o = e.oauth2User || {}
    $app
      .logger()
      .info(
        'varejao-id role_map',
        'keys',
        Object.keys(o).join(','),
        'rawUser',
        JSON.stringify(o.rawUser || o.RawUser || null).slice(0, 300),
        'accessToken',
        o.accessToken || o.AccessToken || '' ? 'presente' : 'ausente',
      )
  } catch (err) {
    $app.logger().error('varejao-id role_map diag', 'error', String(err))
  }
}, 'users')
