import { Link } from 'react-router-dom'

function Resources() {
  return (
    <section
      id="recursos"
      className="bg-white"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">

        <div className="mx-auto max-w-3xl text-center">

          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Recursos
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl lg:text-5xl">
            Conteúdo para ir além da informação.
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Explore conteúdos desenvolvidos para ajudar você a compreender
            melhor o autismo, o TDAH e os caminhos para buscar orientação.
          </p>

        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">

          {/* Autismo */}
          <Link
            to="/recursos/autismo"
            className="group rounded-3xl border border-slate-200 bg-slate-50 p-8 transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-50 hover:shadow-lg hover:shadow-blue-950/5"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl">
              🧩
            </div>

            <h3 className="mt-6 text-2xl font-bold text-blue-950">
              Autismo
            </h3>

            <p className="mt-3 max-w-lg leading-7 text-slate-600">
              Entenda conceitos, características e diferentes formas
              de manifestação do transtorno do espectro autista.
            </p>

            <span className="mt-6 inline-flex font-semibold text-blue-600 transition group-hover:translate-x-1">
              Conhecer →
            </span>
          </Link>

          {/* TDAH */}
          <Link
            to="/recursos/tdah"
            className="group rounded-3xl border border-slate-200 bg-slate-50 p-8 transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-50 hover:shadow-lg hover:shadow-blue-950/5"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl">
              ⚡
            </div>

            <h3 className="mt-6 text-2xl font-bold text-blue-950">
              TDAH
            </h3>

            <p className="mt-3 max-w-lg leading-7 text-slate-600">
              Conheça informações sobre atenção, impulsividade,
              organização e diferentes formas de manifestação do TDAH.
            </p>

            <span className="mt-6 inline-flex font-semibold text-blue-600 transition group-hover:translate-x-1">
              Conhecer →
            </span>
          </Link>

          {/* Glossário */}
          <Link
            to="/recursos/glossario"
            className="group rounded-3xl border border-slate-200 bg-slate-50 p-8 transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-50 hover:shadow-lg hover:shadow-blue-950/5"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl">
              📖
            </div>

            <h3 className="mt-6 text-2xl font-bold text-blue-950">
              Glossário
            </h3>

            <p className="mt-3 max-w-lg leading-7 text-slate-600">
              Consulte termos e conceitos importantes para compreender
              melhor o universo da neurodivergência.
            </p>

            <span className="mt-6 inline-flex font-semibold text-blue-600 transition group-hover:translate-x-1">
              Explorar →
            </span>
          </Link>

          {/* FAQ */}
          <Link
            to="/recursos/faq"
            className="group rounded-3xl border border-slate-200 bg-slate-50 p-8 transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-50 hover:shadow-lg hover:shadow-blue-950/5"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl">
              ❓
            </div>

            <h3 className="mt-6 text-2xl font-bold text-blue-950">
              Perguntas frequentes
            </h3>

            <p className="mt-3 max-w-lg leading-7 text-slate-600">
              Encontre respostas para dúvidas comuns sobre autismo,
              TDAH, avaliação e busca por orientação profissional.
            </p>

            <span className="mt-6 inline-flex font-semibold text-blue-600 transition group-hover:translate-x-1">
              Ver perguntas →
            </span>
          </Link>

        </div>

      </div>
    </section>
  )
}

export default Resources