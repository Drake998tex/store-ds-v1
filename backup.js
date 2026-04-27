const express = require("express")
const app = express()
const PORT = 3000;
const path = require("path")
const cors = require("cors")
const fs = require('fs').promises;

const data = require("./data.json")  // ← zamiast całego obiektu

app.use(express.static('static'))
app.use(cors(corsOptions))

app.get("/promotions", function (req, res) {
    res.json(data)
})

app.get("/promotion/:id", (req, res) => {
    const id = req.params.id;
    const promotion = data.promotions.find(promo => promo.id === id);
    if (!promotion) {
        return res.status(404).json({ message: "Promotion not found" });
    }
    res.json(promotion);
});

app.get("/product/:id", (req, res) => {
    const id = req.params.id;
    const product = data.products.find(p => p.id === id);
    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
});



const userData = await fs.readFile(usersFilePath, 'utf8');
console.log(JSON.parse(userData))

app.post("/createUser", (req, res) => {

    // dodanie obiektu usera do pliku json jeśli go nie ma
    // ustandaryzowane odpowiedzi do klienta, jak poniżej:
    res.json({ status: "registered" })
})

const corsOptions = {
    origin: 'http://localhost:5173',
    credentials: true, //ustawia header access-control-allow-credentials:true
    optionSuccessStatus: 200
}

app.listen(PORT, function () {
    console.log("start serwera na porcie " + PORT)
})