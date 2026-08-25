const sources = [
  {
    type: 'Fonte oficial',
    title: 'Autismo — Ministério da Saúde',
    description:
      'Informações sobre autismo, rede de apoio, cuidado e direitos no contexto do Sistema Único de Saúde.',
    url: 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/autismo',
  },
  {
    type: 'Fonte oficial',
    title: 'Perguntas Frequentes sobre TEA — Ministério da Saúde',
    description:
      'Respostas oficiais sobre o transtorno do espectro autista e orientações sobre acesso ao diagnóstico e cuidado no SUS.',
    url: 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/autismo/faq',
  },
  {
    type: 'Literatura científica',
    title: 'Diagnosis of autism in adulthood: A scoping review',
    description:
      'Revisão científica sobre o processo de avaliação e diagnóstico do autismo na vida adulta.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/32106698/',
  },
  {
    type: 'Literatura científica',
    title: 'The differential diagnosis of autism spectrum disorder in adults',
    description:
      'Revisão sobre os desafios do diagnóstico diferencial do autismo em adultos.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/40202215/',
  },
]

function AutismSources() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">

        <div className="mx-auto max-w-3xl text-center">

          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Fontes e referências
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl">
            Informação com fontes para você consultar.
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            O conteúdo desta página foi construído a partir de fontes
            institucionais e literatura científica. Consulte os materiais
            originais para conhecer os detalhes.
          </p>

        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">

          {sources.map((source) => (
            <article
              key={source.title}
              className="rounded-3xl border border-slate-200 bg-white p-7 transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-950/5"
            >
              <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                {source.type}
              </span>

              <h3 className="mt-3 text-xl font-bold text-blue-950">
                {source.title}
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                {source.description}
              </p>

              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex font-semibold text-blue-600 transition hover:text-blue-800"
              >
                Consultar fonte →
              </a>
            </article>
          ))}

        </div>

        <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-6 text-slate-500">
          As fontes são apresentadas para fins educativos e informativos.
          O conteúdo desta página não substitui avaliação ou orientação
          profissional.
        </p>

      </div>
    </section>
  )
}

export default AutismSources