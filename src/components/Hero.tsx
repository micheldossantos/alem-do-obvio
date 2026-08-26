import heroImage from "../assets/hero.png"

function Hero() {
  return (
    <section
      id="inicio"
      className="overflow-hidden bg-slate-50"
    >
      <div className="mx-auto grid min-h-[calc(100vh-81px)] max-w-7xl items-center gap-8 px-6 py-16 md:grid-cols-2 md:py-24">

        {/* Conteúdo */}
        <div className="max-w-2xl">

          <span className="mb-6 inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Informação que acolhe
          </span>

          <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-blue-950 sm:text-6xl lg:text-7xl">
            Além do
            <span className="block text-blue-600">
              Óbvio.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
            Um espaço para entender o que nem sempre é visível,
            ampliar o conhecimento sobre autismo e TDAH e encontrar
            caminhos para buscar orientação.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">

            <a
              href="#entenda"
              className="rounded-xl bg-blue-600 px-6 py-3.5 text-center text-sm font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md"
            >
              Conhecer o projeto
            </a>

            <a
              href="#orientacao"
              className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-center text-sm font-semibold text-slate-700 transition duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-600 hover:shadow-sm"
            >
              Quero entender
            </a>

          </div>

        </div>

        {/* Área da ilustração */}
        <div className="relative flex min-h-[420px] items-center justify-center md:-ml-6">

          {/* Elemento visual de fundo */}
          <div className="absolute h-72 w-72 rounded-full bg-blue-100 blur-3xl" />

          {/* Ilustração principal */}
          <div className="relative flex h-[400px] w-full max-w-[520px] items-center justify-center">
            <img
              src={heroImage}
              alt="Ilustração representando diferentes formas de perceber e compreender o mundo"
              className="h-full w-full object-contain"
            />
          </div>

        </div>

      </div>
    </section>
  )
}

export default Hero