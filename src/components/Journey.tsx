function Journey() {
  return (
    <section
      id="orientacao"
      className="bg-slate-50"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">

        <div className="mx-auto max-w-3xl text-center">

          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Como podemos ajudar
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl lg:text-5xl">
            Informação para transformar dúvidas em caminhos.
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Conheça informações, reflita sobre suas experiências e descubra
            caminhos para buscar orientação adequada.
          </p>

        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">

          {/* Passo 01 */}
          <article className="relative rounded-2xl border border-blue-100 bg-white p-8 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-950/5">

            <span className="text-sm font-bold text-blue-600">
              01
            </span>

            <h3 className="mt-5 text-2xl font-bold text-blue-950">
              Conheça
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              Acesse conteúdos introdutórios para compreender melhor
              o autismo e o TDAH e conhecer algumas de suas características.
            </p>

          </article>

          {/* Passo 02 */}
          <article className="relative rounded-2xl border border-blue-100 bg-white p-8 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-950/5">

            <span className="text-sm font-bold text-blue-600">
              02
            </span>

            <h3 className="mt-5 text-2xl font-bold text-blue-950">
              Reflita
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              Reflita sobre suas próprias experiências e perceba como
              determinados comportamentos podem se manifestar de maneiras diferentes.
            </p>

          </article>

          {/* Passo 03 */}
          <article className="relative rounded-2xl border border-blue-100 bg-white p-8 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-950/5">

            <span className="text-sm font-bold text-blue-600">
              03
            </span>

            <h3 className="mt-5 text-2xl font-bold text-blue-950">
              Busque orientação
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              Encontre informações sobre quando e onde procurar profissionais
              qualificados para uma avaliação adequada.
            </p>

          </article>

        </div>

      </div>
    </section>
  )
}

export default Journey