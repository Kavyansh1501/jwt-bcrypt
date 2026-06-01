var express = require('express');
var app = express();
var mysql = require('mysql');
var bodyParser = require('body-parser');
var cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

app.use(cors());
app.use(express.json());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
var connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '2743',
    database: 'hello'
});
connection.connect();
const secretKey = "mysecretkey";
app.post('/site/data', (req, res) => {
    const { name, password } = req.body;
    console.log(name, password);

    bcrypt.hash(password, 10, function (err, hashedPassword) {
        if (err) {
            console.error(err);
            return res.status(500).json({ success: false, message: "Error hashing password" });
        }
        console.log("Password hashed:", hashedPassword);


        connection.query("INSERT INTO `register` (name,password) VALUES (?,?)", [name, hashedPassword], function (err, result) {
            if (err) {
                console.error(err);
                return res.status(500).json({ success: false, message: "Error inserting user" });
            }

            console.log("1 record inserted");

            res.json({ message: "data received succelsfully", data: req.body });
        });
    });

});
app.post('/site/login', (req, res) => {
    const { name, password } = req.body;

    console.log(name, password);

    connection.query(
        "SELECT * FROM register WHERE name = ?", [name], function (err, result) {
            if (err) {
                console.error(err);
            }
            if (result.length === 0) {
                return res.json({ success: false, message: "User not found" });
            }
            const user = result[0];
            bcrypt.compare(password, user.password, function (err, isMatch) {
                if (err) {
                    console.error(err);
                } if (isMatch) {
                    const token = jwt.sign({ id: user.id, name: user.name }, secretKey, { expiresIn: '1h' });
                    res.json({ success: true, message: "Login successful", token: token });
                } else {
                    res.json({ success: false, message: "Invalid name or password" });
                }
            });
        }
    );
});
function kavach(req, res, next) {
    const brearHeader = req.headers['authorization'];
    if (!brearHeader) {
        return res.json({ success: false, message: "No token provided" });
    }

    const token = brearHeader.split(' ')[1];

    jwt.verify(token, secretKey, (err, decoded) => {
        if (err) {
            return res.json({ success: false, message: "Failed to authenticate token" });
        }
        req.user = decoded;
        next();
    }
    );
}

app.get('/site/dashboard', kavach, (req, res) => {
    res.json({
        message: "Welcome to the dashboard!",
        user: req.user
    });
});


app.post('/site/insert', kavach, (req, res) => {
    const { name, category, mfd, exp, rate } = req.body;
    console.log(req.body);

    const sql = ` INSERT INTO medicines (name, category, mfd, exp, rate) VALUES (?, ?, ?, ?, ?) `;
    connection.query(sql, [name, category, mfd, exp, rate], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).send("Database error");
        }

        res.send({
            message: "Medicine inserted successfully", result});
    });
});

app.post('/site/read', kavach, (req, res) => {
    connection.query("SELECT * FROM medicines", (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: "Error fetching data" });
        }

        res.json({
            message: "data fetched successfully",
            data: result
        });
    });
});
app.listen(5000, function () {
    console.log("listening");
});