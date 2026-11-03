const express = require('express');
const mongoose = require('mongoose');
const productRoutes = require('./routes/product');

const MONGODB_URI =
    process.env.MONGO_URI ||
    'mongodb://admin:SilneHaslo@localhost:27017/lab5?authSource=admin';

mongoose.set('strictQuery', false);

const app = express();

app.use(express.json());

app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'OPTIONS,GET,POST,PUT,PATCH,DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    next();
});

app.use('/product', productRoutes);

(async () => {
    try {
        await mongoose.connect(MONGODB_URI, {});
        app.listen(44444, () => {
            console.log('Server is running on port 44444');
        });
    } catch (err) {
        console.error(err);
    }
})();
