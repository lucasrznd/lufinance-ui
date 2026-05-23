<div align="center">
  <img src="src/assets/logo_sidebar.svg" alt="LuFinance" height="48" />

  <h3>LuFinance</h3>
  <p>Controle financeiro pessoal — acompanhe gastos, gerencie reservas e visualize o impacto no seu orçamento.</p>

  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white&color=20232a" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/shadcn%2Fui-4-000000?style=flat-square&logo=shadcnui&logoColor=white" alt="shadcn/ui" />
    <img src="https://img.shields.io/badge/Zod-4-3E67B1?style=flat-square&logo=zod&logoColor=white" alt="Zod" />
  </p>
</div>

---

## Sobre o projeto

LuFinance é uma aplicação de controle financeiro pessoal 100% front-end. Permite cadastrar o salário mensal, gerenciar reservas (poupança, investimentos, fundo de emergência) e registrar despesas mensais — oferecendo uma visão clara do saldo disponível e do impacto de cada decisão financeira no orçamento.

**Funcionalidades:**

- Cadastro de salário mensal
- Gerenciamento de reservas com toggle para incluir ou excluir do cálculo do orçamento
- Registro de despesas por categoria e tipo (fixo / variável)
- Dashboard com saldo disponível, progresso do orçamento, distribuição de gastos por categoria e evolução dos últimos 6 meses
- Alternância de tema: Escuro / Claro / Sistema
- Todos os dados persistidos via `localStorage` — sem necessidade de back-end

## Como rodar

**Pré-requisitos:** Node.js 20+

```bash
# Instalar dependências
npm install

# Iniciar o servidor de desenvolvimento
npm run dev
```

```bash
# Verificar tipos
npx tsc --noEmit

# Lint
npm run lint

# Build de produção
npm run build
```

## Tecnologias

| Camada | Biblioteca |
|---|---|
| Framework UI | React 19 |
| Linguagem | TypeScript 6 (strict) |
| Build | Vite 8 |
| Estilização | Tailwind CSS v4 |
| Componentes | shadcn/ui + Radix UI |
| Formulários | React Hook Form + Zod |
| Gráficos | Recharts |
| Roteamento | React Router v7 |
| Notificações | Sonner |
| Ícones | Lucide React |
| Datas | date-fns v4 |

## Estrutura do projeto

```
src/
├── features/          # Módulos de funcionalidade autocontidos
│   ├── dashboard/     #   Resumo do orçamento e gráficos
│   ├── expenses/      #   CRUD de despesas
│   ├── reserves/      #   CRUD de reservas + toggle orçamento
│   └── salary/        #   Cadastro de salário
├── pages/             # Componentes de rota (sem lógica de negócio)
├── shared/
│   ├── components/layout/   # AppLayout, Sidebar, Header
│   ├── context/             # ThemeContext, SidebarContext, MonthContext
│   ├── storage/             # Serviço genérico de localStorage
│   └── utils/               # Formatação de moeda
├── components/ui/     # Primitivos shadcn/ui (não editar)
└── router/            # Configuração do React Router
```

Cada feature segue a estrutura interna `types → schemas → services → hooks → components`. Apenas os serviços acessam o `localStorage` diretamente — componentes nunca tocam no storage.

## Licença

MIT
