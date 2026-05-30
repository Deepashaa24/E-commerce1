const getProducts = (req, res) => {
  res.status(200).json({ message: 'getProducts placeholder' })
}

const getProduct = (req, res) => {
  res.status(200).json({ message: 'getProduct placeholder' })
}

const createProduct = (req, res) => {
  res.status(201).json({ message: 'createProduct placeholder' })
}

module.exports = { getProducts, getProduct, createProduct }
