const mongoose = require('mongoose');
const dotenv = require('dotenv');
const jwt = require('jsonwebtoken'); // Adicionando a importação do jwt

// Carregar variáveis de ambiente
dotenv.config();

// Importar modelos - verifique os caminhos corretos
const User = require('../models/User');
const Card = require('../models/Card');

const seedDatabase = async () => {
  try {
    console.log('Conectando ao MongoDB Atlas...');
    
    // Conectar ao MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('✅ Conectado ao MongoDB Atlas');

    // Limpar collections existentes
    await User.deleteMany({});
    await Card.deleteMany({});
    console.log('✅ Collections limpas');

    // Criar usuário de teste
    const testUser = await User.create({
      googleId: 'test_google_id_123',
      displayName: 'Test User Atlas',
      firstName: 'Test',
      lastName: 'User',
      email: 'test@example.com',
      image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'
    });

    console.log('✅ Usuário de teste criado:', testUser.email);

    // Criar cards de exemplo
    const sampleCards = [
      {
        title: 'Projeto React com MongoDB',
        description: 'Um projeto fullstack com React frontend e Node.js + MongoDB backend',
        image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400',
        link: 'https://github.com/usuario/react-mongodb-project',
        technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
        userId: testUser._id
      },
      {
        title: 'API RESTful Node.js',
        description: 'API completa com autenticação JWT e documentação Swagger',
        image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400',
        link: 'https://github.com/usuario/node-api-rest',
        technologies: ['Node.js', 'Express', 'MongoDB', 'JWT'],
        userId: testUser._id
      }
    ];

    const createdCards = await Card.insertMany(sampleCards);
    console.log(`✅ ${createdCards.length} cards de exemplo criados`);

    // Gerar JWT token para o usuário de teste
    const token = jwt.sign({ id: testUser._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE,
    });

    console.log('\n=== DADOS PARA TESTE ===');
    console.log('URL Base: http://localhost:5000');
    console.log('Token JWT:', token);
    console.log('User ID:', testUser._id);
    console.log('==========================\n');

    // Verificar estatísticas de armazenamento
    const db = mongoose.connection.db;
    const stats = await db.stats();
    
    console.log('=== ESTATÍSTICAS DE ARMAZENAMENTO ===');
    console.log('Tamanho dos dados:', (stats.dataSize / 1024 / 1024).toFixed(4), 'MB');
    console.log('Tamanho do armazenamento:', (stats.storageSize / 1024 / 1024).toFixed(4), 'MB');
    console.log('Tamanho dos índices:', (stats.indexSize / 1024 / 1024).toFixed(4), 'MB');
    console.log('Total de documentos:', stats.objects);
    console.log('======================================');

    await mongoose.disconnect();
    console.log('✅ Desconectado do MongoDB Atlas');

  } catch (error) {
    console.error('❌ Erro no seed database:', error.message);
    console.error('Stack:', error.stack);
    process.exit(1);
  }
};

// Executar apenas se chamado diretamente
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;