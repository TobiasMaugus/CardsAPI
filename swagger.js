const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Cards API',
      version: '1.0.0',
      description: 'API para gerenciamento de cards de projetos com autenticação Google',
      contact: {
        name: 'Suporte API',
        email: 'suporte@example.com',
      },
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Servidor de desenvolvimento',
      },
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        Card: {
          type: 'object',
          required: ['title', 'description', 'image', 'link', 'technologies'],
          properties: {
            _id: {
              type: 'string',
              description: 'ID único do card',
            },
            title: {
              type: 'string',
              description: 'Título do card',
            },
            description: {
              type: 'string',
              description: 'Descrição do card',
            },
            image: {
              type: 'string',
              description: 'URL da imagem do card',
            },
            link: {
              type: 'string',
              description: 'URL do projeto',
            },
            technologies: {
              type: 'array',
              items: {
                type: 'string',
              },
              description: 'Lista de tecnologias utilizadas',
            },
            userId: {
              type: 'string',
              description: 'ID do usuário proprietário do card',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Data de criação do card',
            },
          },
        },
        User: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              description: 'ID único do usuário',
            },
            googleId: {
              type: 'string',
              description: 'ID do Google do usuário',
            },
            displayName: {
              type: 'string',
              description: 'Nome de exibição do usuário',
            },
            firstName: {
              type: 'string',
              description: 'Primeiro nome do usuário',
            },
            lastName: {
              type: 'string',
              description: 'Último nome do usuário',
            },
            image: {
              type: 'string',
              description: 'URL da imagem do usuário',
            },
            email: {
              type: 'string',
              description: 'Email do usuário',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Data de criação do usuário',
            },
          },
        },
        Error: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              description: 'Mensagem de erro',
            },
          },
        },
      },
    },
  },
  apis: ['./routes/*.js'], // Caminho para os arquivos de rotas
};

const specs = swaggerJsdoc(options);

module.exports = (app) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));
};