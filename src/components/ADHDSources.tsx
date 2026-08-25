const sources = [
  {
    type: 'Ministério da Saúde',
    title:
      'Transtorno do Déficit de Atenção com Hiperatividade — TDAH',
    description:
      'Protocolo Clínico e Diretrizes Terapêuticas do Ministério da Saúde para o cuidado relacionado ao TDAH no SUS.',
    url: 'https://www.gov.br/saude/pt-br/assuntos/pcdt/t/transtorno-do-deficit-de-atencao-com-hiperatividade-tdah/view',
  },
  {
    type: 'Artigo científico · 2025',
    title:
      'Diagnosing ADHD in adults in randomized controlled studies: a scoping review',
    description:
      'Revisão que analisa diferentes métodos utilizados para diagnóstico de TDAH em adultos e destaca a importância de avaliações abrangentes.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/40226998/',
  },
  {
    type: 'Artigo científico · 2024',
    title:
      'Assessing Adult ADHD: An Updated Review of Rating Scales',
    description:
      'Revisão sobre instrumentos e escalas utilizados na avaliação do TDAH em adultos.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/38369740/',
  },
  {
    type: 'Artigo científico · 2025',
    title:
      'Attention-deficit/hyperactivity disorder in adults: evidence base, uncertainties and controversies',
    description:
      'Revisão ampla sobre evidências atuais, diagnóstico, características e questões ainda em investigação sobre o TDAH em adultos.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/40948064/',
  },
]

function ADHDSources() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">

        <div className="mx-auto max-w-3xl text-center">

          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Fontes e referências
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl">
            Informação baseada em fontes confiáveis.
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Esta página foi desenvolvida com base em documentos oficiais
            e literatura científica para ajudar a tornar o conteúdo mais
            acessível e responsável.
          </p>

        </div>

        <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">

          {sources.map((source) => (
            <article
              key={source.title}
              className="flex flex-col rounded-3xl border border-slate-200 bg-white p-7 transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-950/5"
            >

              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                {source.type}
              </span>

              <h3 className="mt-3 text-xl font-bold leading-7 text-blue-950">
                {source.title}
              </h3>

              <p className="mt-4 flex-1 leading-7 text-slate-600">
                {source.description}
              </p>

              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex font-semibold text-blue-600 transition hover:text-blue-800"
              >
                Acessar fonte →
              </a>

            </article>
          ))}

        </div>

        <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-6 text-slate-500">
          As referências apresentadas têm finalidade educativa. A presença
          de uma fonte nesta página não representa recomendação individual
          de tratamento ou diagnóstico.
        </p>

      </div>
    </section>
  )
}

export default ADHDSources