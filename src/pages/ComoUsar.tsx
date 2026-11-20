/* ATENA — Como Usar: a pessoa aprende sozinha, sem depender de explicação externa */
import { HelpCircle } from 'lucide-react'

const PASSOS = [
  {
    emoji: '🧑‍🔧',
    titulo: 'Entre com o e-mail da sua função',
    texto:
      'Cada função tem um acesso (vendedor, técnico, entregador, caixa, estoque, gerência). Primeira vez? Use a senha que a gerência passou e troque em Minha Conta.',
  },
  {
    emoji: '🗺️',
    titulo: 'Siga a sua trilha',
    texto:
      'Os módulos abrem em sequência: você conclui um e o próximo libera. Cada módulo tem o material em 3 formatos — vídeo, documento original e resumo/mapa mental — e um caderno para anotar.',
  },
  {
    emoji: '🎯',
    titulo: 'Faça a avaliação',
    texto:
      'No fim da trilha tem a prova, corrigida na hora. Acertou 70% ou mais, passa. Passou na primeira tentativa ganha mais XP.',
  },
  {
    emoji: '⚡',
    titulo: 'Ganhe XP, suba de nível, colecione medalhas',
    texto:
      'Módulo concluído vale 10 XP, quiz aprovado 10 (20 se de primeira), trilha completa 50. Níveis: Faísca → Carga → Partida → Alta Performance → Referência da Loja.',
  },
  {
    emoji: '🏆',
    titulo: 'O que os estudos valem',
    texto:
      'Seus pontos contam para o funcionário do mês e o ranking mostra todo mundo da sua função. A gerência vê tudo no painel dela.',
  },
  {
    emoji: '📚',
    titulo: 'Biblioteca e Jogos',
    texto:
      'Precisa consultar algo na correria? A Biblioteca tem todo o material da loja com busca. O Quiz Relâmpago é o jogo rápido para treinar — cada acerto vale XP.',
  },
]

export default function ComoUsar() {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="brand-gradient rounded-2xl p-6">
        <h1 className="flex items-center gap-2 text-2xl font-black text-white">
          <HelpCircle size={24} className="text-brand-orange" /> Como usar o ATENA
        </h1>
        <p className="mt-1 text-sm text-white/70">Tudo o que você precisa saber, em 6 passos.</p>
      </div>

      <ol className="space-y-3">
        {PASSOS.map((p, i) => (
          <li key={i} className="flex gap-4 rounded-xl border border-border bg-card p-5">
            <span className="text-3xl">{p.emoji}</span>
            <div>
              <p className="font-bold text-foreground">
                {i + 1}. {p.titulo}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.texto}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="rounded-xl border border-brand-orange/40 bg-brand-orange/5 p-5 text-sm text-foreground">
        <p className="font-bold">Dúvida, erro ou sugestão?</p>
        <p className="text-muted-foreground">
          Fale com a gerência direto no WhatsApp da loja. O ATENA é nosso — melhora conforme a
          equipe usa.
        </p>
      </div>
    </div>
  )
}
