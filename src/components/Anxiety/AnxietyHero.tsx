function AnxietyHero() {
  return (
    <section
      id="inicio"
      className="overflow-hidden bg-slate-50"
    >
      <div className="mx-auto grid min-h-[calc(100vh-81px)] max-w-7xl items-center gap-8 px-6 py-16 md:grid-cols-2 md:py-24">

        {/* Conteúdo */}
        <div className="max-w-2xl">

          <span className="mb-6 inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Material complementar
          </span>

          <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-blue-950 sm:text-6xl lg:text-7xl">
            Quando a
            <span className="block text-blue-600">
              preocupação
            </span>
            não desliga.
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
            Entenda o Transtorno de Ansiedade Generalizada (TAG),
            reconheça quando a preocupação começa a ocupar espaço
            demais e descubra onde buscar orientação.
          </p>

          <p className="mt-5 max-w-xl text-sm leading-6 text-slate-500">
            Informação não substitui uma avaliação profissional.
            Ela pode ser o primeiro passo para compreender o que
            você está vivendo.
          </p>

          {/* Botões */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">

            <a
              href="#o-que-e-tag"
              className="rounded-xl bg-blue-600 px-6 py-3.5 text-center text-sm font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md"
            >
              Entender o TAG
            </a>

            <a
              href="#quando-procurar-ajuda"
              className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-center text-sm font-semibold text-slate-700 transition duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-600 hover:shadow-sm"
            >
              Quando procurar ajuda
            </a>

          </div>

        </div>

        {/* Área da ilustração */}
        <div className="relative flex min-h-[420px] items-center justify-center md:-ml-6">

          <div className="absolute h-72 w-72 rounded-full bg-blue-100 blur-3xl" />

          <div className="relative flex h-[400px] w-full max-w-[520px] items-center justify-center">

            <div className="flex h-full w-full items-center justify-center rounded-[2rem] border border-blue-100 bg-white/70 shadow-xl shadow-blue-950/5 backdrop-blur-sm">

              <div className="max-w-xs px-8 text-center">

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-2xl">
                  🧠
                </div>

                <p className="mt-5 font-semibold text-blue-950">
                  Um pensamento de cada vez.
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Em breve, uma ilustração para representar visualmente
                  a experiência da ansiedade.
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default AnxietyHero
