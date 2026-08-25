import FAQContent from '../components/FAQContent'

function FAQ() {
  return (
    <main className="min-h-screen bg-white">

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">

          <div className="mx-auto max-w-3xl text-center">

            <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Além do Óbvio · FAQ
            </span>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-blue-950 sm:text-5xl lg:text-6xl">
              Perguntas frequentes.
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Encontre respostas para dúvidas comuns sobre autismo,
              TDAH, avaliação e busca por orientação profissional.
            </p>

          </div>

        </div>
      </section>

      <FAQContent />

    </main>
  )
}

export default FAQ