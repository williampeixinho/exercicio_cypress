# 📔 Agenda de Contatos - Testes Automatizados (Cypress)

Este repositório contém a suíte de testes automatizados para a aplicação **Agenda de Contatos**, desenvolvida como parte do exercício do módulo de testes de Front-end da **EBAC**.

Os testes validam o fluxo completo de **CRUD** (Inclusão, Consulta, Alteração e Remoção) utilizando o framework Cypress.

## 🚀 Funcionalidades Testadas

Para garantir a estabilidade diante de instabilidades na API, os testes foram organizados em dois blocos lógicos principais:

1.  **Inclusão e Alteração**: O teste cria um contato com dados dinâmicos e realiza a edição do nome imediatamente após a confirmação do cadastro.
2.  **Exclusão**: O teste localiza o contato previamente manipulado e realiza a sua remoção definitiva da lista.

## 🛠️ Tecnologias Utilizadas

* [Cypress](https://www.cypress.io/) - Framework de automação de testes E2E.
* [JavaScript](https://developer.mozilla.org/pt-BR/) - Linguagem utilizada nos scripts.
* [Node.js](https://nodejs.org/) - Ambiente de execução.

## 📋 Pré-requisitos

* Node.js (versão 18 ou superior).
* npm (geralmente instalado com o Node).

## 🔧 Instalação

1.  Clone o repositório ou baixe os arquivos.
2.  No terminal, acesse a pasta do projeto:
    ```bash
    cd curso_ebac_frontend-exercicio_cypress
    ```
3.  Instale as dependências:
    ```bash
    npm install
    ```

## 🧪 Como Executar os Testes

### Modo Interativo (Interface Gráfica)
Para abrir o painel do Cypress e acompanhar a execução em tempo real:
```bash
npx cypress open
