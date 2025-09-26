const bcrypt = require('bcryptjs');
const { sequelize, User } = require('./models');

async function initializeDatabase() {
  try {
    // Sync database (create tables)
    await sequelize.sync({ force: true });
    console.log('✅ Database synchronized successfully');

    // Create admin user
    const adminPassword = 'admin123';
    const adminPasswordHash = await bcrypt.hash(adminPassword, 10);
    
    const adminUser = await User.create({
      username: 'admin',
      email: 'admin@moviewatchlist.com',
      passwordHash: adminPasswordHash,
      role: 'admin',
      isActive: true
    });

    console.log('✅ Admin user created successfully');
    console.log('📧 Admin Email: admin@moviewatchlist.com');
    console.log('🔑 Admin Password: admin123');
    console.log('🆔 Admin ID:', adminUser.id);

    // Create a sample regular user
    const userPassword = 'user123';
    const userPasswordHash = await bcrypt.hash(userPassword, 10);
    
    const regularUser = await User.create({
      username: 'demo_user',
      email: 'user@moviewatchlist.com',
      passwordHash: userPasswordHash,
      role: 'user',
      isActive: true
    });

    console.log('✅ Demo user created successfully');
    console.log('📧 Demo User Email: user@moviewatchlist.com');
    console.log('🔑 Demo User Password: user123');
    console.log('🆔 Demo User ID:', regularUser.id);

    console.log('\n🎬 Movie Watchlist Database Initialized Successfully!');
    console.log('📍 Database Location: ./backend/database.sqlite');
    console.log('🔗 Backend API: http://localhost:4000');
    console.log('🌐 Frontend App: http://localhost:5000');

    process.exit(0);
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    process.exit(1);
  }
}

initializeDatabase(); 