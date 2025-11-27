require('dotenv').config();
const mongoose = require('mongoose');
const Book = require('./models/Book');

const sample = [
  
  {title:'The White Tiger', author:'Aravind Adiga', price:249, cover:'/assets/covers/white_tiger.jpg', description:'Social satire', genre:'Fiction'},
  {title:'India After Gandhi', author:'Ramachandra Guha', price:399, cover:'/assets/covers/india_after.jpg', description:'History', genre:'Non-fiction'},
  {title:'Atomic Habits', author:'James Clear', price:349, cover:'/assets/covers/atomic.jpg', description:'Self-help', genre:'Self-help'}
];

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/bookstore', {useNewUrlParser:true, useUnifiedTopology:true}).then(async ()=>{
  await Book.deleteMany({});
  await Book.insertMany(sample);
  console.log('Seeded books');
  process.exit(0);
}).catch(err=>{ console.error(err); process.exit(1); });
