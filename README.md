# Projeto Filas (Hospital Queue Planning)

[Versão em português](#versao-em-portugues)

![Login screen of Projeto Filas, a hospital bed planning simulation platform, with username and password fields over an animated background](docs/screenshots/login-screen.png)

Front end prototype from 2026 for Projeto Filas, a planned simulation platform for hospital bed planning and queue and occupancy scenarios. The current repository contains the login screen experience. The simulation itself is not implemented yet.

## What exists today

- Login card with username and password fields, show and hide password control and a registration link.
- Animated background and visual identity for the platform, with the product name and purpose stated on screen.
- A component library based on shadcn/ui and Radix primitives, exported from Figma Make, ready to support the next screens.
- The login form prevents the default submit and does not authenticate yet. There is no backend, no routing to a dashboard and no simulation logic in this repository.

## Context

The project was imported in March 2026 from a Figma Make design exploration. It records the entry point design of a health operations tool: scenario simulation for hospital queues and bed occupancy. Keeping the scope honest matters here. This is the front door of the product, not the simulator.

## Stack

- React 18 with TypeScript and Vite
- Tailwind CSS 4 with shadcn/ui style components and Radix primitives
- MUI and Emotion are present in the dependency set from the Figma Make export
- Lucide icons and Motion for animation

## How to run

```bash
npm install
npm run dev
```

Then open the local address printed by Vite, usually http://localhost:5173. To create a production build:

```bash
npm run build
```

## Project structure

```text
src/
  main.tsx              Application entry point
  app/
    App.tsx             Login screen composition
    components/
      LoginCard.tsx     Login form and product identity
      AnimatedBackground.tsx
      ui/               shadcn/ui component library
  styles/               Tailwind theme and global styles
docs/screenshots/       Screenshots used in this README
```

## Known limitations

- Only the login screen exists. Registration, dashboard and simulation screens are future work.
- No authentication, backend or persistence.
- The dependency set is larger than the current screen needs because it came from the design export. Pruning it is a good next cleanup step.
- Attribution for shadcn/ui and Unsplash assets is recorded in `ATTRIBUTIONS.md`.

---

<a id="versao-em-portugues"></a>

# Projeto Filas (Planejamento de Filas Hospitalares)

Protótipo de front end de 2026 do Projeto Filas, uma plataforma planejada de simulação para planejamento de leitos hospitalares e cenários de filas e ocupação. O repositório atual contém a experiência da tela de login. A simulação em si ainda não foi implementada.

## O que existe hoje

- Cartão de login com campos de usuário e senha, controle de mostrar e ocultar senha e link de registro.
- Fundo animado e identidade visual da plataforma, com nome e propósito do produto declarados na tela.
- Biblioteca de componentes baseada em shadcn/ui e primitivas Radix, exportada do Figma Make, pronta para sustentar as próximas telas.
- O formulário de login impede o envio padrão e ainda não autentica. Não há backend, navegação para painel nem lógica de simulação neste repositório.

## Contexto

O projeto foi importado em março de 2026 de uma exploração de design no Figma Make. Ele registra o desenho da porta de entrada de uma ferramenta de operação em saúde: simulação de cenários para filas hospitalares e ocupação de leitos. Manter o escopo honesto importa aqui. Esta é a entrada do produto, não o simulador.

## Stack

- React 18 com TypeScript e Vite
- Tailwind CSS 4 com componentes no estilo shadcn/ui e primitivas Radix
- MUI e Emotion constam nas dependências vindas da exportação do Figma Make
- Ícones Lucide e Motion para animação

## Como rodar

```bash
npm install
npm run dev
```

Depois abra o endereço local impresso pelo Vite, geralmente http://localhost:5173. Para gerar a versão de produção:

```bash
npm run build
```

## Estrutura do projeto

```text
src/
  main.tsx              Ponto de entrada da aplicação
  app/
    App.tsx             Composição da tela de login
    components/
      LoginCard.tsx     Formulário de login e identidade do produto
      AnimatedBackground.tsx
      ui/               Biblioteca de componentes shadcn/ui
  styles/               Tema Tailwind e estilos globais
docs/screenshots/       Capturas de tela usadas neste README
```

## Limitações conhecidas

- Só existe a tela de login. Registro, painel e telas de simulação são trabalho futuro.
- Sem autenticação, backend ou persistência.
- O conjunto de dependências é maior do que a tela atual precisa porque veio da exportação de design. Enxugar isso é um bom próximo passo de limpeza.
- A atribuição de shadcn/ui e de imagens do Unsplash está registrada em `ATTRIBUTIONS.md`.
