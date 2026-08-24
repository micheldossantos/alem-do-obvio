function About() {
  return (
    <section
      id="entenda"
      className="bg-white"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">

        <div className="mx-auto max-w-3xl text-center">

          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Por que isso importa?
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl lg:text-5xl">
            Nem tudo que sentimos é visível.
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Algumas pessoas passam anos tentando compreender comportamentos,
            dificuldades e experiências que nunca conseguiram explicar.
          </p>

        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">

          <article className="rounded-2xl border border-slate-200 bg-slate-50 p-8 transition duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-950/5">

            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-sm font-bold text-blue-700">
              01
            </div>

            <h3 className="text-xl font-bold text-blue-950">
              Informação
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              Conhecimento ajuda a compreender diferentes formas de perceber
              e interagir com o mundo.
            </p>

          </article>

          <article className="rounded-2xl border border-slate-200 bg-slate-50 p-8 transition duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-950/5">

            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-sm font-bold text-blue-700">
              02
            </div>

            <h3 className="text-xl font-bold text-blue-950">
              Percepção
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              Nem todas as características de autismo e TDAH são evidentes
              para quem está ao redor.
            </p>

          </article>

          <article className="rounded-2xl border border-slate-200 bg-slate-50 p-8 transition duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-950/5">

            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-sm font-bold text-blue-700">
              03
            </div>

            <h3 className="text-xl font-bold text-blue-950">
              Orientação
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              Informação pode ser o primeiro passo para buscar apoio e
              orientação profissional.
            </p>

          </article>

        </div>

      </div>
    </section>
  )
}

export default About