# Production Inventory Management System

Sistema completo de controle de estoque para indústrias, desenvolvido com Quarkus (backend) e React com Redux (frontend).

## Tecnologias Utilizadas

### Backend
- **Quarkus** - Framework Java reativo
- **PostgreSQL** - Banco de dados relacional
- **JPA/Hibernate** - ORM para persistência
- **RESTEasy Reactive** - API REST
- **JUnit 5** - Testes unitários
- **REST Assured** - Testes de integração

### Frontend
- **React 18** - Biblioteca UI
- **Redux Toolkit** - Gerenciamento de estado
- **React Router** - Navegação
- **Axios** - Cliente HTTP
- **CSS responsivo** - Design adaptativo
- **Jest** - Testes unitários
- **Cypress** - Testes end-to-end

## Funcionalidades

### Requisitos Funcionais Implementados

- **RF001**: CRUD completo de Produtos no backend
- **RF002**: CRUD completo de Matérias-Primas no backend
- **RF003**: Associação de Matérias-Primas aos Produtos
- **RF004**: Consulta de produtos possíveis de produzir com estoque disponível
- **RF005**: Interface gráfica para CRUD de Produtos
- **RF006**: Interface gráfica para CRUD de Matérias-Primas
- **RF007**: Interface para associar matérias-primas aos produtos
- **RF008**: Interface para visualizar sugestões de produção

### Características

- Priorização de produtos por maior valor
- Cálculo automático de quantidade possível de produção
- Cálculo do valor total da produção sugerida
- Interface responsiva para desktop, tablet e mobile
- API RESTful com documentação Swagger
- Testes unitários e de integração
- CORS configurado para desenvolvimento

## Pré-requisitos

- Java 11+
- Maven 3.8+
- Node.js 16+ e npm
- PostgreSQL 12+

## Configuração do Banco de Dados

1. Instale o PostgreSQL
2. Crie um banco de dados:

```sql
CREATE DATABASE production_inventory;
```

3. Ajuste as credenciais em `backend/src/main/resources/application.properties`:

```properties
quarkus.datasource.username=postgres
quarkus.datasource.password=postgres
quarkus.datasource.jdbc.url=jdbc:postgresql://localhost:5432/production_inventory
```

## Instalação e Execução

### Backend

```bash
cd backend
mvn clean install
mvn quarkus:dev
```

O backend estará disponível em: `http://localhost:8080`
Swagger UI: `http://localhost:8080/swagger-ui`

### Frontend

```bash
cd frontend
npm install
npm start
```

O frontend disponível em: `http://localhost:3000`

## Testes

### Backend

```bash
cd backend
mvn test
```

### Frontend

Testes unitários:
```bash
cd frontend
npm test
```

Testes E2E com Cypress:
```bash
cd frontend
npm run cypress:open
```

## Estrutura do Projeto

```
production-inventory/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/inventory/
│   │   │   │   ├── entity/          # Entidades JPA
│   │   │   │   ├── dto/             # Data Transfer Objects
│   │   │   │   ├── service/         # Lógica de negócio
│   │   │   │   └── resource/        # Endpoints REST
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/                    # Testes
│   └── pom.xml
│
└── frontend/
    ├── src/
    │   ├── components/              # Componentes React
    │   ├── pages/                   # Páginas
    │   ├── store/                   # Redux store e slices
    │   ├── services/                # APIs
    │   ├── App.js
    │   └── index.js
    ├── cypress/                     # Testes E2E
    └── package.json
```

## Endpoints da API

### Produtos
- `GET /api/products` - Lista todos os produtos
- `GET /api/products/{id}` - Busca produto por ID
- `POST /api/products` - Cria novo produto
- `PUT /api/products/{id}` - Atualiza produto
- `DELETE /api/products/{id}` - Remove produto

### Matérias-Primas
- `GET /api/raw-materials` - Lista todas as matérias-primas
- `GET /api/raw-materials/{id}` - Busca matéria-prima por ID
- `POST /api/raw-materials` - Cria nova matéria-prima
- `PUT /api/raw-materials/{id}` - Atualiza matéria-prima
- `DELETE /api/raw-materials/{id}` - Remove matéria-prima

### Produção
- `GET /api/production/suggestions` - Retorna sugestões de produção

## Modelo de Dados

### Product
```json
{
  "id": 1,
  "name": "Product Name",
  "price": 100.50,
  "rawMaterials": [
    {
      "id": 1,
      "rawMaterialId": 1,
      "rawMaterialName": "Material Name",
      "quantityRequired": 10.5
    }
  ]
}
```

### RawMaterial
```json
{
  "id": 1,
  "name": "Material Name",
  "quantityInStock": 500.0
}
```

### ProductionReport
```json
{
  "suggestions": [
    {
      "productId": 1,
      "productName": "Product Name",
      "quantity": 10,
      "unitPrice": 100.50,
      "totalValue": 1005.00
    }
  ],
  "totalValue": 1005.00
}
```

## Algoritmo de Sugestão de Produção

1. Lista todos os produtos ordenados por valor (maior para menor)
2. Para cada produto:
   - Calcula quantidade máxima possível com estoque disponível
   - Se possível produzir, deduz matérias-primas do estoque virtual
   - Adiciona à lista de sugestões
3. Retorna lista de sugestões e valor total

## Responsividade

O sistema é totalmente responsivo, adaptando-se a:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

