const express = require("express");
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
const dns = require('dns');

dns.setServers(['8.8.8.8', '1.1.1.1']);
const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('connected to db');
})
.catch(err => console.log(err));

const ProductSchema = new mongoose.Schema({
    productName: String,
    productCategory: String,
    productPrice: String,
    discountPrice: String,
    discountOffer: String,
    offerPercentage: String,
    description: String,
    productImage: String,
    offer: String,
    rating: Number,
    ratingUser: Number,
    stock: String,
});

const Product = mongoose.model('Product', ProductSchema);

app.post("/addProducts", (req, res) => {
    Product.create(req.body)
        .then(data => res.json(data))
        .catch(err => res.json(err));
});

app.get("/addProducts", (req, res) => {
    Product.find()
        .then(data => res.json(data))
        .catch(err => res.json(err));
});

app.delete("/deleteProduct/:id", (req, res) => {
    Product.findByIdAndDelete(req.params.id)
        .then(data => res.json(data))
        .catch(err => res.json(err));
});

const CategorySchema = new mongoose.Schema({
    title: String,
    image: String,
    link: String,
});

const Category = mongoose.model('Category', CategorySchema);

app.post("/addCategory", (req, res) => {
    Category.create(req.body)
        .then(data => res.json(data))
        .catch(err => res.json(err));
});

app.get("/categories", (req, res) => {
    Category.find()
        .then(data => res.json(data))
        .catch(err => res.json(err));
});

app.listen(process.env.PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${process.env.PORT}`);
});