REQUISITOS FUNCIONAIS: 

- [X] - O sistema deve permitir o cadastro de um pet
- [X] - O sistema deve permitir listar todos os pets disponíveis para adoção em uma cidade
- [X] - O sistema deve permitir filtrar pets por suas características
- [X] - O sistema deve visualizar os detalhes de um pet para a adoção
- [X] - O sistema deve permitir o cadastro como uma ORG
- [X] - O sistema deve permitir realizar login como uma ORG

REGRAS DE NEGÓCIO:

- [X] - Para listar os pets, deve obrigatoriamente informar uma cidade
- [X] - A ORG precisa ter um endereço e um número de WhatsApp
- [X] - Um pet deve estar ligado a uma ORG
- [X] - O usuário que quer adotar, entrará em contato com a ORG via  WhatsApp
- [X] - Todos os filtros, além da cidade, são opcionais
- [X] - Para uma ORG acessar a aplicação como admin, ela precisa estar logada

REQUISITOS NÃO FUNCIONAIS:

- [X] A senha do usuário precisa estar criptografada;
- [X] Os dados da aplicação precisar estar persistidos em um banco PostgreSQL;
- [X] Todas lista de dados precisar estar paginadas com 20 itens por página;
- [X] O usuário deve ser identificado por um JWT;