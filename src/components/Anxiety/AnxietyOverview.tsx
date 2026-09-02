const destaques = [
  {
    icon: "🧠",
    titulo: "Pensamentos",
    texto: "Preocupações recorrentes e dificuldade para afastá-las.",
  },
  {
    icon: "🫀",
    titulo: "Corpo",
    texto: "A tensão e a ansiedade também podem se manifestar fisicamente.",
  },
  {
    icon: "🌱",
    titulo: "Rotina",
    texto: "A preocupação pode interferir no descanso, nas relações e nas atividades do dia a dia.",
  },
];

function AnxietyOverview() {
  return (
    <section id="o-que-e-tag" className="scroll-mt-[81px] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Conteúdo */}
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              Entendendo a TAG
            </span>
            <h2 className="mt-6 text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl lg:text-5xl">
              O que é TAG?
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              O Transtorno de Ansiedade Generalizada (TAG) é uma condição
              caracterizada por uma preocupação excessiva e persistente
              diante de diferentes situações da vida.
            </p>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              A preocupação pode parecer difícil de controlar e ocupar
              bastante espaço na rotina, mesmo quando não existe uma
              ameaça imediata ou quando a situação poderia ser vista de
              outra maneira.
            </p>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Mais do que simplesmente "se preocupar muito", a TAG pode
              afetar a forma como a pessoa se sente, pensa e lida com
              atividades do cotidiano.
            </p>
          </div>

          {/* Destaques */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-blue-50 blur-2xl" />
            <div className="relative rounded-[2rem] border border-blue-100 bg-slate-50 p-8 shadow-sm sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl">
                <span aria-hidden="true">💭</span>
              </div>
              <h3 className="mt-6 text-2xl font-bold text-blue-950">
                Não é simplesmente "pensar demais"
              </h3>
              <p className="mt-4 text-base leading-7 text-slate-600">
                A ansiedade faz parte da experiência humana e pode aparecer
                diante de desafios, mudanças ou situações de incerteza.
                Na TAG, porém, a preocupação pode se tornar persistente,
                difícil de controlar e desproporcional ao contexto.
              </p>
              <div className="mt-8 space-y-4">
                {destaques.map((item) => (
                  <div key={item.titulo} className="flex gap-4 rounded-2xl bg-white p-4">
                    <span className="mt-0.5 text-lg" aria-hidden="true">
                      {item.icon}
                    </span>
                    <div>
                      <p className="font-semibold text-blue-950">{item.titulo}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-500">{item.texto}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AnxietyOverview;