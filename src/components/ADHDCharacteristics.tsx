const characteristics = [
  {
    icon: '🎯',
    title: 'Atenção',
    description:
      'Pode haver dificuldade para manter a atenção em determinadas atividades, organizar tarefas ou acompanhar instruções.',
  },
  {
    icon: '⚡',
    title: 'Impulsividade',
    description:
      'Algumas pessoas podem apresentar dificuldade em esperar, controlar respostas imediatas ou pensar antes de agir.',
  },
  {
    icon: '🏃',
    title: 'Hiperatividade',
    description:
      'Pode envolver necessidade constante de movimento, inquietação ou dificuldade para permanecer parado em determinadas situações.',
  },
  {
    icon: '📋',
    title: 'Organização',
    description:
      'Planejamento, gerenciamento do tempo e organização de atividades podem representar desafios para algumas pessoas.',
  },
]

function ADHDCharacteristics() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">

        <div className="mx-auto max-w-3xl text-center">

          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Características
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl">
            O TDAH pode se apresentar de diferentes maneiras.
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            As características podem variar de pessoa para pessoa.
            Conhecer essas diferenças ajuda a construir uma compreensão
            mais ampla sobre o transtorno.
          </p>

        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {characteristics.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-7 transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-50 hover:shadow-lg hover:shadow-blue-950/5"
            >

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl">
                {item.icon}
              </div>

              <h3 className="mt-6 text-xl font-bold text-blue-950">
                {item.title}
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                {item.description}
              </p>

            </article>
          ))}

        </div>

      </div>
    </section>
  )
}

export default ADHDCharacteristics