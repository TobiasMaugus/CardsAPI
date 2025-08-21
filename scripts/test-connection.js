const mongoose = require('mongoose');
require('dotenv').config();

const testConnection = async () => {
  try {
    console.log('Tentando conectar ao MongoDB Atlas...');
    console.log('String de conexão:', process.env.MONGODB_URI.replace(/:[^:]*@/, ':****@')); // Esconde a senha
    
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Conexão com MongoDB Atlas bem-sucedida!');
    
    // Verificar se o banco existe e criar collections se necessário
    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();
    console.log('Collections existentes:', collections.map(c => c.name));
    
    await mongoose.connection.close();
    console.log('Conexão fechada.');
    
  } catch (error) {
    console.error('❌ Erro na conexão:', error.message);
    process.exit(1);
  }
};

testConnection();