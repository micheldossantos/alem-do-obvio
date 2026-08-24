function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12">

        <div className="grid gap-10 md:grid-cols-2">

          <div>
            <a
              href="#inicio"
              className="text-xl font-bold text-blue-950"
            >
              Além do Óbvio
            </a>

            <p className="mt-4 max-w-md leading-7 text-slate-600">
              Informação que acolhe, orienta e ajuda a enxergar
              além do óbvio.
            </p>
          </div>

          <div className="md:text-right">

            <h3 className="font-semibold text-blue-950">
              Navegação
            </h3>

            <nav className="mt-4 flex flex-col gap-3 md:items-end">

              <a
                href="#inicio"
                className="text-sm text-slate-600 transition hover:text-blue-600"
              >
                Início
              </a>

              <a
                href="#entenda"
                className="text-sm text-slate-600 transition hover:text-blue-600"
              >
                Entenda
              </a>

              <a
                href="#orientacao"
                className="text-sm text-slate-600 transition hover:text-blue-600"
              >
                Orientação
              </a>

              <a
                href="#recursos"
                className="text-sm text-slate-600 transition hover:text-blue-600"
              >
                Recursos
              </a>

            </nav>

          </div>

        </div>

        <div className="mt-10 border-t border-slate-200 pt-6">

          <p className="text-sm leading-6 text-slate-500">
            Este projeto possui finalidade educativa e informativa.
            Seu conteúdo não substitui avaliação, diagnóstico ou
            orientação de profissionais qualificados.
          </p>

          <p className="mt-4 text-sm text-slate-400">
            © 2026 Além do Óbvio. Todos os direitos reservados.
          </p>

        </div>

      </div>
    </footer>
  )
}

export default Footer