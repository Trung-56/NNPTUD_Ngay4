var express = require('express');
var router = express.Router();
let productModel = require('../schemas/products')

// READ ALL - Không cần truy vấn database
router.get('/', function(req, res, next) {
  const products = [
    { _id: 1, name: 'Laptop', price: 10000000, category: 'Electronics', description: 'High performance laptop' },
    { _id: 2, name: 'Mouse', price: 200000, category: 'Electronics', description: 'Wireless mouse' },
    { _id: 3, name: 'Keyboard', price: 500000, category: 'Electronics', description: 'Mechanical keyboard' }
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
    let newProduct = new productModel({
      name: req.body.name,
      price: req.body.price,
      category: req.body.category,
      description: req.body.description,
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
    let result = await productModel.findByIdAndUpdate(
      id,
      {
        name: req.body.name || undefined,
        price: req.body.price || undefined,
        category: req.body.category || undefined,
        description: req.body.description || undefined
      },
      { new: true }
    );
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
