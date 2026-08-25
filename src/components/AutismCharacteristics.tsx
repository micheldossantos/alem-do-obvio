function AutismCharacteristics() {
  const characteristics = [
    {
      icon: '💬',
      title: 'Comunicação',
      description:
        'Podem existir diferentes formas de expressão e comunicação, incluindo diferenças na linguagem, na compreensão de contextos sociais e na comunicação não verbal.',
    },
    {
      icon: '🤝',
      title: 'Interação social',
      description:
        'Algumas pessoas podem apresentar formas diferentes de estabelecer relações, interpretar sinais sociais ou participar de situações de interação.',
    },
    {
      icon: '🔄',
      title: 'Rotinas e interesses',
      description:
        'Preferência por previsibilidade, interesses específicos ou necessidade de organização podem estar presentes em algumas pessoas.',
    },
    {
      icon: '🔊',
      title: 'Experiências sensoriais',
      description:
        'Sons, luzes, texturas, cheiros ou outros estímulos podem ser percebidos de maneiras diferentes, variando de pessoa para pessoa.',
    },
  ]

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">

        <div className="mx-auto max-w-3xl text-center">

          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Características
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl">
            Diferentes formas de perceber e interagir com o mundo.
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            O autismo pode envolver diferentes características. Elas não
            aparecem da mesma forma em todas as pessoas.
          </p>

        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">

          {characteristics.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-7 transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-50 hover:shadow-lg hover:shadow-blue-950/5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-xl">
                {item.icon}
              </div>

              <h3 className="mt-6 text-xl font-bold text-blue-950">
                {item.title}
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                {item.description}
              </p>
            </article>
          ))}

        </div>

      </div>
    </section>
  )
}

export default AutismCharacteristics