const Product = require("../models/product");

exports.getProducts = async (req, res, next) => {
    try {
        const products = await Product.find();
        if (!products || products.length === 0) {
            return res.status(404).json({ message: "No products" });
        }
        res.status(200).json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.addProduct = async (req, res, next) => {
    try {
        const name = req.body.name;
        const desc = req.body.desc;
        const price = Number(req.body.price);
        const id = Number(req.body.id);

        const existing = await Product.findOne({ id: id });
        if (existing) return res.status(409).json(
            { message: `Product with id=${id} exists` });

        const np = new Product({
            name: name,
            desc: desc,
            price: price,
            id: id,
            time: new Date().toISOString()
        });
        await np.save();
        res.status(201).json({
            message: `Product with id=${np.id} added!`,
            product: {
                id: np.id, name: np.name, desc: np.desc,
                price: np.price, time: np.time
            }
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateSingleProduct = async (req, res, next) => {
    try {
        const id = Number(req.params.productId);
        const product = await Product.findOne({ id: id });
        if (!product)
            return res.status(404).json({ message: `No product with id=${id}` });
        if (req.body.name !== undefined) product.name = req.body.name;
        if (req.body.desc !== undefined) product.desc = req.body.desc;
        if (req.body.price !== undefined) product.price = Number(req.body.price);

        const updated = await product.save();
        res.status(200).json({
            message: `Product with id=${updated.id} updated!`,
            product: updated
        });
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

exports.getSingleProduct = async (req, res, next) => {
    try {
        const id = Number(req.params.productId);
        const product = await Product.findOne({ id: id });
        if (!product) {
            return res.status(404).json({ message: `No product with id=${id}` });
        }
        res.status(200).json(product);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.deleteSingleProduct = async (req, res, next) => {
    try {
        const id = Number(req.params.productId);
        const deleted = await Product.findOneAndDelete({ id: id });
        if (!deleted) {
            return res.status(404).json({ message: `No product with id=${id}` });
        }
        res.status(200).json({
            message: `Product with id=${id} DELETED!`
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
