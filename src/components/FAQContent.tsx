import { useState } from 'react'

type FAQItem = {
  question: string
  answer: string
}

const questions: FAQItem[] = [
  {
    question: 'O que é neurodivergência?',
    answer:
      'Neurodivergência é um termo utilizado para descrever variações naturais no funcionamento neurológico humano. O conceito pode incluir diferentes condições do neurodesenvolvimento e outras formas de funcionamento cerebral.',
  },
  {
    question: 'O autismo pode ser identificado na vida adulta?',
    answer:
      'Sim. Algumas pessoas chegam à vida adulta sem um diagnóstico e podem buscar uma avaliação posteriormente. A investigação considera a história da pessoa, suas características e o impacto delas em diferentes contextos.',
  },
  {
    question: 'O TDAH pode ser diagnosticado em adultos?',
    answer:
      'Sim. O TDAH pode ser identificado na vida adulta. A avaliação profissional considera diferentes informações e não deve se basear em apenas um sintoma ou questionário isolado.',
  },
  {
    question: 'Uma característica isolada significa que uma pessoa tem autismo ou TDAH?',
    answer:
      'Não. Uma característica isolada não é suficiente para estabelecer um diagnóstico. Muitas características podem ocorrer por diferentes motivos, por isso uma avaliação adequada considera o conjunto de informações e o contexto individual.',
  },
  {
    question: 'Quem pode realizar uma avaliação?',
    answer:
      'A avaliação deve ser realizada por profissionais qualificados para investigar as características apresentadas e considerar a história individual. Dependendo do caso, diferentes profissionais podem participar desse processo.',
  },
  {
    question: 'Um teste encontrado na internet pode diagnosticar autismo ou TDAH?',
    answer:
      'Questionários disponíveis na internet podem ter finalidade informativa ou de rastreamento, mas não substituem uma avaliação profissional. Um resultado positivo ou negativo, isoladamente, não estabelece um diagnóstico.',
  },
  {
    question: 'O diagnóstico muda de alguma forma quem eu sou?',
    answer:
      'O diagnóstico não define toda a identidade de uma pessoa. Para algumas pessoas, compreender melhor seu funcionamento pode ajudar a reconhecer necessidades, buscar estratégias e encontrar formas adequadas de apoio.',
  },
  {
    question: 'Onde posso buscar orientação?',
    answer:
      'O primeiro passo pode ser conversar com um profissional de saúde qualificado e apresentar as dificuldades observadas, sua duração e o impacto na rotina. Serviços de saúde públicos e privados podem orientar sobre os caminhos disponíveis.',
  },
]

function FAQContent() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  function toggleQuestion(index: number) {
    setOpenIndex((current) => (current === index ? null : index))
  }

  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">

        <div className="space-y-4">

          {questions.map((item, index) => {
            const isOpen = openIndex === index

            return (
              <article
                key={item.question}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white transition duration-200 hover:border-blue-200"
              >

                <button
                  type="button"
                  onClick={() => toggleQuestion(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left md:px-8"
                >

                  <span className="text-lg font-bold leading-7 text-blue-950">
                    {item.question}
                  </span>

                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xl font-medium text-blue-600 transition-transform duration-200 ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                  >
                    +
                  </span>

                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 px-6 pb-6 pt-5 md:px-8 md:pb-8">

                    <p className="leading-7 text-slate-600">
                      {item.answer}
                    </p>

                  </div>
                )}

              </article>
            )
          })}

        </div>

        <div className="mt-12 rounded-3xl border border-blue-100 bg-blue-50 p-7 text-center md:p-8">

          <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
            Importante
          </p>

          <p className="mt-3 leading-7 text-blue-950">
            As informações apresentadas têm finalidade educativa e não
            substituem avaliação, diagnóstico ou acompanhamento de
            profissionais qualificados.
          </p>

        </div>

      </div>
    </section>
  )
}

export default FAQContent