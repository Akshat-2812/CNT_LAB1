const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

router.get('/', async (req,res)=>{
  const q = req.query.q || '';
  const books = await Book.find({
    $or: [
      {title: new RegExp(q, 'i')},
      {author: new RegExp(q, 'i')},
      {genre: new RegExp(q, 'i')}
    ]
  }).limit(100);
  res.json(books);
});

router.get('/:id', async (req,res)=>{
  const b = await Book.findById(req.params.id);
  if(!b) return res.status(404).json({error:'Not found'});
  res.json(b);
});

module.exports = router;
