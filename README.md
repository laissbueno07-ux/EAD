# EAD
# 🌎 English Easy – Plataforma EAD de Inglês Básico

Plataforma de ensino a distância para ensinar **inglês básico** a alunos do **ensino fundamental**.
O aluno faz cadastro e login, escolhe um dos **10 níveis**, estuda as aulas e treina com exercícios.

## ✨ Funcionalidades

- Cadastro e login (senha criptografada com bcrypt)
- Seleção de nível com barra de progresso
- 20 aulas com vocabulário traduzido e frases de exemplo
- 100 exercícios de múltipla escolha (10 por nível) com correção na hora
- Progresso de cada aluno salvo no banco de dados

## 🛠️ Tecnologias

- Node.js + Express
- SQLite (better-sqlite3)
- bcryptjs
- HTML, CSS e JavaScript puro

## 📁 Estrutura

```
ead-ingles/
├── package.json      # dependências e comando de inicialização
├── server.js         # servidor, banco de dados e API
├── content.js        # conteúdo: níveis, aulas e questões
├── public/
│   └── index.html    # interface do aluno
└── ead.db            # banco de dados (criado automaticamente)
```

## 🚀 Como executar

Requisito: [Node.js](https://nodejs.org) instalado.

```bash
# 1. Entre na pasta que contém o package.json
cd ead-ingles

# 2. Instale as dependências
npm install

# 3. Inicie o servidor
npm start
```

Depois acesse **http://localhost:3000** no navegador.
Para encerrar o servidor, pressione `Ctrl + C`.

## 🗄️ Banco de dados

O arquivo `ead.db` é criado na primeira execução, com as tabelas:

| Tabela      | Conteúdo                                   |
|-------------|--------------------------------------------|
| `users`     | alunos cadastrados                         |
| `sessions`  | sessões de login                           |
| `levels`    | os 10 níveis                               |
| `lessons`   | aulas de cada nível                        |
| `exercises` | questões e respostas corretas              |
| `done`      | aulas concluídas por aluno                 |
| `results`   | resultado de cada aluno nos exercícios     |

## 🔌 API

| Método e rota                    | Função                              |
|----------------------------------|-------------------------------------|
| `POST /api/register`             | cria conta                          |
| `POST /api/login`                | entra no sistema                    |
| `GET /api/levels`                | lista níveis com progresso          |
| `GET /api/levels/:id/lessons`    | lista aulas do nível                |
| `GET /api/lessons/:id`           | conteúdo de uma aula                |
| `POST /api/lessons/:id/complete` | conclui a aula                      |
| `GET /api/levels/:id/exercises`  | questões do nível                   |
| `POST /api/exercises/:id/answer` | corrige uma resposta                |

## ✏️ Como adicionar conteúdo

Edite o `content.js` seguindo o formato existente e reinicie o servidor.
Se o número de níveis mudar, o conteúdo é recarregado (os usuários são mantidos, o progresso é zerado).
Para recarregar com o mesmo número de níveis, apague o `ead.db` (isso apaga também os usuários).

## 💾 Backup

Com o servidor parado, copie o arquivo `ead.db`.

## 🔗 Repositório

[COLE AQUI O LINK DO REPOSITÓRIO]

## 📄 Licença

Projeto educacional.
