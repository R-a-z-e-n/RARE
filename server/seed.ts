import db from './src/database/db';
import bcrypt from 'bcryptjs';

async function seed() {
  const hashedPassword = await bcrypt.hash('password123', 10);

  db.serialize(() => {
    // Seed Users
    db.run('INSERT OR IGNORE INTO users (email, password, role) VALUES (?, ?, ?)', 
      ['admin@rare.com', hashedPassword, 'admin']);
    db.run('INSERT OR IGNORE INTO users (email, password, role) VALUES (?, ?, ?)', 
      ['user@rare.com', hashedPassword, 'user']);

    // Seed Services
    db.run('INSERT INTO services (name, description) VALUES (?, ?)', 
      ['Full Body Massage', 'A relaxing 60-minute massage.']);
    db.run('INSERT INTO services (name, description) VALUES (?, ?)', 
      ['Yoga Session', 'Morning yoga by the beach.']);

    // Seed Products
    db.run('INSERT INTO products (name, price) VALUES (?, ?)', 
      ['Aromatic Candles', 25.0]);
    db.run('INSERT INTO products (name, price) VALUES (?, ?)', 
      ['Organic Essential Oil', 45.0]);

    console.log('Database seeded successfully.');
  });
}

seed();
