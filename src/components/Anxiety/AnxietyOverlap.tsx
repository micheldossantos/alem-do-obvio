function AnxietyOverlap() {
  const comparisons = [
    {
      title: 'TAG × TDAH',
      description:
        'Alguns sinais podem se sobrepor, como dificuldade de concentração, inquietação e irritabilidade. Mas suas causas e características são diferentes.',
      highlight:
        'Na ansiedade, a concentração pode ser afetada pela preocupação. No TDAH, existe um padrão persistente de desatenção e/ou hiperatividade-impulsividade.',
      icon: '🧠',
    },
    {
      title: 'TAG × Autismo',
      description:
        'Ansiedade pode estar presente no autismo e algumas experiências podem se sobrepor. Isso não significa que as duas condições sejam a mesma coisa.',
      highlight:
        'No autismo, existem características próprias relacionadas à comunicação social e a padrões restritos ou repetitivos de comportamento e interesses.',
      icon: '🧩',
    },
    {
      title: 'TAG × Estresse',
      description:
        'Estresse e ansiedade podem produzir sensações parecidas, como tensão, irritabilidade, preocupação, cansaço e dificuldade para dormir.',
      highlight:
        'Uma fase de estresse pode estar ligada a situações específicas. Um transtorno de ansiedade envolve um conjunto de características que precisa ser avaliado profissionalmente.',
      icon: '🌧️',
    },
  ]

  return (
    <section
      id="quando-parece-outra-coisa"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Ampliando o olhar
          </span>

          <h2 className="mt-6 text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl lg:text-5xl">
            Quando parece outra coisa?
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Nem tudo é o que parece. Alguns sinais podem aparecer em
            diferentes condições ou situações, e um sintoma isolado não
            conta uma história inteira.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {comparisons.map((comparison) => (
            <article
              key={comparison.title}
              className="group rounded-3xl border border-slate-200 bg-slate-50 p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-xl hover:shadow-blue-950/5"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl transition duration-300 group-hover:scale-105">
                {comparison.icon}
              </div>

              <h3 className="mt-6 text-xl font-bold text-blue-950">
                {comparison.title}
              </h3>

              <p className="mt-4 text-base leading-7 text-slate-600">
                {comparison.description}
              </p>

              <div className="mt-6 rounded-2xl border border-blue-100 bg-white p-5">
                <p className="text-sm leading-6 text-slate-600">
                  {comparison.highlight}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-4xl rounded-3xl border border-blue-100 bg-blue-50 px-6 py-10 text-center sm:px-10">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl shadow-sm">
            💡
          </div>

          <blockquote className="mt-6 text-2xl font-semibold leading-9 tracking-tight text-blue-950 sm:text-3xl">
            "Um sintoma pode ser parecido.
            <span className="block text-blue-600">
              A história por trás dele pode ser completamente diferente."
            </span>
          </blockquote>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Informação ajuda a ampliar o olhar, mas não substitui uma
            avaliação profissional. O diagnóstico depende da análise
            individual de cada pessoa e do contexto em que os sintomas
            aparecem.
          </p>
        </div>
      </div>
    </section>
  )
}

export default AnxietyOverlap