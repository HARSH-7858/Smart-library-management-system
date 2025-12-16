import { connectDB } from '../src/config/db.js';
import { config } from '../src/config/env.js';
import { User } from '../src/models/User.js';
import { Book } from '../src/models/Book.js';

async function run() {
  await connectDB(config.mongoUri);

  // Admin user
  const adminEmail = 'admin@smartlib.local';
  const adminPassword = 'Admin@123';
  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    admin = await User.create({ name: 'Admin', email: adminEmail, password: adminPassword, role: 'admin' });
    console.log('Created admin user');
  } else {
    console.log('Admin user exists');
  }

  // Sample books with cover images
  const books = [
    { 
      title: 'Clean Code', 
      author: 'Robert C. Martin', 
      description: 'A Handbook of Agile Software Craftsmanship', 
      genres: ['software', 'engineering'], 
      isbn: '9780132350884', 
      totalCopies: 5,
      coverImage: 'https://images-na.ssl-images-amazon.com/images/I/41xShlnTZTL._SX376_BO1,204,203,200_.jpg'
    },
    { 
      title: 'The Pragmatic Programmer', 
      author: 'Andrew Hunt', 
      description: 'Your Journey to Mastery', 
      genres: ['software', 'engineering'], 
      isbn: '9780201616224', 
      totalCopies: 3,
      coverImage: 'https://images-na.ssl-images-amazon.com/images/I/51W1sBPO7tL._SX380_BO1,204,203,200_.jpg'
    },
    { 
      title: 'Introduction to Algorithms', 
      author: 'CLRS', 
      description: 'Comprehensive introduction to algorithms and data structures', 
      genres: ['cs', 'algorithms'], 
      isbn: '9780262033848', 
      totalCopies: 4,
      coverImage: 'https://images-na.ssl-images-amazon.com/images/I/41T0iBxY8FL._SX440_BO1,204,203,200_.jpg'
    },
    { 
      title: 'Design Patterns', 
      author: 'Gang of Four', 
      description: 'Elements of Reusable Object-Oriented Software', 
      genres: ['software', 'design'], 
      isbn: '9780201633610', 
      totalCopies: 3,
      coverImage: 'https://images-na.ssl-images-amazon.com/images/I/51szD9HC9pL._SX395_BO1,204,203,200_.jpg'
    },
    { 
      title: 'You Don\'t Know JS', 
      author: 'Kyle Simpson', 
      description: 'Up & Going - JavaScript fundamentals', 
      genres: ['javascript', 'programming'], 
      isbn: '9781491924464', 
      totalCopies: 6,
      coverImage: 'https://images-na.ssl-images-amazon.com/images/I/41T5H8u7fUL._SX331_BO1,204,203,200_.jpg'
    },
    { 
      title: 'Eloquent JavaScript', 
      author: 'Marijn Haverbeke', 
      description: 'A Modern Introduction to Programming', 
      genres: ['javascript', 'programming'], 
      isbn: '9781593279509', 
      totalCopies: 4,
      coverImage: 'https://eloquentjavascript.net/img/cover.jpg'
    }
  ];

  for (const b of books) {
    const exists = await Book.findOne({ isbn: b.isbn });
    if (!exists) {
      await Book.create({ ...b, availableCopies: b.totalCopies });
      console.log(`Inserted book: ${b.title}`);
    }
  }

  console.log('Seeding complete');
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
