const express = require("express")
const app = express()
const PORT = 3000;
const path = require("path")
const cors = require("cors")
const fs = require('fs').promises;
const cookieParser = require("cookie-parser")

const data = require("./data.json")
const usersFilePath = path.join(__dirname, 'users.json');

const corsOptions = {
    origin: 'http://localhost:5174',
    credentials: true,
    optionSuccessStatus: 200
}

// kolejność middleware ma znaczenie!
app.use(cors(corsOptions))
app.use(cookieParser())
app.use(express.json())
app.use(express.static('static'))

app.get("/promotions", function (req, res) {
    res.json(data)
})
app.get("/products", function(req, res){
    res.json(data.products)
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

app.post("/createUser", async (req, res) => {
    try {
        // odczyt obecnych userów z pliku
        let usersData = { users: [] };
        try {
            const fileContent = await fs.readFile(usersFilePath, 'utf8');
            usersData = JSON.parse(fileContent);
        } catch (e) {
            // plik nie istnieje jeszcze - zaczniemy z pustą tablicą
        }

        const newUser = req.body;

        // sprawdzamy czy user już istnieje (np. po emailu)
        const exists = usersData.users.find(u => u.email === newUser.email);
        if (exists) {
            return res.json({ status: "already_exists" });
        }

        // dodajemy nowego usera
        usersData.users.push(newUser);

        // zapis do pliku
        await fs.writeFile(usersFilePath, JSON.stringify(usersData, null, 2), 'utf8');

        res.json({ status: "registered" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ status: "error", message: "Błąd serwera" });
    }
});

app.post("/loginUser", async (req, res) => {
    try {
        const { email, password } = req.body;

        const fileContent = await fs.readFile(usersFilePath, 'utf8');
        const usersData = JSON.parse(fileContent);

        const user = usersData.users.find(u => u.email === email && u.password === password);

        if (!user) {
            return res.json({ status: "notlogged" });
        }

        res.cookie("email", email, { httpOnly: true });
        res.json({ status: "logged", email: email });

    } catch (error) {
        res.status(500).json({ status: "error" });
    }
});

app.post("/logoutUser", (req, res) => {
    res.clearCookie("email");
    res.json({ status: "logout" });
});

app.get("/getCurrentUser", async (req, res) => {
    try {
        const email = req.cookies.email;

        if (!email) {
            return res.json({ status: "notlogged" });
        }

        const fileContent = await fs.readFile(usersFilePath, 'utf8');
        const usersData = JSON.parse(fileContent);

        const found = usersData.users.find(u => u.email === email);

        if (found) {
            res.json({ status: "authorized", email: email });
        } else {
            res.json({ status: "notlogged" });
        }

    } catch (error) {
        res.status(500).json({ status: "error" });
    }
});

app.listen(PORT, function () {
    console.log("start serwera na porcie " + PORT)
})
