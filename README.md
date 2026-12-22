## Sistema de Almoxarifado

Sistema de gerenciamento de almoxarifado desenvolvido com Java, Spring Boot e React, com o objetivo de praticar desenvolvimento de APIs REST, modelagem de dados, SQL e integração entre back-end e front-end.
## Objetivo

Controlar materiais, depósitos, quantidades em estoque e movimentações de entrada e saída, mantendo a integridade dos dados e evitando movimentações que deixem o estoque negativo.



## Visão geral do sistema

![Diagrama do banco de dados](docs/home.png)
## Formulário de movimentações

![Diagrama do banco de dados](docs/Movimentações.png)


## Tecnologias utilizadas

## Back-end
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- SQL
- H2 Database
- Maven
- JUnit 5 e Mockito.

## Front-end
- React
- JavaScript
- HTML
- CSS
- Vite
- TanStack Query
- Context API

## Funcionalidades

- Visualização dos depósitos cadastrados.
- Visualização dos materiais e suas unidades de medida.
- Consulta de movimentações de estoque.
- Registro de movimentações por meio de formulário.
- Integração do front-end com a API REST.
- Validação de saídas para evitar estoque negativo no back-end.
- Formulário com materiais e depósitos carregados da API
- Tabelas com estados de carregamento, erro e botão de atualizar
- Atualização automatica da lista após registrar uma movimentação
- testes unitários


## Modelo de dados

O banco de dados é organizado em quatro tabelas principais:

- **deposito:** armazena os depósitos.
- **material:** armazena os materiais e suas informações.
- **estoque:** relaciona materiais e depósitos, registrando as quantidades disponíveis.
- **movimentacao:** registra as entradas e saídas de materiais.

A tabela `estoque` resolve o relacionamento muitos para muitos entre materiais e depósitos, utilizando uma chave primária composta pelos códigos do material e do depósito.

### Diagrama do modelo

![Diagrama do banco de dados](docs/modelo-dados.png)

## Como executar o projeto

## 1. Back-end

1. Instale um JDK compatível com a versão Java configurada no projeto.
2. Abra a pasta principal no IntelliJ IDEA.
3. Confira as configurações em src/main/resources/application.properties.
4. Execute a classe AlmoxarifadoApplication.
5. Verifique o console para confirmar que a aplicação iniciou sem erros.
6. Os scripts schema.sql e data.sql, localizados em src/main/resources, definem a estrutura do banco de dados e os dados iniciais.

## 2. Front-end-almoxarifado

1. Instale o Node.js.

2. Abra a pasta frontend no VS Code.

3. Execute os comandos abaixo no terminal:

- npm install
- npm run dev

Acesse o endereço local exibido pelo Vite no terminal.

Verifique se o back-end está em execução e se a URL da API está configurada corretamente no front-end.

## Estrutura do projeto

```text
almoxarifado/
├── src/                          # Back-end Java
│   ├── main/
│   │   ├── java/
│   │   └── resources/
│   │       ├── application.properties
│   │       ├── schema.sql
│   │       └── data.sql
│   └── test/                     # Testes do back-end
├── front-almoxarifado/           # Front-end React
│   ├── src/
│   │   ├── Apis/
│   │   ├── components/
│   │   ├── context/
│   │   └── hooks/
│   ├── public/
│   ├── package.json
│   └── index.html
├── docs/                         # Documentação e imagens
│   ├── modelo-dados.png
│   ├── Movimentações.png
│   ├── home.png
│   └── refetch..png
├── evidencias/                   # Evidências dos testes da API
├── pom.xml
└── README.md
```

## API REST

A aplicação disponibiliza endpoints para consulta de dados e gerenciamento das movimentações de estoque.

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/depositos` | Lista os depósitos cadastrados. |
| GET | `/materiais` | Lista os materiais cadastrados. |
| GET | `/movimentacoes` | Consulta o histórico de movimentações. |
| GET | `/materiais/{codigo}/estoque` | Consulta o estoque de um material nos depósitos. |
| GET | `/depositos/{codigo}/estoque` | Consulta os materiais e suas quantidades em um depósito. |
| POST | `/movimentacoes` | Registra uma movimentação de entrada ou saída e atualiza o estoque. |

### Validações e regras de negócio

- Impede saídas com quantidade superior ao estoque disponível.
- Utiliza chaves primárias e estrangeiras para manter a integridade dos relacionamentos.
- Retorna HTTP 400 quando uma saída excede a quantidade disponível, conforme validado nos testes.

## Evidências dos testes

Os endpoints foram testados utilizando o Postman, verificando as consultas de estoque e o registro de movimentações.

### 1. Registro de movimentação

![POST - Registro de movimentação](evidencias/postman-entrada.png.png)

### 2. Validação de saída com estoque insuficiente

![POST - Saída com estoque insuficiente](evidencias/postman-saida-invalida.png.png)

### 3. Consulta de estoque por material

![GET - Estoque por material](evidencias/get-estoque-material.png.png)

### 4. Consulta de estoque por depósito

![GET - Estoque por depósito](evidencias/get-estoque-deposito.png.png)

### 5. Teste de comunicação HTTP com Socket Java

Além dos endpoints REST, foi desenvolvido um teste utilizando a classe `Socket` do Java para estabelecer uma conexão com a aplicação local na porta 8080, enviar uma requisição HTTP e ler a resposta recebida.

![Teste de Socket Java](evidencias/teste-socket.png.png)


### Tratamento de erros e carregamento

O projeto conta com tratamento de estados de carregamento e erro nas requisições à API, utilizando TanStack Query.

- Botão de cadastro desabilitado enquanto os dados necessários estão sendo carregados.
- Feedback visual quando ocorre uma falha na requisição.
- Opção de tentar novamente o carregamento dos dados utilizando `refetch`.
- Recuperação individual das consultas, sem precisar atualizar a página inteira.

**Exemplo de erro na requisição e Refetch:**

![Erro ao carregar dados](./docs/refetch..png)



## Aprendizados

- Durante o desenvolvimento, foram praticados conceitos de:
- Modelagem de dados e relacionamentos entre tabelas.
- Chaves primárias, estrangeiras e chave primária composta.
- Criação de tabelas e inserção de dados utilizando SQL.
- Mapeamento objeto-relacional com JPA.
- Desenvolvimento e teste de APIs REST.
- Integração entre front-end e back-end.
- Componentes e gerenciamento de estado com React.
- Comunicação cliente-servidor utilizando Socket, TCP e HTTP.
- testes unitários com JUnit 5 e Mockito.

## Status do projeto

Projeto em desenvolvimento, com back-end em Java e Spring Boot e interface em React. Novas funcionalidades e melhorias visuais poderão ser adicionadas progressivamente.