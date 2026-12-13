
require('dotenv').config();

const app = require('./app');
const pool = require('./src/config/db');

const PORT = Number(process.env.PORT || 4000);

// Vérification du secret JWT
if (
  !process.env.JWT_SECRET ||
  process.env.JWT_SECRET.length < 32 ||
  process.env.JWT_SECRET.startsWith('CHANGE_ME')
) {
  console.error(
    'Configurez JWT_SECRET dans .env (32 caractères minimum).'
  );
  process.exit(1);
}

// Démarrage du serveur
(async () => {
  try {
    // Vérifier la connexion MySQL
    await pool.query('SELECT 1');

    console.log('MySQL connecté avec succès.');

    // Démarrer Express
    app.listen(PORT, () => {
      console.log('====================================');
      console.log(' PROMOTION IMMOBILIERE API');
      console.log('====================================');
      console.log(`Serveur : http://localhost:${PORT}`);
      console.log(`API     : http://localhost:${PORT}/api`);
      console.log(`Health  : http://localhost:${PORT}/api/health`);
      console.log('====================================');
    });

  } catch (error) {
    console.error(
      'Connexion MySQL impossible :',
      error.message
    );

    process.exit(1);
  }
})();
