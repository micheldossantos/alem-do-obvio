const myths = [
  {
    myth: 'TDAH é apenas falta de atenção.',
    fact:
      'O TDAH pode envolver diferentes características, incluindo dificuldades relacionadas à atenção, impulsividade e hiperatividade.',
  },
  {
    myth: 'Toda pessoa com TDAH é hiperativa.',
    fact:
      'A manifestação do TDAH varia entre as pessoas. Nem todas apresentam o mesmo conjunto de características.',
  },
  {
    myth: 'TDAH desaparece simplesmente com a idade.',
    fact:
      'As características podem mudar ao longo da vida e continuar presentes na adolescência ou vida adulta.',
  },
  {
    myth: 'TDAH é falta de disciplina.',
    fact:
      'O TDAH é uma condição do neurodesenvolvimento e não deve ser reduzido a falta de esforço, disciplina ou interesse.',
  },
]

function ADHDMyths() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">

        <div className="mx-auto max-w-3xl text-center">

          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Mitos e fatos
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl">
            Nem tudo o que se fala sobre TDAH é verdade.
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Informações simplificadas podem criar estigmas e dificultar
            a compreensão do transtorno. Vamos separar alguns mitos
            de informações mais precisas.
          </p>

        </div>

        <div className="mx-auto mt-14 max-w-5xl space-y-6">

          {myths.map((item, index) => (
            <article
              key={item.myth}
              className="rounded-3xl border border-slate-200 bg-white p-7 md:p-8"
            >

              <div className="grid gap-6 md:grid-cols-[auto_1fr] md:items-start">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-100 font-bold text-blue-700">
                  {index + 1}
                </div>

                <div>

                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Mito
                    </span>

                    <h3 className="mt-2 text-xl font-bold text-blue-950">
                      {item.myth}
                    </h3>
                  </div>

                  <div className="mt-5 border-l-2 border-blue-200 pl-5">

                    <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                      Fato
                    </span>

                    <p className="mt-2 leading-7 text-slate-600">
                      {item.fact}
                    </p>

                  </div>

                </div>

              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  )
}

export default ADHDMyths