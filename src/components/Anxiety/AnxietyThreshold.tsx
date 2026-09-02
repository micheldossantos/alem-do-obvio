function AnxietyThreshold() {
  const signs = [
    {
      number: '01',
      title: 'Difícil de controlar',
      description:
        'A preocupação aparece repetidamente e pode ser difícil interromper ou afastar, mesmo quando você percebe que está pensando demais.',
      icon: '🔄',
    },
    {
      number: '02',
      title: 'Ocupa espaço demais',
      description:
        'Pensamentos sobre problemas, possibilidades e situações futuras podem tomar uma parte significativa do dia.',
      icon: '💭',
    },
    {
      number: '03',
      title: 'Interfere na rotina',
      description:
        'A ansiedade pode afetar o sono, a concentração, os relacionamentos, o trabalho, os estudos ou outras atividades importantes.',
      icon: '🌱',
    },
  ]

  return (
    <section id="quando-procurar-ajuda" className="scroll-mt-[81px] bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Cabeçalho */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Olhando para o contexto
          </span>

          <h2 className="mt-6 text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl lg:text-5xl">
            Quando a preocupação passa do limite?
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Preocupar-se faz parte da vida. O que merece atenção é quando
            a preocupação se torna persistente, difícil de controlar e
            começa a interferir de forma significativa no cotidiano.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {signs.map((sign) => (
            <article
              key={sign.number}
              className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >
              {/* Número */}
              <span className="absolute right-6 top-5 text-sm font-bold text-blue-100">
                {sign.number}
              </span>

              {/* Ícone */}
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl">
                <span aria-hidden="true">{sign.icon}</span>
              </div>

              {/* Conteúdo */}
              <h3 className="mt-6 text-xl font-bold text-blue-950">
                {sign.title}
              </h3>

              <p className="mt-4 text-base leading-7 text-slate-600">
                {sign.description}
              </p>
            </article>
          ))}
        </div>

        {/* Observação */}
        <div className="mx-auto mt-12 max-w-4xl rounded-3xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
              <span aria-hidden="true">💡</span>
            </div>

            <div>
              <h3 className="font-semibold text-blue-950">
                Um sinal isolado não define um transtorno
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
                A presença de preocupação ou ansiedade, por si só, não
                significa que uma pessoa tenha TAG. A avaliação considera
                a intensidade, a frequência, a duração e o impacto dessas
                experiências na vida da pessoa.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default AnxietyThreshold