/* ATENA — trilhas por função, com o material real do acervo (Drive) */

export type Material = {
  label: string
  tipo: 'video' | 'documento' | 'resumo' | 'externo'
  link: string
}
export type Modulo = {
  slug: string
  titulo: string
  descricao: string
  xp: number
  materiais: Material[]
  quizSlug?: string
}
export type Trilha = { role: string; nome: string; emoji: string; modulos: Modulo[] }

const MASCOTE = 'https://varejaodasbateriasms.com.br/assets/images/landing/mascote-joinha.png'
export const MASCOTE_URL = MASCOTE

const yt = (q: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`

const CULTURA: Modulo = {
  slug: 'cultura',
  titulo: 'Boas-vindas e cultura da casa',
  descricao: 'Como a empresa pensa, o que não se negocia e qual é a nossa história.',
  xp: 10,
  materiais: [
    {
      label: 'Vídeo institucional Varejão',
      tipo: 'video',
      link: 'https://drive.google.com/file/d/1g8D-l1fo0bPLdXCBA2r3uyXrsGi4ARil/view',
    },
    {
      label: '1. NOSSA HISTORIA',
      tipo: 'documento',
      link: 'https://drive.google.com/file/d/1HEGs3b0BYPPDPJDsxvUyq1gTIKOdCKVv/view',
    },
    {
      label: '2. CÓD DE CULTURA',
      tipo: 'documento',
      link: 'https://drive.google.com/file/d/1lqrf3sixTu7O4eeNdh4fWGsJsHMWRGUm/view',
    },
    {
      label: '4. REGRAS DE OURO - PARA TODOS',
      tipo: 'documento',
      link: 'https://drive.google.com/file/d/1P48HHbgGZ4v1NWnUB7gIgIrr351HknDo/view',
    },
    {
      label: 'REGIMENTO INTERNO',
      tipo: 'documento',
      link: 'https://drive.google.com/file/d/1gMNNXerAmPrNchQTyt-t-eLKH5qHMP4C/view',
    },
    {
      label: 'MISSÃO, VISÃO E VALORES',
      tipo: 'resumo',
      link: 'https://drive.google.com/file/d/1Ujt_ewgNGdcI0f_3tBxYzzlih_1GyOsr/view',
    },
  ],
  quizSlug: 'cultura',
}

export const TRILHAS: Trilha[] = [
  {
    role: 'vendedor',
    nome: 'Vendedor',
    emoji: '🤝',
    modulos: [
      CULTURA,
      {
        slug: 'fundamentos-bateria',
        titulo: 'Fundamentos de bateria',
        descricao: 'Explicar bateria para o cliente sem errar.',
        xp: 10,
        materiais: [
          {
            label: 'Curiosidades da bateria',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1sRIcIFB1oCMtS0HYMEy3lMjroUEPN4Vf/view',
          },
          {
            label: 'Amperagem correta',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/11IpbHKyn5-yqAVZTixcTco7OCvHvPevN/view',
          },
          {
            label: 'BATERIAS SELADAS',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1kv_Gidr34dhL6gSJx5ZF4ymETUgZjULm/view',
          },
          {
            label: 'Estacionárias X Automotivas',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1sfwBTKCrB6DtLDoubpOzdH3v3oCgEGEs/view',
          },
          {
            label: 'Veja também: como funciona uma bateria',
            tipo: 'externo',
            link: yt('como funciona uma bateria automotiva'),
          },
        ],
      },
      {
        slug: 'bateria-certa',
        titulo: 'A bateria certa para cada carro',
        descricao: 'Indicar a bateria certa para cada veículo.',
        xp: 10,
        materiais: [
          {
            label: 'Qual bateria usar (tabela)',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1fb7wdhX4kQK3v2mlAHInqYyA90F_hBwL/view',
          },
          {
            label: 'Comparativo entre marcas (encomenda)',
            tipo: 'documento',
            link: 'https://docs.google.com/spreadsheets/d/1t--naF4hgLcRzTTHexyV-dpMhcu6OVfd-tZ424diG3Q/edit',
          },
          {
            label: 'Informações sobre carros e baterias',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1LSNnEHcchqXi_dqBhmd1wuo19f1xHTfF5zlKegvCbaE/edit',
          },
          {
            label: 'TABELA DE PREÇOS 1º LINHA',
            tipo: 'resumo',
            link: 'https://drive.google.com/file/d/1dxYqV6tZFPRWjwmcV5cM5QZsZO8e0uOL/view',
          },
          {
            label: 'Veja também: tabela de bateria por carro',
            tipo: 'externo',
            link: yt('tabela de bateria por carro'),
          },
        ],
      },
      {
        slug: 'tecnica-venda',
        titulo: 'Técnica de venda',
        descricao: 'Conduzir a venda e responder objeção.',
        xp: 10,
        materiais: [
          {
            label: 'VENDA NO VAREJÃO',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1sb41khN_AO-84DVVwK_flpV50IewB8nQ/view',
          },
          {
            label: 'COMO SER UM VENDEDOR ESPETACULAR',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1MFRMJVhwiye0dir7swewzDU6IsCVdxLD/view',
          },
          {
            label: 'Script de vendas',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1iz1xz7wVdXw29Q-L9Ak9oZdjxR5C_cLFsHcJ4z2aFow/edit',
          },
          {
            label: 'Vendas - Objeções',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/10rlMBC3JF_PsxxSILRBJiaYUnD8s5hPPlv_PgyWNXDY/edit',
          },
          {
            label: 'Cards de Treinamento (Vendas)',
            tipo: 'resumo',
            link: 'https://docs.google.com/document/d/1BaD1tatcyGcfr4K4eLScabwK5UOfM5qZrg1tzHEuYGc/edit',
          },
        ],
      },
      {
        slug: 'processo-venda',
        titulo: 'Processo de venda no sistema',
        descricao: 'Abrir venda no sistema sem ajuda.',
        xp: 10,
        materiais: [
          {
            label: 'Checklist de Venda (Loja/Chat/Telefone/WhatsApp)',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1PH_ZlokAuId49Ov62G1lbPfBC_DF-uc8ciEfVT0Nvfc/edit',
          },
          {
            label: 'Vendas no sistema SCA',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1c4j6OM0rkyd4CgSpqi2gu153kBlwS4wb/view',
          },
          {
            label: 'EFETUANDO VENDAS NO SISTEMA (PDF)',
            tipo: 'resumo',
            link: 'https://drive.google.com/file/d/1H6ORipEZyeE8O7jZGCL0AG2vbS2BOvke/view',
          },
          {
            label: 'Tipos de Venda',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1RbO9tCdYX53_Q5ER8ZEi4xeXpwTYBlDhtE27P5EZiUE/edit',
          },
          {
            label: 'Tabela desconto',
            tipo: 'documento',
            link: 'https://docs.google.com/spreadsheets/d/1SO8U_hobY8OH6bEHPXq1DEhmPHunb4hzP96eoVycG0M/edit',
          },
        ],
      },
      {
        slug: 'garantia-na-venda',
        titulo: 'Garantia na venda',
        descricao: 'Prometer só o que a garantia cobre.',
        xp: 10,
        materiais: [
          {
            label: 'Vendas e garantia - Explicando a garantia ao cliente',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1uGkEzr7DWvu3mEZWzG3Qxu_gbzxyddF8XlsQciYakWc/edit',
          },
          {
            label: 'Outras situações de garantia',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1Oapm2-hOvkrtUuZ0_AZRtnEaXhSSyEZG-xmpIXPI-R8/edit',
          },
          {
            label: 'Base de troca?',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1_t10wlTjep0kHRb5cCmgKxXiDLeDY4y-/view',
          },
          {
            label: 'GARANTIA E PÓS-VENDA (PDF)',
            tipo: 'resumo',
            link: 'https://drive.google.com/file/d/1pf0LsMdIHl6Y3HiC2U4hUJdFAHpJP1ux/view',
          },
        ],
      },
      {
        slug: 'pos-venda',
        titulo: 'Pós-venda e prospecção',
        descricao: 'Fazer o follow-up e trazer o cliente de volta.',
        xp: 10,
        materiais: [
          {
            label: 'TEXTO POS VENDAS',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/13TWq1uHDE1bTA_vM5Fpu2kgp9rMetQr3_o-oBGyrpE8/edit',
          },
          {
            label: 'CRM - Atendimento por ligações e presencial',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1TtwJIwEPQwiDf2nOM-t_GklDdeICoovvKQHwx1oc_8E/edit',
          },
          {
            label: 'Prospecção ligações e mensagens',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1Vmk0mTAt-mWBsZ3RSSWtb5jUrSB6pENrfaZcRvlwHSE/edit',
          },
          {
            label: 'Controle pós-venda 1 ano',
            tipo: 'resumo',
            link: 'https://drive.google.com/file/d/13KI8QixUoWcJGIDhNs2APWLz9RLveRBv/view',
          },
        ],
      },
      {
        slug: 'avaliacao-vendedor',
        titulo: 'Avaliação final — Vendedor',
        descricao: 'A prova que valida a trilha e emite o certificado.',
        xp: 20,
        materiais: [],
        quizSlug: 'vendedor',
      },
    ],
  },
  {
    role: 'tecnico',
    nome: 'Técnico / Garantia',
    emoji: '🔧',
    modulos: [
      CULTURA,
      {
        slug: 'pop-instalacao',
        titulo: 'POP de instalação',
        descricao: 'Instalar seguindo o padrão da loja.',
        xp: 10,
        materiais: [
          {
            label: '1 - POP VB (procedimento operacional padrão)',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1jgcPjchoAkZ2DXdAYoKkIBO5N5MtZapK9vrXg7-LbJ0/edit',
          },
          {
            label: 'Checklist para procedimento de instalação',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1M4HpdSMd563BT3OW4KKpF_YMpGVYpn-iUHKMgnkPkNI/edit',
          },
          {
            label: 'Instalação de baterias',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1Pkx411RSPaf5TtgMmwb7bBMNVyXAvze7/view',
          },
          {
            label: 'Veja também: instalação passo a passo',
            tipo: 'externo',
            link: yt('como trocar bateria de carro com segurança'),
          },
        ],
      },
      {
        slug: 'carga-teste',
        titulo: 'Carga e teste',
        descricao: 'Testar bateria e emitir laudo.',
        xp: 10,
        materiais: [
          {
            label: 'Como testar baterias',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/15ie7SwjauYbQ68dZ-CeoCu3ZVq7rumhq/view',
          },
          {
            label: 'Vídeo: Como testar uma bateria com o TB',
            tipo: 'video',
            link: 'https://drive.google.com/file/d/1Lfb9qvJivNtjGnwgjMdhv8UVWc6vxtma/view',
          },
          {
            label: 'Ciclo de carga',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1SRoAfnfBSK9uFEheTSP2Vt_wamAQ83FP/view',
          },
          {
            label: 'Carga e sobrecarga',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1AttgthMT-rL7CBGirZP8Ru7XUFoM1Y-q/view',
          },
          {
            label: 'O.S x Carga e teste',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1T-1yPXkAX5UBPfl79QfttQtL9BDecnX0/view',
          },
        ],
      },
      {
        slug: 'diagnostico',
        titulo: 'Diagnóstico de falhas',
        descricao: 'Diagnosticar o problema do veículo.',
        xp: 10,
        materiais: [
          {
            label: 'Negou partida',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1f3rbiDGKtBk36na_BAOEySFrl1jb12M9/view',
          },
          {
            label: 'Luz de bateria acesa',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1WP-_-ZwoFJ9_6GPmQowzwrj0JvunP9Wt/view',
          },
          {
            label: 'Bateria x acessórios',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1pgP8ZqMe6wyY84UNsm14WvF8tQmteZRk/view',
          },
          {
            label: 'Sistema gerador do veículo',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/12lMhRvP6MFTQ-25iF5cPbgVT3E7-TNLMx-S-GgWbKQM/edit',
          },
          {
            label: 'Como realizar o teste de fuga de corrente',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1JMEYzpOPsT110UdytPLJm3qtNUcomv75kKjEWRVmgjM/edit',
          },
          {
            label: 'Tabela de fuga de corrente',
            tipo: 'resumo',
            link: 'https://drive.google.com/file/d/1HTgpVm9xBH_KIcW7YgjKCfzCVD9A2Cey/view',
          },
        ],
      },
      {
        slug: 'memory-saver',
        titulo: 'Memory saver e carros específicos',
        descricao: 'Trocar bateria sem perder a configuração do carro.',
        xp: 10,
        materiais: [
          {
            label: 'Vídeo: Como ligar corretamente o memory saver (parte 1)',
            tipo: 'video',
            link: 'https://drive.google.com/file/d/1FPWCRKSsZzUSveExjC5NWmePegoJdCgX/view',
          },
          {
            label: 'Vídeo: Como conectar o memory saver no veículo',
            tipo: 'video',
            link: 'https://drive.google.com/file/d/1DG3xUsdXhHOpC1j2viQoT70UXTwH4Rjf/view',
          },
          {
            label: 'Orientações ao uso do memory saver (OBD)',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/12KAAL5xZlzTFl7S0Z_tLohgvrg9i7YFBEQ-n7jtniFg/edit',
          },
          {
            label: 'Vídeo: reservatório de água do UP para troca',
            tipo: 'video',
            link: 'https://drive.google.com/file/d/1qZOiEQVuuVMQGy1XHRcH7IU2hFnCyf0L/view',
          },
          {
            label: 'Vídeo: data e hora Fiat Toro',
            tipo: 'video',
            link: 'https://drive.google.com/file/d/174jy5bCANzHzJelfYa7NT_ruwTyPByDY/view',
          },
          {
            label: 'Veja também: memory saver em outros carros',
            tipo: 'externo',
            link: yt('memory saver troca bateria carro'),
          },
        ],
      },
      {
        slug: 'garantia-abertura',
        titulo: 'Garantia — abertura de O.S.',
        descricao: 'Abrir e movimentar uma O.S. corretamente.',
        xp: 10,
        materiais: [
          {
            label: 'Procedimentos de garantia - Abertura O.S. e movimentações',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1Np7mX9Ksqx4PQvrqzlPopGhaUaktDiTUWo9z-eN87zI/edit',
          },
          {
            label: 'Checklist - Garantia',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1G3xsAmI0njFwEisQ3HvT5xH8oEPpr2IrVsBlkaWb-pM/edit',
          },
          {
            label: 'Movimentação de garantia',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1EUPmBDLdAaSrEz3nHQtYPjNzxpK9FrFa/view',
          },
        ],
      },
      {
        slug: 'garantia-analise',
        titulo: 'Garantia — análise',
        descricao: 'Analisar e responder o cliente.',
        xp: 10,
        materiais: [
          {
            label: 'Vídeo: Como funciona a análise técnica de garantia',
            tipo: 'video',
            link: 'https://drive.google.com/file/d/1F7DS6lfRkLmpayg9Xv8VV06N3aJj0KiO/view',
          },
          {
            label: 'GARANTIA E PÓS-VENDA (documento)',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1pf0LsMdIHl6Y3HiC2U4hUJdFAHpJP1ux/view',
          },
          {
            label: 'Mapa mental: garantia e pós-venda',
            tipo: 'resumo',
            link: 'https://drive.google.com/file/d/1R6I4RlwKLMkWt9zr4OG7kRvyRWCcHFKH/view',
          },
          {
            label: 'Garantia - análise de troca para o cliente',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/15FM09WkQ9DPyOePWqeq9hjiC3hv44K94/view',
          },
          {
            label: 'Processo de garantia - Exceções',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/16CRuf4G-Y9iIAOi2e790MNGdW9jrNLVeGu43Jrli0SY/edit',
          },
          {
            label: 'Laudo bateria Maxfor (editável)',
            tipo: 'resumo',
            link: 'https://docs.google.com/document/d/1Hxqgg-vV14ZGJjc20wT-AFv0e19YkujtZHzdDFSlQJk/edit',
          },
        ],
      },
      {
        slug: 'avaliacao-tecnico',
        titulo: 'Avaliação final — Técnico',
        descricao: 'A prova que valida a trilha e emite o certificado.',
        xp: 20,
        materiais: [],
        quizSlug: 'tecnico',
      },
    ],
  },
  {
    role: 'entregador',
    nome: 'Entregador',
    emoji: '🛵',
    modulos: [
      CULTURA,
      {
        slug: 'como-entregar',
        titulo: 'Como entregar uma bateria',
        descricao: 'Entregar do jeito certo.',
        xp: 10,
        materiais: [
          {
            label: 'Como entregar uma bateria',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1CGLJ8kKTydLNOyp8dNcx3QHjz_hf038g/view',
          },
          {
            label: 'Procedimentos para entregador',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1K_triGfBuFv5fVfFgO1GVvsOfGjeKugckftA6L31t7k/edit',
          },
          {
            label: 'Recomendações TENTREGO',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1B8gZ-m525ntcp5AhXdM6dKxTkhvvfv8imSQE5r3AUDE/edit',
          },
        ],
      },
      {
        slug: 'atendimento-entrega',
        titulo: 'Atendimento na entrega',
        descricao: 'Chegar, apresentar e fechar sem reclamação.',
        xp: 10,
        materiais: [
          {
            label: 'Script de entrega',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/18qpg6z7GE_Mo-Zuyo-djoTfHjRCvqfhi6Dx6sN1N5uc/edit',
          },
          {
            label: 'Checklist do entregador',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1A1WASGDZnSThcrdPsEtUghvEORyJBXUvzv6wCaSBg1Q/edit',
          },
          {
            label: 'Horários de entrega e agendamentos',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1GikMxtZbzhaRcNzQO81lfw70TYlGXYFBYQqjcroobPg/edit',
          },
        ],
      },
      {
        slug: 'instalacao-local',
        titulo: 'Instalação no local',
        descricao: 'Instalar na casa do cliente.',
        xp: 10,
        materiais: [
          {
            label: 'Instalação de baterias',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1Pkx411RSPaf5TtgMmwb7bBMNVyXAvze7/view',
          },
          {
            label: 'Vídeo: memory saver parte 1',
            tipo: 'video',
            link: 'https://drive.google.com/file/d/1FPWCRKSsZzUSveExjC5NWmePegoJdCgX/view',
          },
          {
            label: 'Veja também: instalação em outros carros',
            tipo: 'externo',
            link: yt('troca de bateria em domicílio'),
          },
        ],
      },
      {
        slug: 'seguranca-frota',
        titulo: 'Segurança e frota',
        descricao: 'Sair com veículo e equipamento em ordem.',
        xp: 10,
        materiais: [
          {
            label: 'Manutenção de veículo',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/14BfJLbogy0YOqDsfT_V2fnv8yuOSvaW_/view',
          },
          {
            label: 'FO 011 - Inspeção de equipamento',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1w0IONieZSfrfjZbA7ixc21ga-vhlV-yd/view',
          },
        ],
      },
      {
        slug: 'avaliacao-entregador',
        titulo: 'Avaliação final — Entregador',
        descricao: 'A prova que valida a trilha e emite o certificado.',
        xp: 20,
        materiais: [],
        quizSlug: 'entregador',
      },
    ],
  },
  {
    role: 'caixa',
    nome: 'Caixa / Administrativo',
    emoji: '💳',
    modulos: [
      CULTURA,
      {
        slug: 'operacao-caixa',
        titulo: 'Operação de caixa',
        descricao: 'Abrir, operar e fechar o caixa.',
        xp: 10,
        materiais: [
          {
            label: 'Operação de caixa passo a passo',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1HMbfTuurAxBGHQUR-AHr2Y9Ped9I5poW/view',
          },
          {
            label: 'Total caixa e ADM',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1sC4fgrEV6CBQ9ZCRvF8rH2kt3dF1T0p8/view',
          },
          {
            label: 'Passo a passo do operador de caixa (PDF)',
            tipo: 'resumo',
            link: 'https://drive.google.com/file/d/1E_Sdm5QHIjE90VNL8B-992oz5l5FFKUl/view',
          },
        ],
      },
      {
        slug: 'cobranca-cadastro',
        titulo: 'Cobrança e cadastro',
        descricao: 'Cobrar e cadastrar sem erro.',
        xp: 10,
        materiais: [
          {
            label: 'Cobrança e regularização de débitos',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1Zlu7U6AA6ZmWkoXL-ZTqdbzOBUH8AD7mOQxcCZEB_CY/edit',
          },
          {
            label: 'Abertura de cadastro para faturamento (empresas)',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/16tStXetGf1epHuVNvrrMg8VyGDt85NNS1PHT0N4vJhk/edit',
          },
        ],
      },
      {
        slug: 'fiscal',
        titulo: 'Notas fiscais',
        descricao: 'Emitir e devolver nota corretamente.',
        xp: 10,
        materiais: [
          {
            label: 'Dev. NF-e fornecedor e clientes',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1XUkri7obE-bqrX4jev18BjNIAQR8j28R/view',
          },
          {
            label: 'Dev. NF-e remessa para conserto ou reparo',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/101WpJBwpu4pXtvkA_HWqR1yNvjQQtEzB/view',
          },
          {
            label: 'Inutilização no sistema de NF-e',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1gLA6xRRi4Kbqf4dobXwKmud86wcF3_04/view',
          },
        ],
      },
      {
        slug: 'caucao',
        titulo: 'Caução e haver',
        descricao: 'Controlar caução e parceria.',
        xp: 10,
        materiais: [
          {
            label: 'Baterias em haver/caução e parceria VARDECO',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/10oN0kLyiXtjNjnu0P2PxSFswP-boyu0vuDBcUFf3_zw/edit',
          },
        ],
      },
      {
        slug: 'venda-pj',
        titulo: 'Venda para empresas',
        descricao: 'Vender para empresa sem travar.',
        xp: 10,
        materiais: [
          {
            label: 'Processo de venda para clientes jurídicos sem cadastro',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1IjdcdaU8pV6X__W5a7hcd4NJXZnWuw-FECGM_vCk04w/edit',
          },
        ],
      },
      {
        slug: 'avaliacao-caixa',
        titulo: 'Avaliação final — Caixa',
        descricao: 'A prova que valida a trilha e emite o certificado.',
        xp: 20,
        materiais: [],
        quizSlug: 'caixa',
      },
    ],
  },
  {
    role: 'estoque',
    nome: 'Estoque',
    emoji: '📦',
    modulos: [
      CULTURA,
      {
        slug: 'contagem',
        titulo: 'Contagem de estoque',
        descricao: 'Contar sem depender de papel.',
        xp: 10,
        materiais: [
          {
            label: 'Contagem de estoque',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1qtEC7X4IjOnnjHLwpykOFGegeMRpocCe/view',
          },
        ],
      },
      {
        slug: 'manutencao-armazenagem',
        titulo: 'Manutenção e armazenagem',
        descricao: 'Guardar e conservar bateria.',
        xp: 10,
        materiais: [
          {
            label: 'Estoque - Manutenção',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1FoB0XfIY9_vA0BxqIHBVpSNucUpzjSLS/view',
          },
          {
            label: 'Armazenagem e empilhamento',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1dQy2xDJHqxAqm2efvn8El2c2Bjx4x2OE/view',
          },
        ],
      },
      {
        slug: 'sucata-residuos',
        titulo: 'Sucata e resíduos',
        descricao: 'Fechar a sucata com a fábrica.',
        xp: 10,
        materiais: [
          {
            label: 'Saída de sucata para fornecedor',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1qEra_uCDFDPXLfGtLlYtUMOJ76Mq2EgZmd4xYygyqu0/edit',
          },
          {
            label: 'Fluxo de gestão de resíduos',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1bi1w0C0Hft-oe_W9mMJfcVlwNaZLJU3s/view',
          },
          {
            label: 'Manifesto para transporte de resíduos',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1Gm8Z7clRCYpArZCQsw_nemkFB12Bnoln/view',
          },
        ],
      },
      {
        slug: 'inspecao',
        titulo: 'Inspeção da loja',
        descricao: 'Manter a loja dentro da norma.',
        xp: 10,
        materiais: [
          {
            label: 'FO-029 - Inspeção geral',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1K9pSXSgGwCONSDsh9AnxDE-FMhgyn8Hi/view',
          },
          {
            label: 'FO 011 - Inspeção de equipamento',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1w0IONieZSfrfjZbA7ixc21ga-vhlV-yd/view',
          },
          {
            label: 'Mapa de processos',
            tipo: 'resumo',
            link: 'https://drive.google.com/file/d/1sjGHmdU6hhqIblvhnDIo6R0FpOVqyKbG/view',
          },
        ],
      },
    ],
  },
  {
    role: 'gerencia',
    nome: 'Gestão',
    emoji: '👑',
    modulos: [
      CULTURA,
      {
        slug: 'reunioes',
        titulo: 'Reuniões que decidem',
        descricao: 'Rodar reunião que decide algo.',
        xp: 10,
        materiais: [
          {
            label: 'Como fazer reuniões profissionais',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1XavY3kuvblL2iXvbFZyY1VX846Gs2prq/view',
          },
          {
            label: 'Modelo de ata de reuniões',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1lpj_6RYjrcRLA4AjZlmt6wSgx1aNGpVN/view',
          },
          {
            label: 'Reuniões de meta',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1M3djupDb8KsP5LQFGRRQiSCeJAcNFuD0hTucawxAizA/edit',
          },
        ],
      },
      {
        slug: 'metas-premiacao',
        titulo: 'Metas e premiação',
        descricao: 'Explicar meta e pagar prêmio certo.',
        xp: 10,
        materiais: [
          {
            label: 'Valores das metas e premiações',
            tipo: 'documento',
            link: 'https://docs.google.com/spreadsheets/d/1ktABR5lad8KUKT9HPkxTBdJ_0ZVt6MKDhyXGqJR1at8/edit',
          },
          {
            label: 'Premiação Varejão das Baterias',
            tipo: 'documento',
            link: 'https://docs.google.com/spreadsheets/d/1qAyvcpElVRayFrYh8VEyTNhfWUJzeAfQgqRWNWgJxbk/edit',
          },
          {
            label: 'Bonificação por resultados - VR',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1cW4x-B5BeIWCKwQ40SvFv3SEpHlMSgOJi8Tbfwy9NDE/edit',
          },
          {
            label: 'Bonificação - VR Entregador',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/11z3Y8g8voYVI0Qr-xn0GWN78O54N1UAjiOkJRLZdYBI/edit',
          },
        ],
      },
      {
        slug: 'custo-erro',
        titulo: 'O custo do erro',
        descricao: 'Mostrar ao time quanto custa errar.',
        xp: 10,
        materiais: [
          {
            label: 'Tabela de custos por erros, perdas e danos',
            tipo: 'documento',
            link: 'https://docs.google.com/spreadsheets/d/1w45Ch-ClJP45E4A9gXrYi7E4DIf4hfukjxxOl8KDfTg/edit',
          },
        ],
      },
      {
        slug: 'cargos-termos',
        titulo: 'Cargos e termos',
        descricao: 'Contratar e cobrar pelo papel.',
        xp: 10,
        materiais: [
          {
            label: 'Funções e atribuições',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1Hg7lKJpJJSpbSs8jlEmoxXfv4YM6oh7c/view',
          },
          {
            label: 'Termo de responsabilidade',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1CAQdIuL7OAJc5cmMySpfgsh8XEqEl0CrkGwHG2SVCGU/edit',
          },
          {
            label: 'Função responsável técnico',
            tipo: 'resumo',
            link: 'https://drive.google.com/file/d/11EcKs6lxaDISB56E8rpb2EKUikUH_Rmn/view',
          },
          {
            label: 'Função entregador',
            tipo: 'resumo',
            link: 'https://drive.google.com/file/d/1CY8K_v5z1FvOIFHkNybOsHzuUufpvKAM/view',
          },
        ],
      },
      {
        slug: 'admissao',
        titulo: 'Admissão',
        descricao: 'Admitir dentro da lei.',
        xp: 10,
        materiais: [
          {
            label: 'Processo admissional - passo a passo',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/18yVeIeh5yzvj4azzjyRD4no1SAAPwdMLKY3KIsaoLMw/edit',
          },
          {
            label: 'Entrevista - perguntas',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1vbPIEtGeTsMEjnuRaqh7cHhkak2mXTdjskK8Dr4ix5s/edit',
          },
          {
            label: 'Documentos para registro',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1xCiqE0Nt6PtIAEpJQEgiE3WNOftExQJo/view',
          },
          {
            label: 'Solicitação de exame admissional',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1pfYlYlXPbm_1RW9yDOpOGtye66K-KBIC/view',
          },
        ],
      },
      {
        slug: 'nr1',
        titulo: 'NR1 e evidências',
        descricao: 'Cumprir a NR1 com evidência.',
        xp: 10,
        materiais: [
          {
            label: 'Ata da primeira reunião NR1',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1lwuViAE9mKfriutAS6YNwo5UZHWuB5oF/view',
          },
          {
            label: 'FO-008 - Lista de presença em treinamentos',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1llBOPdBUtELCkXohYQle945XKnggD0TR/view',
          },
          {
            label: 'Cronograma de treinamento',
            tipo: 'documento',
            link: 'https://docs.google.com/document/d/1RyHJGYhMXc9R1DxxmIfjVP-ihmo2IEKk_8TfEbZx36c/edit',
          },
        ],
      },
      {
        slug: 'qualidade-precos',
        titulo: 'Qualidade e formação de preços',
        descricao: 'Manter o padrão documentado.',
        xp: 10,
        materiais: [
          {
            label: 'MQ - Manual da Qualidade',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/16h1vq8IvLq9ga_zF08E13e_1LbjRzuAI/view',
          },
          {
            label: 'Formação de preços',
            tipo: 'documento',
            link: 'https://drive.google.com/file/d/1FjExwLCz_pxE9eMWNOYdj4M1UoZSZn6c/view',
          },
          {
            label: 'Spiral Dynamics (dinâmica espiral)',
            tipo: 'resumo',
            link: 'https://drive.google.com/file/d/11YFt07ecv6-c8yR1aUhetE3oMZYiou0Y/view',
          },
        ],
      },
    ],
  },
]

export const trilhaDo = (role: string) => TRILHAS.find((t) => t.role === role) || TRILHAS[0]
export const moduloDa = (role: string, slug: string) =>
  trilhaDo(role).modulos.find((m) => m.slug === slug)
export const todasTrilhas = TRILHAS
