function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="/" className="text-xl font-bold text-blue-900">
          Além do Óbvio
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          <a
            href="#inicio"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            Início
          </a>

          <a
            href="#entenda"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            Entenda
          </a>

          <a
            href="#orientacao"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            Orientação
          </a>

          <a
            href="#recursos"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            Recursos
          </a>
        </nav>

        <a
          href="#orientacao"
          className="hidden rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 md:block"
        >
          Começar agora
        </a>
      </div>
    </header>
  )
}

export default Header