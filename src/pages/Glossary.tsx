import GlossaryContent from '../components/GlossaryContent'

function Glossary() {
  return (
    <main className="min-h-screen bg-white">

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">

          <div className="mx-auto max-w-3xl text-center">

            <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Além do Óbvio · Glossário
            </span>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-blue-950 sm:text-5xl lg:text-6xl">
              Encontre o significado por trás dos termos.
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Um espaço para consultar conceitos relacionados ao autismo,
              TDAH e neurodivergência de forma simples e acessível.
            </p>

          </div>

        </div>
      </section>

      <GlossaryContent />

    </main>
  )
}

export default Glossary