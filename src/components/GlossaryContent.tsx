import { useMemo, useState } from 'react'

type Category = 'Todos' | 'Autismo' | 'TDAH' | 'Geral'

type Term = {
  term: string
  category: Exclude<Category, 'Todos'>
  definition: string
}

const terms: Term[] = [
  {
    term: 'Neurodivergência',
    category: 'Geral',
    definition:
      'Termo utilizado para descrever variações naturais no funcionamento do cérebro e na forma como diferentes pessoas percebem, aprendem, processam informações e interagem com o ambiente.',
  },
  {
    term: 'Neurodesenvolvimento',
    category: 'Geral',
    definition:
      'Processo relacionado ao desenvolvimento do sistema nervoso e das habilidades cognitivas, emocionais, sociais e comportamentais ao longo da vida.',
  },
  {
    term: 'Comorbidade',
    category: 'Geral',
    definition:
      'Presença de duas ou mais condições de saúde que podem ocorrer simultaneamente em uma mesma pessoa.',
  },
  {
    term: 'TEA',
    category: 'Autismo',
    definition:
      'Sigla para Transtorno do Espectro Autista, uma condição do neurodesenvolvimento que pode envolver diferenças na comunicação social e padrões de comportamento, interesses ou atividades.',
  },
  {
    term: 'Sensibilidade sensorial',
    category: 'Autismo',
    definition:
      'Forma como uma pessoa percebe e responde a estímulos sensoriais, como sons, luzes, texturas, cheiros ou movimentos.',
  },
  {
    term: 'Camuflagem',
    category: 'Autismo',
    definition:
      'Estratégias utilizadas por algumas pessoas para esconder, adaptar ou compensar características relacionadas ao autismo em determinadas situações sociais.',
  },
  {
    term: 'Desatenção',
    category: 'TDAH',
    definition:
      'Característica que pode envolver dificuldade para manter o foco, organizar tarefas, acompanhar instruções ou administrar atividades que exigem atenção prolongada.',
  },
  {
    term: 'Impulsividade',
    category: 'TDAH',
    definition:
      'Tendência a responder ou agir rapidamente, podendo envolver dificuldade em esperar, interromper ou controlar respostas imediatas.',
  },
  {
    term: 'Hiperatividade',
    category: 'TDAH',
    definition:
      'Característica que pode envolver inquietação, necessidade de movimento ou dificuldade para permanecer parado em determinadas situações.',
  },
  {
    term: 'Funções executivas',
    category: 'TDAH',
    definition:
      'Conjunto de habilidades cognitivas envolvidas em processos como planejamento, organização, controle inibitório, memória de trabalho e gerenciamento de tarefas.',
  },
]

const categories: Category[] = ['Todos', 'Autismo', 'TDAH', 'Geral']

function GlossaryContent() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<Category>('Todos')

  const filteredTerms = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    return terms.filter((item) => {
      const matchesCategory =
        category === 'Todos' || item.category === category

      const matchesSearch =
        normalizedSearch === '' ||
        item.term.toLowerCase().includes(normalizedSearch) ||
        item.definition.toLowerCase().includes(normalizedSearch)

      return matchesCategory && matchesSearch
    })
  }, [search, category])

  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">

        <div className="mx-auto max-w-4xl">

          <div className="relative">

            <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-xl">
              🔎
            </span>

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar um termo..."
              className="w-full rounded-2xl border border-slate-200 bg-white px-14 py-5 text-lg text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
            />

          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">

            {categories.map((item) => {
              const active = category === item

              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                    active
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white text-slate-600 hover:bg-blue-50 hover:text-blue-700'
                  }`}
                >
                  {item}
                </button>
              )
            })}

          </div>

          <div className="mt-10">

            <div className="mb-6 flex items-center justify-between">

              <p className="text-sm font-medium text-slate-500">
                {filteredTerms.length}{' '}
                {filteredTerms.length === 1 ? 'termo encontrado' : 'termos encontrados'}
              </p>

            </div>

            {filteredTerms.length > 0 ? (
              <div className="grid gap-5 md:grid-cols-2">

                {filteredTerms.map((item) => (
                  <article
                    key={item.term}
                    className="rounded-3xl border border-slate-200 bg-white p-7 transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-950/5"
                  >

                    <div className="flex items-center justify-between gap-4">

                      <h2 className="text-xl font-bold text-blue-950">
                        {item.term}
                      </h2>

                      <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                        {item.category}
                      </span>

                    </div>

                    <p className="mt-4 leading-7 text-slate-600">
                      {item.definition}
                    </p>

                  </article>
                ))}

              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">

                <div className="text-4xl">
                  🔎
                </div>

                <h2 className="mt-4 text-xl font-bold text-blue-950">
                  Nenhum termo encontrado
                </h2>

                <p className="mt-2 text-slate-600">
                  Tente buscar por outro termo ou selecione outra categoria.
                </p>

              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  )
}

export default GlossaryContent