**API Connect – Primeira API REST Profissional**

Seja bem-vindo(a) à Experiência Prática **II** da disciplina de **Desenvolvimento Back-end**. Esta jornada representa um momento fundamental para conectar os conhecimentos teóricos adquiridos em sala de aula com a aplicação prática.

A construção de uma API REST é uma etapa indispensável na formação tecnológica do desenvolvedor moderno, permitindo a compreensão aprofundada das estruturas de comunicação entre aplicações cliente e servidor. Durante este percurso, você estruturará um projeto com rigor profissional, desde a configuração inicial até o refinamento dos métodos e códigos de status HTTP.

[image](https://modelos-design.dreamshaper.com/uploads/richtext/images/2026031815062969babf75d48d2.png)

#### Objetivos da Experiência Prática

Ao final desta experiência prática, espera-se que o(a) estudante seja capaz de:

- Desenvolver uma API REST básica utilizando Node.js com Express ou Python com Flask.
- Aplicar os conceitos fundamentais de arquitetura cliente-servidor e protocolo HTTP.
- Implementar e utilizar adequadamente métodos HTTP e códigos de status.
- Estruturar requisições e respostas padronizadas em formato JSON.
- Estabelecer a organização e estruturação inicial de diretórios em um projeto back-end.
- Rota de aprendizagem
  - Vídeos
  - Glossário
  - Arquivos / Links


  O percurso desta experiência prática foi cuidadosamente estruturado para guiar o desenvolvimento técnico passo a passo, culminando na entrega de uma API REST plenamente funcional e documentada.



  Confira a seguir as etapas que compõem este processo:
  #### Etapas
  **1. Início da experiência prática−**



  Recepção do(a) estudante e introdução aos objetivos da experiência prática em desenvolvimento back-end, incluindo a apresentação do cenário e do desafio proposto.



  **2. Estruturação do projeto back-end−**



  Orientação sobre a escolha do ecossistema, criação do servidor funcional, implementação de middlewares básicos e organização lógica das pastas do projeto.



  **3. Desenvolvimento das funcionalidades CRUD−**



  Configuração da persistência de dados em memória ou arquivo e implementação das rotas necessárias para criação, listagem, busca, atualização e remoção de registros.



  **4. Refinamento técnico e documentação−**



  Aplicação de validações, padronização de respostas JSON, execução de testes nos endpoints e elaboração do repositório no GitHub acompanhado de um arquivo README completo.



  **5. Síntese e reflexão−**



  Revisão detalhada das atividades realizadas, autoavaliação das competências essenciais desenvolvidas na trilha e elaboração da reflexão sobre a aprendizagem.

# Apresentação do desafio

- Vídeos
- Glossário
- Arquivos / Links

[Equipe de tecnologia em um ambiente de startup moderno, analisando monitores e escrevendo código.](https://ai.dreamshaper.com/files/images/gt5lkuicyqkglm29a8vppudv/vp3hva2g4ezicdatwut02ips_cm1q2e9x8000808jt7abc9def_0.jpeg)

#### **Contexto**

Uma startup de tecnologia está desenvolvendo uma plataforma simples de gerenciamento de usuários, projetada com o propósito de validar uma nova ideia de negócio com agilidade. A equipe de front-end já iniciou a construção da interface, contudo, necessita urgentemente de uma API capacitada para fornecer dados, registrar novos cadastros e permitir atualizações e remoções essenciais para o funcionamento do sistema.

Neste cenário desafiador, você assumirá a função de desenvolvedor(a) back-end júnior, encarregado(a) de arquitetar e implementar a primeira versão dessa API. Ainda que se trate de um MVP (Produto Mínimo Viável), a estrutura da aplicação deverá seguir estritos preceitos profissionais de organização de código, comunicação fluida via protocolo HTTP e padronização das respostas, garantindo que futuras equipes possam consumir esses serviços com estabilidade e previsibilidade.

[image](https://modelos-design.dreamshaper.com/uploads/richtext/images/2026031619102669b855a249a6c.png)

#### Desafio

A sua missão central consiste em desenvolver a base de uma API REST voltada para o gerenciamento de usuários, empregando as tecnologias Node.js com Express ou Python com Flask. A solução técnica exigirá a construção de um servidor funcional aliado à implementação criteriosa de rotas seguindo os rigorosos padrões da arquitetura RESTful.

Como escopo obrigatório, o sistema deverá contemplar as operações de listagem de usuários, busca específica por ID, cadastro de novos registros, além da atualização e remoção de perfis. Os métodos HTTP adequados (GET, POST, PUT/PATCH e DELETE) precisarão ser implementados com excelência, operando exclusivamente em formato JSON.

Adicionalmente, será indispensável incorporar a validação sistemática de entrada de dados, garantir o retorno conciso de códigos de status HTTP apropriados a cada transação e organizar logicamente a estrutura de arquivos e diretórios do projeto. Para viabilizar os testes locais, a persistência de informações poderá ser simulada de maneira provisória, valendo-se de um array em memória ou de um arquivo JSON estruturado.

# Etapa concluída

- Vídeos
- Glossário
- Arquivos / Links

[image](https://modelos-design.dreamshaper.com/uploads/richtext/images/2026031915032169bc1039044d0.png)

[image](https://modelos-design.dreamshaper.com/uploads/richtext/images/2026031914523169bc0daf7e11c.png)

#### Etapa finalizada com sucesso!

Você concluiu a introdução a esta experiência prática e agora detém o domínio contextual do cenário da startup, dos objetivos de aprendizagem e das funcionalidades centrais que compõem a sua missão. Ao assimilar as responsabilidades de um(a) desenvolvedor(a) back-end, foi dado o passo inaugural para a entrega de um MVP aderente às exigências profissionais do mercado.

Na próxima etapa, concentraremos esforços na estruturação técnica do projeto. Iniciaremos o processo abordando a seleção criteriosa do ecossistema tecnológico, avançaremos para a configuração preliminar do servidor e implementaremos a separação organizada de responsabilidades no código, consolidando assim a fundação da sua API REST.

# Abertura

- Vídeos
- Glossário
- Arquivos / Links

[Fotografia de um ambiente de desenvolvimento com monitores exibindo a estruturação de pastas e linhas de código de um projeto back-end.](https://ai.dreamshaper.com/files/images/gt5lkuicyqkglm29a8vppudv/bm8snunzeh8xz879ek185r6v_cm2b4z8a100038xab7cde8fgh_0.jpeg)

**Estruturação do projeto back-end**

Nesta segunda etapa da experiência prática, o foco se volta para a fundação técnica da API Connect. Antes de implementar as regras de negócio e a manipulação de dados, é imperativo estabelecer um alicerce sólido para a aplicação.

Como desenvolvedor(a) back-end da startup, você será responsável por configurar o ambiente de trabalho, instanciar o servidor principal e desenhar a arquitetura de pastas do projeto. Estas configurações iniciais são determinantes para a escalabilidade, manutenção e legibilidade do código, garantindo que o Produto Mínimo Viável (MVP) seja entregue sob rígidos padrões profissionais de qualidade e organização.

[image](https://modelos-design.dreamshaper.com/uploads/richtext/images/2026031815062969babf75d48d2.png)

#### Objetivos da etapa

Ao final desta etapa, espera-se que o(a) estudante seja capaz de:

- Selecionar a stack tecnológica adequada e configurar o ambiente de desenvolvimento.
- Construir e inicializar o servidor principal capaz de receber requisições HTTP.
- Implementar middlewares globais necessários, como o interpretador de formato JSON.
- Estabelecer uma estrutura de pastas e arquivos modularizada, separando claramente as responsabilidades do código.

# Escolha de tecnologia e ambiente

- Vídeos
- Glossário
- Arquivos / Links

[Tela de computador exibindo um terminal de comandos durante a inicialização de um projeto de software.](https://ai.dreamshaper.com/files/images/gt5lkuicyqkglm29a8vppudv/gzsrb2snlkku64uat2ijb780_cm2b4z8a100078xab5cde6ij7_0.jpeg)

A primeira decisão arquitetural consiste na escolha do ecossistema tecnológico. Para o desenvolvimento da API Connect, você deve optar por uma das duas abordagens consolidadas no mercado: **Node.js com o microframework Express** ou **Python com o microframework Flask**.

Independentemente da escolha, a inicialização correta do projeto é vital. Isso envolve a criação do repositório local, a geração do arquivo de gerenciamento de pacotes (como o `package.json` no Node ou `requirements.txt`/ambiente virtual no Python) e a instalação das dependências centrais para que o servidor possa operar e responder de forma adequada às requisições do protocolo HTTP.

Descreva de forma detalhada o ecossistema escolhido (Node.js ou Python) e os comandos de terminal que você utilizou para inicializar o seu projeto. Inclua a instalação do framework principal e de eventuais ferramentas auxiliares de desenvolvimento.



Escolha de tecnologia e ambiente

Para o desenvolvimento da API Connect, foi escolhido o ecossistema Node.js com Express. A escolha dessa tecnologia está relacionada à sua ampla utilização no desenvolvimento de aplicações web e APIs REST, além da facilidade de integração com aplicações front-end e da possibilidade de utilizar JavaScript tanto no desenvolvimento do cliente quanto no servidor.

1. Tecnologia escolhida

O Node.js é um ambiente de execução que permite executar JavaScript fora do navegador, utilizando o motor V8. Dessa forma, é possível utilizar JavaScript para desenvolver aplicações no lado do servidor, incluindo APIs, serviços web e aplicações back-end.

Uma das principais características do Node.js é seu modelo orientado a eventos e sua capacidade de trabalhar de maneira eficiente com operações de entrada e saída, como requisições HTTP, acesso a arquivos e comunicação com outros serviços.

Para a API Connect, o Node.js será utilizado como ambiente responsável pela execução do código back-end e pelo funcionamento do servidor que receberá as requisições dos clientes.

Como framework para construção da API, foi escolhido o Express. O Express é um framework web para Node.js que fornece recursos para criação de servidores HTTP, definição de rotas, utilização de middlewares e tratamento das requisições e respostas.

A combinação entre Node.js e Express é adequada para o desafio proposto porque permite implementar de maneira simples e organizada os principais conceitos de uma API REST, como:

criação de endpoints;
utilização dos métodos HTTP GET, POST, PUT/PATCH e DELETE;
recebimento de dados no formato JSON;
envio de respostas JSON;
utilização de códigos de status HTTP;
criação de middlewares;
organização das rotas;
separação das responsabilidades da aplicação.

Além disso, essa escolha permite que a API seja posteriormente integrada a diferentes clientes, como aplicações desenvolvidas em React, Angular, Vue ou até mesmo aplicativos mobile.

2. Ambiente de desenvolvimento

Para a implementação da API Connect, foi utilizado o Visual Studio Code como ambiente de desenvolvimento.

O Visual Studio Code oferece recursos importantes para o desenvolvimento de aplicações Node.js, como:

editor de código;
terminal integrado;
extensões para JavaScript e Node.js;
integração com Git;
navegação entre arquivos e diretórios;
suporte a depuração;
destaque de sintaxe;
gerenciamento do projeto.

Também foi utilizado o Node.js, juntamente com o npm (Node Package Manager).

O npm é o gerenciador de pacotes utilizado no ecossistema Node.js. Ele permite instalar, atualizar e gerenciar as bibliotecas utilizadas no projeto, além de possibilitar a definição de scripts para facilitar a execução da aplicação.

Antes de iniciar o projeto, foi necessário verificar se o Node.js e o npm estavam disponíveis no ambiente de desenvolvimento.

Para isso, foram utilizados os seguintes comandos no terminal:

node --version
npm --version

O primeiro comando apresenta a versão instalada do Node.js, enquanto o segundo apresenta a versão disponível do npm.

A verificação é importante porque garante que o ambiente está corretamente configurado antes da criação da aplicação.

3. Criação do diretório do projeto

Após a preparação do ambiente, foi criado um diretório específico para armazenar os arquivos da API Connect.

O comando utilizado foi:

mkdir api-connect

Em seguida, foi acessado o diretório criado:

cd api-connect

O comando mkdir é utilizado para criar um novo diretório, enquanto cd permite navegar entre diretórios pelo terminal.

A separação do projeto em um diretório próprio facilita sua organização e permite posteriormente realizar o versionamento utilizando Git e hospedá-lo em um repositório no GitHub.

4. Inicialização do projeto Node.js

Com o terminal posicionado dentro da pasta api-connect, foi inicializado um novo projeto Node.js utilizando o comando:

npm init -y

Esse comando cria o arquivo:

package.json

O package.json é um dos principais arquivos de um projeto Node.js. Ele contém informações sobre a aplicação, suas dependências e os scripts utilizados para executar determinadas tarefas.

A opção -y permite utilizar automaticamente as configurações padrão do npm durante a inicialização, evitando que seja necessário responder individualmente às perguntas apresentadas pelo comando npm init.

Após essa etapa, a estrutura inicial do projeto passou a conter o arquivo:

api-connect/
└── package.json

O arquivo package.json também será utilizado posteriormente para registrar os pacotes necessários para execução e desenvolvimento da API.

5. Instalação do Express

Depois da inicialização do projeto, foi instalado o framework Express.

Para isso, foi utilizado:

npm install express

O comando npm install é utilizado para instalar pacotes no projeto.

Nesse caso, o pacote instalado foi o express.

Após a execução do comando, o npm adiciona o Express às dependências do projeto no arquivo package.json e cria ou atualiza o arquivo:

package-lock.json

O package-lock.json registra informações específicas sobre as versões dos pacotes instalados e suas dependências, contribuindo para que o projeto possa ser instalado posteriormente de maneira consistente em outro ambiente.

Após essa instalação, o projeto passou a possuir uma dependência principal:

Express

O Express será utilizado para criar o servidor HTTP, definir as rotas da API e trabalhar com as requisições e respostas.

6. Instalação do Nodemon

Para facilitar o desenvolvimento, também foi utilizada a ferramenta Nodemon.

A instalação foi realizada com:

npm install --save-dev nodemon

O parâmetro --save-dev indica que o pacote será utilizado como uma dependência de desenvolvimento.

O Nodemon é uma ferramenta que monitora os arquivos do projeto e reinicia automaticamente o servidor quando alguma alteração é identificada.

Sem o Nodemon, durante o desenvolvimento seria necessário interromper e iniciar manualmente o servidor sempre que o código fosse alterado.

Por exemplo, utilizando somente o Node.js, seria necessário executar novamente:

node src/server.js

sempre que fosse necessário reiniciar a aplicação.

Com o Nodemon, o processo pode ser automatizado:

npm run dev

Isso torna o desenvolvimento mais rápido e facilita os testes dos endpoints.

É importante destacar que o Nodemon não é necessário para o funcionamento da API em produção. Ele é uma ferramenta auxiliar destinada principalmente ao ambiente de desenvolvimento.

7. Organização inicial dos diretórios

Desde o início do projeto, foi adotada uma estrutura de diretórios organizada, buscando separar as responsabilidades de cada parte da aplicação.

A estrutura inicial definida foi:

api-connect/
│
├── src/
│   ├── controllers/
│   ├── routes/
│   ├── data/
│   ├── app.js
│   └── server.js
│
├── package.json
├── package-lock.json
└── README.md

Essa organização tem como objetivo facilitar a manutenção, leitura e evolução do código.

A pasta src concentra os arquivos relacionados ao código-fonte da aplicação.

Dentro dela, foram definidas as seguintes estruturas:

controllers/

A pasta controllers será utilizada para armazenar os controladores responsáveis pelo processamento das requisições.

Nessa camada ficarão as funções relacionadas às operações da API, como:

listar usuários;
buscar usuário por ID;
cadastrar usuário;
atualizar usuário;
remover usuário.

A utilização de controllers evita concentrar toda a lógica dentro dos arquivos de rotas.

routes/

A pasta routes será responsável pela definição dos endpoints da API.

Por exemplo, futuramente poderão ser criadas rotas como:

GET    /users
GET    /users/:id
POST   /users
PUT    /users/:id
DELETE /users/:id

Essas rotas representarão as operações disponíveis para o gerenciamento dos usuários.

A separação entre rotas e controllers permite que cada arquivo tenha uma responsabilidade mais específica.

data/

A pasta data será utilizada para armazenar os dados necessários para o funcionamento do MVP.

Como o desafio permite utilizar persistência provisória em memória ou em arquivo JSON, essa pasta poderá conter os dados dos usuários utilizados durante os testes.

Por exemplo:

data/
└── users.json

Dessa maneira, a aplicação poderá trabalhar inicialmente sem a necessidade de configurar um banco de dados.

app.js

O arquivo app.js será responsável pela configuração da aplicação Express.

Nele serão configurados recursos como:

criação da aplicação Express;
middleware para interpretação de JSON;
registro das rotas;
configurações gerais da aplicação.

A separação do app.js em relação ao arquivo que inicia o servidor permite manter uma organização melhor entre a configuração da aplicação e sua execução.

server.js

O arquivo server.js será responsável por iniciar o servidor HTTP.

Ele utilizará a aplicação configurada no app.js e definirá a porta em que a API ficará disponível.

Por exemplo:

http://localhost:3000

Essa separação facilita posteriormente a realização de testes automatizados, pois a configuração da aplicação não fica necessariamente acoplada ao processo de inicialização do servidor.

8. Configuração dos scripts do projeto

Para facilitar a execução da API, foram definidos scripts no arquivo package.json.

A configuração utilizada foi:

"scripts": {
  "start": "node src/server.js",
  "dev": "nodemon src/server.js"
}

O script start será utilizado para executar a aplicação utilizando diretamente o Node.js:

npm start

Já o script dev será utilizado durante o desenvolvimento:

npm run dev

Nesse segundo caso, o Nodemon ficará responsável por monitorar alterações nos arquivos do projeto e reiniciar automaticamente o servidor.

A utilização de scripts é uma prática importante porque padroniza a forma de execução da aplicação e evita a necessidade de memorizar comandos maiores.

9. Dependências do projeto

Após a configuração inicial, o projeto possui uma separação entre dependências utilizadas pela aplicação e dependências utilizadas exclusivamente durante o desenvolvimento.

A principal dependência da aplicação é:

express

O Express será necessário para que a API possa funcionar.

Já o Nodemon foi instalado como dependência de desenvolvimento:

nodemon

Sua função é auxiliar durante o processo de desenvolvimento, permitindo o reinício automático do servidor.

Dessa forma, temos:

Dependência	Finalidade
Node.js	Ambiente de execução do JavaScript no servidor
Express	Framework para criação da API REST
Nodemon	Reinicialização automática durante o desenvolvimento
npm	Gerenciamento das dependências e scripts
10. Estrutura resultante

Ao finalizar a configuração inicial, o projeto apresenta uma estrutura semelhante à seguinte:

api-connect/
│
├── src/
│   ├── controllers/
│   ├── routes/
│   ├── data/
│   ├── app.js
│   └── server.js
│
├── node_modules/
│
├── package.json
├── package-lock.json
└── README.md

A pasta node_modules é criada automaticamente pelo npm após a instalação das dependências. Ela contém os pacotes necessários para execução do projeto.

Essa pasta normalmente não deve ser enviada para o repositório Git, pois pode ser recriada posteriormente a partir do package.json e do package-lock.json.

Por esse motivo, durante a configuração do Git, será utilizado um arquivo .gitignore para impedir que node_modules seja versionado.

11. Funcionamento esperado da aplicação

A partir dessa configuração, a API Connect terá como objetivo funcionar como uma camada intermediária entre uma aplicação cliente e os dados dos usuários.

O fluxo esperado será semelhante a:

Aplicação cliente
       │
       │ Requisição HTTP
       ▼
     Express
       │
       ▼
     Routes
       │
       ▼
   Controllers
       │
       ▼
      Data
       │
       ▼
    Resposta JSON
       │
       ▼
Aplicação cliente

Por exemplo, quando um cliente realizar uma requisição:

GET /users

a requisição será recebida pelo servidor Express, encaminhada para a rota correspondente e posteriormente processada pelo controller responsável.

O servidor deverá retornar uma resposta no formato JSON.

Exemplo:

[
  {
    "id": 1,
    "name": "João",
    "email": "joao@email.com"
  }
]

Esse modelo segue o objetivo proposto pela experiência prática, que consiste na construção de uma API REST capaz de disponibilizar e manipular informações de usuários.

12. Utilização do protocolo HTTP

A API será construída seguindo os princípios básicos da arquitetura REST e utilizando o protocolo HTTP para comunicação entre cliente e servidor.

As operações principais serão representadas pelos métodos HTTP:

Método	Endpoint	Finalidade
GET	/users	Listar usuários
GET	/users/:id	Buscar um usuário específico
POST	/users	Cadastrar um novo usuário
PUT	/users/:id	Atualizar um usuário
DELETE	/users/:id	Remover um usuário

Essa estrutura permite que cada endpoint tenha uma finalidade claramente definida.

Além dos métodos HTTP, a API também utilizará códigos de status apropriados para indicar o resultado de cada requisição.

Alguns exemplos que serão utilizados posteriormente são:

200 OK
201 Created
204 No Content
400 Bad Request
404 Not Found
500 Internal Server Error

O uso correto desses códigos torna a comunicação entre cliente e servidor mais previsível e facilita o consumo da API por outras aplicações.

13. Formato JSON

Outro requisito importante do projeto é a utilização do formato JSON (JavaScript Object Notation) para comunicação entre cliente e servidor.

O JSON é amplamente utilizado em APIs REST por possuir uma estrutura simples, legível e facilmente interpretada por diferentes linguagens de programação.

Exemplo de objeto JSON que poderá representar um usuário:

{
  "id": 1,
  "name": "João da Silva",
  "email": "joao@email.com"
}

Para permitir que o Express interprete automaticamente requisições contendo dados JSON, será utilizado o middleware:

app.use(express.json());

Esse middleware será configurado no app.js.

Dessa maneira, quando uma requisição POST ou PUT enviar informações no corpo da requisição, esses dados poderão ser acessados pela aplicação por meio de:

req.body
14. Justificativa da escolha do ecossistema

A escolha do Node.js com Express foi considerada adequada para o projeto por diversos motivos.

Primeiramente, trata-se de uma combinação amplamente utilizada no desenvolvimento de aplicações web e APIs.

Outro fator importante é a simplicidade de configuração. Com poucos comandos é possível criar um projeto, instalar o framework e iniciar um servidor HTTP funcional.

Além disso, o ecossistema possui uma grande quantidade de bibliotecas disponíveis por meio do npm, permitindo adicionar posteriormente recursos como:

validação de dados;
autenticação;
criptografia;
conexão com bancos de dados;
testes automatizados;
documentação de APIs;
logs;
tratamento de erros;
integração com serviços externos.

A tecnologia também possui boa integração com aplicações front-end modernas, principalmente aquelas desenvolvidas utilizando JavaScript e TypeScript.

Portanto, a escolha atende tanto aos requisitos da experiência prática quanto à possibilidade de evolução futura do projeto.

15. Comandos utilizados

Os principais comandos utilizados para configurar o projeto foram:

Verificação do Node.js
node --version
Verificação do npm
npm --version
Criação do diretório
mkdir api-connect
Entrada no diretório
cd api-connect
Inicialização do projeto
npm init -y
Instalação do Express
npm install express
Instalação do Nodemon
npm install --save-dev nodemon
Execução em modo de desenvolvimento
npm run dev
Execução em modo normal
npm start

Esses comandos foram suficientes para preparar a base do ambiente de desenvolvimento da API Connect.

16. Conclusão da etapa

A etapa de escolha da tecnologia e configuração do ambiente estabeleceu a fundação do projeto API Connect.

Foi escolhido o ecossistema Node.js com Express, considerando sua adequação ao desenvolvimento de APIs REST, sua facilidade de configuração e sua capacidade de integração com aplicações clientes.

O ambiente foi preparado com o Node.js e o npm, o projeto foi inicializado com npm init, o Express foi instalado como dependência principal e o Nodemon foi adicionado como ferramenta de desenvolvimento.

Também foi definida uma estrutura inicial de diretórios, separando responsabilidades entre aplicação, servidor, rotas, controllers e dados.

Com essa estrutura, o projeto está preparado para avançar para as próximas etapas da experiência prática, nas quais serão implementados o servidor HTTP, os middlewares, as rotas e as operações CRUD para gerenciamento dos usuários.

A configuração inicial também estabelece uma base organizada para futuras evoluções, permitindo que a API deixe de ser apenas um MVP com persistência provisória e possa posteriormente ser integrada a um banco de dados, mecanismos de autenticação, validações mais avançadas, testes automatizados e outros recursos encontrados em aplicações back-end profissionais.