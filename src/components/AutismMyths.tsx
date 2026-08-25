function AutismMyths() {
  const myths = [
    {
      myth: 'Autismo tem uma única forma de manifestação.',
      fact: 'O espectro autista é diverso. Características, necessidades e formas de comunicação podem variar bastante entre diferentes pessoas.',
    },
    {
      myth: 'Toda pessoa autista apresenta as mesmas características.',
      fact: 'Não existe um único perfil. Uma característica presente em uma pessoa pode não estar presente em outra.',
    },
    {
      myth: 'É possível identificar o autismo apenas observando alguns comportamentos.',
      fact: 'Uma avaliação profissional considera diferentes aspectos do desenvolvimento, da história da pessoa e do contexto em que ela vive.',
    },
    {
      myth: 'Informação sobre autismo permite fazer um diagnóstico sozinho.',
      fact: 'Conteúdos educativos podem ajudar na compreensão e na busca por orientação, mas não substituem uma avaliação profissional.',
    },
  ]

  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">

        <div className="mx-auto max-w-3xl text-center">

          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Mitos e fatos
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl">
            Informação também é uma forma de cuidado.
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Algumas ideias sobre o autismo podem simplificar demais uma
            realidade que é diversa e individual.
          </p>

        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">

          {myths.map((item) => (
            <article
              key={item.myth}
              className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
            >
              <span className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                Mito
              </span>

              <h3 className="mt-3 text-xl font-bold text-blue-950">
                {item.myth}
              </h3>

              <div className="my-6 h-px bg-slate-200" />

              <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                Fato
              </span>

              <p className="mt-3 leading-7 text-slate-600">
                {item.fact}
              </p>
            </article>
          ))}

        </div>

      </div>
    </section>
  )
}

export default AutismMyths