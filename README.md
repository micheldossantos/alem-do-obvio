# Além do Óbvio 🧩

> Informação que acolhe. Conhecimento que amplia o olhar.

**Além do Óbvio** é um projeto web educativo criado para facilitar o acesso a informações sobre **neurodivergência na vida adulta**, com conteúdos introdutórios sobre Autismo, TDAH e Transtorno de Ansiedade Generalizada (TAG).

A proposta é apresentar informação de maneira acessível, acolhedora e visualmente organizada, ajudando o usuário a compreender diferentes experiências sem transformar o conteúdo em uma ferramenta de autodiagnóstico.

🔗 **Projeto online:** https://alem-do-obvio.vercel.app/

---

## 🎯 Objetivo

O projeto nasceu com o propósito de criar um espaço digital que ajude pessoas a:

- compreender melhor conceitos relacionados à neurodivergência;
- conhecer características associadas ao Autismo e ao TDAH;
- ampliar a compreensão sobre ansiedade e TAG;
- identificar possíveis sobreposições entre diferentes experiências;
- encontrar informações e referências para buscar orientação adequada.

O projeto busca equilibrar **informação, acessibilidade e acolhimento**, evitando abordagens simplistas sobre saúde mental e neurodivergência.

---

## 🧠 Conteúdos

A versão atual apresenta diferentes áreas de conteúdo:

### Autismo

Conteúdo introdutório sobre o Transtorno do Espectro Autista (TEA), com foco especialmente na compreensão da neurodivergência na vida adulta.

### TDAH

Informações sobre Transtorno do Déficit de Atenção e Hiperatividade, abordando características que podem aparecer na vida cotidiana.

### TAG — Transtorno de Ansiedade Generalizada

Material complementar dedicado à ansiedade, incluindo:

- o que é TAG;
- quando a preocupação pode passar a ocupar espaço demais;
- diferenças e possíveis sobreposições com outras condições;
- quando considerar a busca por orientação profissional.

### Glossário

Espaço destinado à explicação de termos relacionados ao universo da neurodivergência e saúde mental.

### FAQ

Perguntas frequentes organizadas para facilitar o acesso às principais informações do projeto.

### Radar Além do Óbvio

Área destinada à apresentação de conteúdos, pesquisas e atualizações provenientes de fontes confiáveis.

---

## ✨ Funcionalidades

- Navegação entre páginas utilizando rotas independentes;
- Interface responsiva para diferentes tamanhos de tela;
- Componentização dos elementos da aplicação;
- Seções com navegação por âncoras;
- Cards informativos;
- Links para fontes externas;
- Interações visuais e efeitos de hover;
- Layout adaptado para dispositivos móveis;
- Estrutura preparada para futuras expansões.

---

## 🛠️ Tecnologias utilizadas

### Front-end

- **React**
- **TypeScript**
- **Vite**
- **Tailwind CSS**

### Navegação

- **React Router DOM**

### Versionamento

- **Git**
- **GitHub**

### Deploy

- **Vercel**

---

## 📁 Estrutura do projeto

A aplicação utiliza uma organização baseada em páginas e componentes reutilizáveis.

```text
src/
│
├── components/
│   ├── Anxiety/
│   │   ├── AnxietyHero.tsx
│   │   ├── AnxietyOverview.tsx
│   │   ├── AnxietyThreshold.tsx
│   │   └── AnxietyOverlap.tsx
│   │
│   └── Updates.tsx
│
├── pages/
│   ├── Home.tsx
│   ├── Autism.tsx
│   ├── ADHD.tsx
│   ├── Glossary.tsx
│   ├── FAQ.tsx
│   └── Anxiety.tsx
│
├── App.tsx
└── main.tsx
```

A estrutura foi pensada para separar **páginas, componentes e responsabilidades**, facilitando a manutenção e evolução do projeto.

---

## 🧭 Rotas atuais

| Rota | Página |
|---|---|
| `/` | Home |
| `/recursos/autismo` | Autismo |
| `/recursos/tdah` | TDAH |
| `/recursos/glossario` | Glossário |
| `/recursos/faq` | FAQ |
| `/recursos/ansiedade` | TAG / Ansiedade |

---

## 🎨 Identidade visual

O projeto utiliza uma identidade visual baseada principalmente em:

- tons de azul;
- fundos claros;
- cartões com bordas arredondadas;
- tipografia com forte hierarquia visual;
- espaços amplos;
- elementos minimalistas;
- microinterações;
- linguagem visual acolhedora.

A intenção é evitar uma aparência excessivamente clínica e criar uma experiência que transmita **clareza, segurança e acolhimento**.

---

## ♿ Acessibilidade e experiência do usuário

A aplicação considera princípios básicos de acessibilidade e experiência do usuário, incluindo:

- contraste entre texto e fundo;
- hierarquia semântica de títulos;
- navegação clara;
- elementos interativos identificáveis;
- adaptação para telas menores;
- textos objetivos e escaneáveis;
- utilização de links para fontes externas quando apropriado.

A acessibilidade permanece como uma área contínua de evolução do projeto.

---

## 📱 Responsividade

O layout foi desenvolvido utilizando as ferramentas responsivas do Tailwind CSS, permitindo adaptação para:

- smartphones;
- tablets;
- notebooks;
- monitores de maior resolução.

A estrutura utiliza grids, flexbox e breakpoints responsivos para reorganizar o conteúdo conforme o tamanho da tela.

---

## 🔗 Fontes e responsabilidade sobre o conteúdo

O *Além do Óbvio* possui caráter **educativo e informativo**.

Os conteúdos não têm como objetivo realizar diagnósticos, substituir consultas ou oferecer tratamento médico ou psicológico.

Sempre que necessário, o projeto direciona o usuário para fontes externas e instituições reconhecidas.

Entre as fontes utilizadas ou previstas estão:

- Ministério da Saúde;
- PubMed;
- artigos científicos;
- instituições e organizações relacionadas à saúde e neurodivergência.

---

## 🚀 Como executar o projeto localmente

### 1. Clonar o repositório

```bash
git clone <URL_DO_REPOSITORIO>
```

### 2. Entrar na pasta

```bash
cd alem-do-obvio
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Executar o ambiente de desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível no endereço informado pelo Vite, normalmente:

```text
http://localhost:5173
```

---

## 🏗️ Build de produção

Para verificar se a aplicação está pronta para produção:

```bash
npm run build
```

O projeto atual foi estruturado para realizar o build de produção sem erros de TypeScript ou compilação.

---

## ☁️ Deploy

O projeto está publicado utilizando **Vercel**.

A versão atualmente publicada pode ser acessada em:

https://alem-do-obvio.vercel.app/

O fluxo de desenvolvimento utiliza Git/GitHub como controle de versão e Vercel para publicação da aplicação.

---

## 🔮 Próximos passos

O projeto foi desenvolvido pensando em uma evolução gradual.

Entre as próximas possibilidades estão:

- criação da ilustração principal da página de TAG;
- expansão dos conteúdos educativos;
- implementação de uma API;
- integração com banco de dados;
- documentação da API utilizando OpenAPI/Swagger;
- implementação e ampliação de testes;
- melhorias contínuas de acessibilidade;
- aprimoramentos de SEO;
- evolução da experiência mobile;
- inclusão de novas áreas relacionadas à neurodivergência.

---

## 📚 Evolução do projeto

O *Além do Óbvio* também representa um projeto prático de desenvolvimento web, reunindo conceitos de:

- desenvolvimento de interfaces;
- componentização;
- TypeScript;
- roteamento;
- design responsivo;
- arquitetura de aplicações React;
- versionamento;
- deploy;
- organização de conteúdo;
- pesquisa e curadoria de informação.

A construção do projeto busca unir **tecnologia e propósito**, transformando conhecimento técnico em uma experiência digital com utilidade social.

---

## 👨‍💻 Autor

**Michel dos Santos**

Projeto desenvolvido como parte da construção de portfólio e evolução profissional na área de tecnologia.

---

## 📄 Licença

Este projeto é destinado a fins educacionais e de portfólio.

Consulte o repositório para informações específicas sobre utilização, distribuição e direitos dos conteúdos e materiais utilizados.