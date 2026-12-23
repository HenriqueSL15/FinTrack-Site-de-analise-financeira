# Fintrack - Site de Análise Financeira

Este projeto foi desenvolvido para mostrar todas suas despesas e ganhos mensais, melhorando a sua gestão sobre o próprio dinheiro (diminuindo as chances de endividamentos e simplesmente confusões em relação ao que você possui ou não possui mais).

## 📸 Demonstração e BACKEND
- **Acesse uma demonstração ao vivo:** [fintrackbr.netlify.app](https://fintrackbr.netlify.app)
- **Repositório do Backend (API):** [FinTrack-backend](https://github.com/HenriqueSL15/FinTrack-backend)

## ⚙️ Funcionalidades

- **Autenticação e Segurança:** cadastro, login e rotas protegidas com JWT e cookies `httpOnly`.
- **Dashboard e Relatórios:** visão geral de saldo, receitas, despesas e economias do mês, além de gráficos interativos de evolução mensal e distribuição de gastos por categoria.
- **Transações e Categorias:** criação de categorias personalizadas, busca, paginação e registro de transações em diferentes datas.
- **Parcelamentos e Empréstimos:** criação de planos parcelados (com divisão linear sem juros ou cálculo pela Tabela Price com taxa mensal) e exclusão flexível (apenas a parcela atual, atual e futuras, ou o parcelamento inteiro).
- **Orçamentos Mensais:** definição de limites de gastos por categoria com acompanhamento percentual em tempo real.
- **Objetivos Financeiros:** criação e atualização de metas com validação de saldo, controle de prazo e status automático (ativo, concluído ou expirado).
- **Simulador de Investimentos:** análise de fluxo de caixa com cálculo de **VPL (Valor Presente Líquido)** e **TIR (Taxa Interna de Retorno)**, validação de viabilidade frente à TMA e gráfico de entradas/saídas por período.
- **Preferências Regionais e Aparência:** alternância entre tema claro, escuro ou do sistema e conversão automática de moeda (`BRL`, `USD` e `EUR`).
- **Testes Automatizados:** cobertura de testes unitários, de integração e end-to-end.

## 🚀 Tecnologias Utilizadas

### Frontend
- **React**: Para o desenvolvimento do frontend interativo e responsivo com TypeScript.
- **Vite**: Ferramenta de build rápida e eficiente para desenvolvimento React.
- **TailwindCSS**: Framework CSS para estilização moderna e responsiva, incluindo plugins como tailwind-merge e tailwindcss-animate.
- **React Router**: Gerenciamento de rotas e navegação entre páginas.
- **Axios**: Cliente HTTP para realizar requisições à API backend.
- **React Query (@tanstack/react-query)**: Gerenciamento eficiente de estado e cache de dados da API.
- **React Hook Form**: Para gerenciamento e validação de formulários.
- **Zod**: Validação de esquemas para formulários e dados.
- **Sonner**: Biblioteca para exibição de notificações e mensagens ao usuário.
- **Chart.js e react-chartjs-2**: Para criação de gráficos e visualização de dados.
- **Lucide-react e react-icons**: Ícones para a interface.
- **Cypress**: Testes end-to-end para garantir qualidade da aplicação.
- **Jest e Testing Library**: Testes unitários e de integração.
- **ESLint**: Ferramenta para análise estática de código e garantia de qualidade.

### Backend
- **Node.js**: Ambiente de execução JavaScript no servidor.
- **Express**: Framework para criação da API REST e gerenciamento de rotas.
- **Prisma ORM**: ORM para modelagem e interação com banco de dados.
- **Bcryptjs**: Criptografia segura de senhas dos usuários.
- **JWT (JSON Web Tokens)**: Autenticação e autorização de usuários.
- **CORS**: Middleware para permitir requisições de diferentes origens.
- **Dotenv**: Gerenciamento de variáveis de ambiente.
- **Express Validator**: Validação de dados nas requisições da API.
- **Multer-storage-cloudinary e Cloudinary**: Upload e armazenamento de imagens na nuvem.
- **Cookie-parser**: Manipulação de cookies.
- **Nodemon**: Ferramenta para reinício automático do servidor durante desenvolvimento.
- **Jest e Supertest**: Testes unitários e de integração para backend.

## 🧪 Testes

Este projeto inclui testes automatizados para garantir a qualidade e estabilidade da aplicação, abrangendo testes unitários, de integração e end-to-end.

### Testes Unitários e de Integração (Jest)

Para executar os testes unitários e de integração, utilize o Jest com o seguinte comando:

```bash
npx jest
```

Para executar os testes E2E, utilize o Cypress com o seguinte comando:
```bash
npx cypress run
```

**OBS:**
- Este projeto foi desenvolvido com fins educacionais e para demonstração de habilidades em desenvolvimento web fullstack.
