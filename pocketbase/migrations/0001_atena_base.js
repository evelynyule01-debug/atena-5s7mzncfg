migrate(
  (app) => {
    // 1) papel (role) no users + trava contra auto-promoção
    const users = app.findCollectionByNameOrId('_pb_users_auth_')
    if (!users.fields.getByName('role')) {
      users.fields.add(
        new SelectField({
          name: 'role',
          values: ['vendedor', 'tecnico', 'entregador', 'caixa', 'estoque', 'gerencia'],
          maxSelect: 1,
        }),
      )
    }
    users.updateRule = 'id = @request.auth.id && @request.body.role:changed = false'
    users.listRule = "@request.auth.id != ''"
    users.viewRule = "@request.auth.id != ''"
    app.save(users)

    // 2) progresso nos módulos (dono ou gerência lê)
    app.save(
      new Collection({
        name: 'progress',
        type: 'base',
        listRule:
          "@request.auth.id != '' && (user_id = @request.auth.id || @request.auth.role = 'gerencia')",
        viewRule:
          "@request.auth.id != '' && (user_id = @request.auth.id || @request.auth.role = 'gerencia')",
        createRule: "@request.auth.id != '' && user_id = @request.auth.id",
        updateRule: "@request.auth.id != '' && user_id = @request.auth.id",
        deleteRule: "@request.auth.id != '' && user_id = @request.auth.id",
        fields: [
          {
            name: 'user_id',
            type: 'relation',
            required: true,
            collectionId: '_pb_users_auth_',
            cascadeDelete: true,
            maxSelect: 1,
          },
          { name: 'module_slug', type: 'text', required: true },
          { name: 'status', type: 'select', values: ['em_andamento', 'concluido'], maxSelect: 1 },
          { name: 'score', type: 'number' },
          { name: 'attempts', type: 'number' },
          { name: 'completed_at', type: 'date' },
          { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
          { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
        ],
        indexes: [{ name: 'idx_progress_user', fields: ['user_id', 'module_slug'], unique: true }],
      }),
    )

    // 3) eventos de XP (todos autenticados leem — alimenta o ranking)
    app.save(
      new Collection({
        name: 'xp_events',
        type: 'base',
        listRule: "@request.auth.id != ''",
        viewRule: "@request.auth.id != ''",
        createRule: "@request.auth.id != '' && user_id = @request.auth.id",
        updateRule: "@request.auth.id != '' && user_id = @request.auth.id",
        deleteRule: "@request.auth.id != '' && user_id = @request.auth.id",
        fields: [
          {
            name: 'user_id',
            type: 'relation',
            required: true,
            collectionId: '_pb_users_auth_',
            cascadeDelete: true,
            maxSelect: 1,
          },
          { name: 'pontos', type: 'number', required: true, onlyInt: true },
          {
            name: 'tipo',
            type: 'select',
            values: ['modulo', 'quiz', 'trilha', 'jogo', 'medalha'],
            maxSelect: 1,
          },
          { name: 'descricao', type: 'text' },
          { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
          { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
        ],
        indexes: [{ name: 'idx_xp_user', fields: ['user_id'] }],
      }),
    )

    // 4) medalhas
    app.save(
      new Collection({
        name: 'medals',
        type: 'base',
        listRule: "@request.auth.id != ''",
        viewRule: "@request.auth.id != ''",
        createRule: "@request.auth.id != '' && user_id = @request.auth.id",
        updateRule: "@request.auth.id != '' && user_id = @request.auth.id",
        deleteRule: "@request.auth.id != '' && user_id = @request.auth.id",
        fields: [
          {
            name: 'user_id',
            type: 'relation',
            required: true,
            collectionId: '_pb_users_auth_',
            cascadeDelete: true,
            maxSelect: 1,
          },
          {
            name: 'medalha',
            type: 'select',
            required: true,
            values: [
              'primeira_chama',
              'zero_erro',
              'de_primeira',
              'carga_completa',
              'mestre_relampago',
              'referencia_loja',
            ],
            maxSelect: 1,
          },
          { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
          { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
        ],
        indexes: [{ name: 'idx_medals_user', fields: ['user_id', 'medalha'], unique: true }],
      }),
    )

    // 5) caderno do colaborador (privado)
    app.save(
      new Collection({
        name: 'notes',
        type: 'base',
        listRule: "@request.auth.id != '' && user_id = @request.auth.id",
        viewRule: "@request.auth.id != '' && user_id = @request.auth.id",
        createRule: "@request.auth.id != '' && user_id = @request.auth.id",
        updateRule: "@request.auth.id != '' && user_id = @request.auth.id",
        deleteRule: "@request.auth.id != '' && user_id = @request.auth.id",
        fields: [
          {
            name: 'user_id',
            type: 'relation',
            required: true,
            collectionId: '_pb_users_auth_',
            cascadeDelete: true,
            maxSelect: 1,
          },
          { name: 'module_slug', type: 'text', required: true },
          { name: 'texto', type: 'text' },
          { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
          { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
        ],
        indexes: [{ name: 'idx_notes_user', fields: ['user_id', 'module_slug'], unique: true }],
      }),
    )

    // 6) placar dos jogos
    app.save(
      new Collection({
        name: 'game_scores',
        type: 'base',
        listRule: "@request.auth.id != ''",
        viewRule: "@request.auth.id != ''",
        createRule: "@request.auth.id != '' && user_id = @request.auth.id",
        updateRule: "@request.auth.id != '' && user_id = @request.auth.id",
        deleteRule: "@request.auth.id != '' && user_id = @request.auth.id",
        fields: [
          {
            name: 'user_id',
            type: 'relation',
            required: true,
            collectionId: '_pb_users_auth_',
            cascadeDelete: true,
            maxSelect: 1,
          },
          { name: 'jogo', type: 'select', values: ['relampago'], maxSelect: 1 },
          { name: 'acertos', type: 'number', onlyInt: true },
          { name: 'pontos', type: 'number', onlyInt: true },
          { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
          { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
        ],
        indexes: [{ name: 'idx_games_user', fields: ['user_id'] }],
      }),
    )

    // 7) certificados
    app.save(
      new Collection({
        name: 'certificates',
        type: 'base',
        listRule: "@request.auth.id != ''",
        viewRule: "@request.auth.id != ''",
        createRule: "@request.auth.id != '' && user_id = @request.auth.id",
        updateRule: "@request.auth.id != '' && user_id = @request.auth.id",
        deleteRule: "@request.auth.id != '' && user_id = @request.auth.id",
        fields: [
          {
            name: 'user_id',
            type: 'relation',
            required: true,
            collectionId: '_pb_users_auth_',
            cascadeDelete: true,
            maxSelect: 1,
          },
          { name: 'trilha', type: 'text', required: true },
          { name: 'emitted_at', type: 'date' },
          { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
          { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
        ],
        indexes: [{ name: 'idx_certs_user', fields: ['user_id', 'trilha'], unique: true }],
      }),
    )

    // 8) contas-semente por papel (trocar a senha no 1º acesso)
    const seeds = [
      ['gerencia@varejaodasbateriasms.com.br', 'Gerência', 'gerencia'],
      ['vendedor@varejaodasbateriasms.com.br', 'Vendedor', 'vendedor'],
      ['tecnico@varejaodasbateriasms.com.br', 'Técnico', 'tecnico'],
      ['entregador@varejaodasbateriasms.com.br', 'Entregador', 'entregador'],
      ['caixa@varejaodasbateriasms.com.br', 'Caixa', 'caixa'],
      ['estoque@varejaodasbateriasms.com.br', 'Estoque', 'estoque'],
    ]
    for (const [email, name, role] of seeds) {
      try {
        app.findAuthRecordByEmail('_pb_users_auth_', email)
      } catch (e) {
        const r = new Record(app.findCollectionByNameOrId('_pb_users_auth_'))
        r.set('email', email)
        r.set('password', 'Atena@2026')
        r.set('passwordConfirm', 'Atena@2026')
        r.set('name', name)
        r.set('role', role)
        r.set('verified', true)
        app.save(r)
      }
    }
  },
  (app) => {
    for (const name of [
      'certificates',
      'game_scores',
      'notes',
      'medals',
      'xp_events',
      'progress',
    ]) {
      try {
        app.delete(app.findCollectionByNameOrId(name))
      } catch (e) {}
    }
    try {
      const users = app.findCollectionByNameOrId('_pb_users_auth_')
      users.fields.removeByName('role')
      app.save(users)
    } catch (e) {}
  },
)
