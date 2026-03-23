const { Sequelize } = require('sequelize');
require('dotenv').config();

// Use DATABASE_URL if provided (production), else use individual vars (development)
const sequelize = process.env.DATABASE_URL
  ? new Sequelize(process.env.DATABASE_URL, {
      dialect:  'postgres',
      protocol: 'postgres',
      logging:  false,
      dialectOptions: {
        ssl: {
          require:            true,
          rejectUnauthorized: false,
        },
      },
    })
  : new Sequelize(
      process.env.DB_NAME,
      process.env.DB_USER,
      process.env.DB_PASSWORD,
      {
        host:    process.env.DB_HOST || 'localhost',
        port:    process.env.DB_PORT || 5432,
        dialect: 'postgres',
        logging: process.env.NODE_ENV === 'development' ? console.log : false,
      }
    );

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('PostgreSQL connected');

    // Sync all models — creates tables if they don't exist
    // Use { alter: true } in dev to auto-update columns
    await sequelize.sync({ alter: process.env.NODE_ENV === 'development' });
    console.log('All tables synced');
  } catch (error) {
    console.error('PostgreSQL connection error:', error.message);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };