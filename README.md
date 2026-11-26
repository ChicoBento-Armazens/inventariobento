# Inventário Bento

Sistema web para gerenciamento e consulta de itens de inventário e patrimônio, desenvolvido com **React**, **Vite**, **React Router DOM** e **json-server**. O projeto oferece interface para navegação entre páginas, listagem e busca de produtos, visualização de detalhes, cadastro/edição de itens, tutoriais, login e perfil de usuário.

---

## Funcionalidades

- Página inicial com notícias, tutoriais e produtos carregados via API
- Listagem de produtos com pesquisa e filtros
- Página individual com detalhes de cada item do inventário
- Cadastro de novos produtos e edição de produtos existentes
- Página dedicada de tutoriais
- Sistema de login com validação de usuários e proteção da rota de perfil
- Página de perfil do usuário autenticado
- Header, Footer e Select personalizados e reutilizáveis

---

## Tecnologias utilizadas

- **React** `19` (`react`, `react-dom`)
- **Vite** `8` (`vite`, `@vitejs/plugin-react`)
- **React Router DOM** `7`
- **json-server** (API REST local baseada no arquivo `db.json`)
- **gh-pages** (publicação da build no GitHub Pages)
- HTML5, CSS3 e JavaScript (ES6+)

---

## Estrutura do projeto

```text
inventariobento/
├── public/
│   └── images/
├── src/
│   ├── images/
│   ├── pages/
│   │   ├── cadastro/
│   │   ├── home/
│   │   ├── login/
│   │   ├── product/
│   │   ├── productForm/
│   │   ├── products/
│   │   ├── profile/
│   │   ├── shared/
│   │   │   ├── CustomSelect/
│   │   │   ├── MainFooter/
│   │   │   ├── MainHeader/
│   │   │   └── index.css
│   │   └── tutoriais/
│   ├── App.jsx
│   ├── index.jsx
│   └── index.css
├── db.json
├── index.html
├── package.json
└── vite.config.js
```

---

## Pré-requisitos

- **Node.js** (recomendado v18+) e **npm** instalados.

---

## Instalação e execução local

1. Clone o repositório:

```bash
git clone https://github.com/ChicoBento-Armazens/inventariobento.git
```

2. Acesse a pasta do projeto:

```bash
cd inventariobento
```

3. Instale as dependências:

```bash
npm install
```

4. Inicie o servidor mock de API (`json-server`) na porta `3001` (necessário para carregar notícias, tutoriais, produtos e usuários):

```bash
npx json-server --watch db.json --port 3001
```

5. Em outro terminal, inicie o servidor de desenvolvimento do Vite:

```bash
npm run dev
```

6. Acesse o endereço exibido no terminal (normalmente `http://localhost:5173`).

### Usuários de teste (`db.json`)

Para testar a tela de login (`/login`), utilize uma das contas cadastradas em `db.json`:

| Perfil | E-mail | Senha |
|---|---|---|
| Administrador | `admin@bento.com` | `123` |
| Professor | `prof@bento.com` | `abc` |

---

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento com Vite |
| `npm run build` | Gera os arquivos otimizados de produção na pasta `dist/` |
| `npm run preview` | Pré-visualiza localmente a build gerada em `dist/` |
| `npm run deploy` | Publica o conteúdo da pasta `dist/` na branch `gh-pages` usando `gh-pages` |

---

## Rotas disponíveis

| Rota | Descrição |
|---|---|
| `/` | Página inicial (notícias, tutoriais e produtos) |
| `/products` | Listagem, busca e filtros de produtos |
| `/product/:id` | Detalhes de um produto específico |
| `/product/new` | Formulário de cadastro de novo produto |
| `/product/edit/:id` | Formulário de edição de produto existente |
| `/tutorials` | Página de tutoriais |
| `/login` | Autenticação de usuário |
| `/profile` | Perfil do usuário logado (requer login) |
| `/cadastro` | Layout protótipo de adição de produto |

---

## Deploy

O projeto já possui o pacote `gh-pages` configurado no `package.json` para publicação estática no **GitHub Pages**.

### Publicando no GitHub Pages

1. Caso o site fique hospedado em um subcaminho (ex.: `https://chicobento-armazens.github.io/inventariobento/`):
   - Em `src/App.jsx`, adicione `basename="/inventariobento"` no `<BrowserRouter>` (conforme indicado no comentário do arquivo).
   - Em `vite.config.js`, ajuste `base` para `"/inventariobento/"` se necessário (atualmente configurado como `base: ''`).
2. Gere a build de produção:

```bash
npm run build
```

3. Faça o deploy da pasta `dist/` para a branch `gh-pages`:

```bash
npm run deploy
```

4. Nas configurações do repositório no GitHub (**Settings → Pages**), certifique-se de que a fonte esteja apontando para a branch `gh-pages`.

> **Observação importante sobre a API em produção:**
> Todas as requisições `fetch` do frontend atualmente apontam diretamente para `http://localhost:3001` (`news`, `tutorials`, `products` e `users`). Em um deploy estático (GitHub Pages, Vercel ou Netlify), o frontend será exibido, mas o carregamento e salvamento de dados só funcionarão se houver um `json-server` rodando localmente na porta `3001` **ou** se as URLs em `src/pages/` forem atualizadas para apontar para uma API hospedada externamente (ex.: Render, Railway ou backend próprio).

---

## Desenvolvido por

Projeto desenvolvido para o sistema de inventário do **Colégio Técnico de Campinas "Bento Quirino" (COTUCA)**.
