const updates = [
  {
    category: 'Autismo',
    type: 'Atualização',
    title: 'Ministério da Saúde atualiza diretrizes de cuidado para pessoas com TEA',
    source: 'Ministério da Saúde',
    date: '27 fev. 2026',
    url: 'https://www.gov.br/saude/pt-br/acesso-a-informacao/participacao-social/consultas-publicas/2026/consulta-publica-revisao-e-atualizacao-do-guia-de-cuidado-integral-as-pessoas-com-tea/consulta-publica-revisao-e-atualizacao-do-guia-de-cuidado-integral-as-pessoas-com-tea',
  },
  {
    category: 'TDAH',
    type: 'Pesquisa',
    title: 'Estudo analisa diferenças entre desatenção e hiperatividade-impulsividade',
    source: 'PubMed',
    date: '16 abr. 2026',
    url: 'https://pubmed.ncbi.nlm.nih.gov/41989410/',
  },
  {
    category: 'Ciência',
    type: 'Estudo',
    title: 'Autismo, TDAH e saúde mental na vida adulta',
    source: 'PubMed',
    date: '1 abr. 2026',
    url: 'https://pubmed.ncbi.nlm.nih.gov/41922390/',
  },
]

function Updates() {
  return (
    <section id="atualizacoes" className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">Radar Além do Óbvio</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl lg:text-5xl">Informação que merece atenção.</h2>
          <p className="mt-6 text-lg leading-8 text-slate-600">Acompanhe conteúdos, pesquisas e atualizações de fontes confiáveis sobre autismo, TDAH e neurodivergência.</p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {updates.map((update) => (
            <article key={update.title} className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-950/5">
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">{update.category}</span>
                <span className="text-xs text-slate-400">{update.type}</span>
              </div>

              <h3 className="mt-6 text-xl font-bold leading-8 text-blue-950">{update.title}</h3>

              <div className="mt-auto pt-8">
                <p className="text-sm font-medium text-slate-600">{update.source}</p>
                <p className="mt-1 text-sm text-slate-400">{update.date}</p>
                <a href={update.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex font-semibold text-blue-600 transition hover:translate-x-1">Ler publicação →</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Updates