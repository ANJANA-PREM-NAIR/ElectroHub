const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

/* Serve static files */
app.use(express.static(__dirname));

/* PRODUCTS API */

const products = [
    {
        id: 1,
        name: "iPhone 15",
        description: "Latest Apple smartphone with powerful camera.",
        price: 999,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
    },

    {
        id: 2,
        name: "MacBook Pro",
        description: "Powerful laptop for coding and productivity.",
        price: 1999,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
    },

    {
        id: 3,
        name: "Headphones",
        description: "Wireless noise cancelling headphones.",
        price: 199,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },

    {
        id: 4,
        name: "Samsung Galaxy S24",
        description: "Premium Android smartphone.",
        price: 899,
        image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500"
    },

    {
        id: 5,
        name: "Apple Watch Series 9",
        description: "Smartwatch with health tracking.",
        price: 499,
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500"
    },

    {
        id: 6,
        name: "iPad Air",
        description: "Lightweight tablet for study and entertainment.",
        price: 799,
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500"
    },

    {
        id: 7,
        name: "Sony Camera",
        description: "Professional photography camera.",
        price: 1299,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
    },

    {
        id: 8,
        name: "Gaming Laptop",
        description: "High performance gaming laptop.",
        price: 1499,
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500"
    },

    {
        id: 9,
        name: "Bluetooth Speaker",
        description: "Portable wireless speaker.",
        price: 149,
        image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=500"
    }
];

/* HOME PAGE */

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

/* PRODUCTS API */

app.get("/products", (req, res) => {
    res.json(products);
});

/* START SERVER */

app.listen(5000, () => {
    console.log("Server running on port 5000");
});