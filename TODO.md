# App de Controle Financeiro Pessoal

A ideia deste projeto é criar uma aplicação web para controle financeiro pessoal, onde os usuários possam cadastrar um saldo como reservas de emergência, dinheiro guardado, etc, e também possa colocar seu salário mensal, para que a aplicação possa calcular o quanto de dinheiro o usuário tem disponível para gastar, e também mostrar gráficos de gastos, etc.
A ideia é que por exemplo, se o usuário deseja gastar/comprar algo naquele mês, ele consiga ver o impacto geral disso no seu orçamento, e também consiga ver o impacto disso no longo prazo, ou seja, se ele comprar algo que custa 100 reais, e ele tem um salário de 2000 reais, ele tem 1900 reais disponíveis para gastar naquele mês, mas se ele comprar algo que custa 500 reais, ele tem apenas 1500 reais disponíveis para gastar naquele mês, e isso pode impactar no longo prazo, pois se ele gastar muito em um mês, ele pode acabar ficando sem dinheiro para gastar nos próximos meses.
A ideia é exibir para ele em background o dinheiro que ele tem guardado, e uma opção se aquele dinheiro deve ser ou não considerado para o cálculo do dinheiro disponível para gastar, e também mostrar gráficos de gastos, etc.

Vou te dar um exemplo de caso de uso:

- Um usuário tem 10 mil reais guardados em uma caixinha do Nubank ou investido em CDB ou algo do tipo. Ele ganha 5 mil reais por mês, e tem um gasto fixo de 2 mil reais por mês. Ele tem 3 mil reais disponíveis para gastar naquele mês, e ele tem 10 mil reais guardados. Ele pode escolher se quer considerar os 10 mil reais guardados para o cálculo do dinheiro disponível para gastar, ou se ele quer apenas considerar o salário mensal. Se ele escolher considerar os 10 mil reais guardados, ele tem 13 mil reais disponíveis para gastar naquele mês, mas se ele escolher não considerar os 10 mil reais guardados, ele tem apenas 3 mil reais disponíveis para gastar naquele mês. A ideia é que ele possa ir adicionando gastos no mês, e a aplicação vá mostrando o impacto disso no dinheiro disponível para gastar, e também mostrando gráficos de gastos, etc.

# Tecnologias utilizadas

- React
- TypeScript
- Tailwind CSS
- Vite
- Shadcn UI
- Recharts (para gráficos)

# Arquitetura do projeto

A aplicação deve ser feature-based, ou seja, cada funcionalidade deve ser separada em uma pasta, e cada pasta deve conter os arquivos relacionados àquela funcionalidade. Por exemplo, a funcionalidade de cadastro de saldo deve estar em uma pasta chamada "saldo", e essa pasta deve conter os arquivos relacionados àquela funcionalidade. A pasta features deve ter o nome de domínio de cada funcionalidade e ter subpastas para components, context, services, etc. A pasta pages deve conter a pagina principal em si que só utiliza os componentes, context, etc da pasta features.

src/
├── features/
│   ├── saldo/
│   │   └── components/
│   │       ├── SaldoTable.tsx
│   │       └── SaldoCard.tsx
│   ├── schemas/
│   │   └── Saldo.schema.ts
│   ├── context/
│   │   └── SaldoContext.tsx
│   ├── types/
│   │   └── Saldo.type.ts
│   └── services/
│       └── saldo.service.ts
└── pages/
    ├── Saldo.tsx
    ├── Salario.tsx
    └── Exemplo.tsx

### Persistência de dados

Atualmente, será apenas uma aplicação front-end, então a persistência de dados será feita utilizando o localStorage do navegador. A ideia é que os dados sejam salvos no localStorage sempre que o usuário fizer alguma alteração, e que os dados sejam carregados do localStorage quando a aplicação for iniciada. A ideia é criar um serviço para cada funcionalidade, e esse serviço será responsável por salvar os dados no localStorage e carregar os dados do localStorage. Por exemplo, o serviço de saldo será responsável por salvar os dados de saldo no localStorage e carregar os dados de saldo do localStorage.

---

# Design

A ideia é criar um design moderno e clean, utilizando as cores do Tailwind CSS, e utilizando os componentes do Shadcn UI. A ideia é criar uma interface bem estruturada e moderna com o padrão de aplicações atuais de controle financeiro, utilizando gráficos para mostrar o impacto dos gastos no dinheiro disponível para gastar, etc. A ideia é criar uma interface que seja fácil de usar e que seja agradável de se olhar, utilizando as melhores práticas de design de interfaces. A ideia é criar uma interface que seja responsiva, ou seja, que funcione bem em dispositivos móveis e em desktops.