var express = require('express');
var router = express.Router();
let productModel = require('../schemas/products')
const { default: slugify } = require('slugify');

// READ ALL - Không cần truy vấn database
router.get('/', function(req, res, next) {
  const products = [
    { _id: 1, title: 'Laptop Dell', slug: 'laptop-dell', price: 10000000, category: '507f1f77bcf86cd799439011', description: 'High performance laptop' },
    { _id: 2, title: 'Mouse Logitech', slug: 'mouse-logitech', price: 200000, category: '507f1f77bcf86cd799439011', description: 'Wireless mouse' },
    { _id: 3, title: 'Keyboard Mechanical', slug: 'keyboard-mechanical', price: 500000, category: '507f1f77bcf86cd799439011', description: 'Mechanical keyboard' }
  ];
  res.send(products);
});

// READ BY ID
router.get('/:id', async function(req, res, next) {
  try {
    let id = req.params.id;
    let result = await productModel.findOne({
      isDeleted: false,
      _id: id
    })
    if (result) {
      res.send(result);
    } else {
      res.status(404).send({ message: "Product NOT FOUND" });
    }
  } catch (error) {
    res.status(404).send({ message: error.message });
  }
});

// CREATE
router.post('/', async function(req, res, next) {
  try {
    const defaultCategoryId = '507f1f77bcf86cd799439011';
    let newProduct = new productModel({
      title: req.body.title || req.body.name || 'Product',
      slug: slugify(req.body.title || req.body.name || 'Product', { lower: true }),
      price: req.body.price || 0,
      category: req.body.category || defaultCategoryId,
      description: req.body.description || '',
      isDeleted: false
    });
    await newProduct.save();
    res.status(201).send({
      message: 'Product created successfully',
      product: newProduct
    });
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// UPDATE
router.put('/:id', async function(req, res, next) {
  try {
    let id = req.params.id;
    let updateData = {};
    
    if (req.body.title) {
      updateData.title = req.body.title;
      updateData.slug = slugify(req.body.title, { lower: true });
    }
    if (req.body.price !== undefined) updateData.price = req.body.price;
    if (req.body.description) updateData.description = req.body.description;
    if (req.body.category) updateData.category = req.body.category;

    let result = await productModel.findByIdAndUpdate(id, updateData, { new: true });
    
    if (result) {
      res.send({
        message: 'Product updated successfully',
        product: result
      });
    } else {
      res.status(404).send({ message: "Product NOT FOUND" });
    }
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// DELETE
router.delete('/:id', async function(req, res, next) {
  try {
    let id = req.params.id;
    let result = await productModel.findByIdAndUpdate(
      id,
      { isDeleted: true },
      { new: true }
    );
    if (result) {
      res.send({
        message: 'Product deleted successfully',
        product: result
      });
    } else {
      res.status(404).send({ message: "Product NOT FOUND" });
    }
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

module.exports = router;
