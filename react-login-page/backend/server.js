const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

app.use(cors());
app.use(express.json());

// DB CONNECTION
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "loginDB"
});

db.connect((err) => {
  if (err) {
    console.log("DB connection error:", err);
  } else {
    console.log("MySQL connected");
  }
});

// ================= SIGNUP =================
app.post("/signup", (req, res) => {
  const {username, email, password } = req.body;

  const checkQuery = "SELECT * FROM users WHERE email = ?";

  db.query(checkQuery, [email], (err, result) => {
    if (err) return res.json({ message: "DB error" });

    if (result.length > 0) {
      return res.json({ message: "User already exists" });
    }

    const insertQuery =
      "INSERT INTO users(username,email, password) VALUES (?, ?, ?)";

    db.query(insertQuery, [username,email, password], (err, result) => {
      if (err) return res.json({ message: "Insert error" });

      return res.json({ message: "Signup successful" });
    });
  });
});

// ================= LOGIN =================
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const query = "SELECT * FROM users WHERE email = ?";

  db.query(query, [email], (err, result) => {
    if (err) return res.json({ message: "DB error" });

    if (result.length > 0) {
      const user = result[0];

      if (user.password === password) {
        return res.json({ message: "Login success" });
      } else {
        return res.json({ message: "Invalid credentials" });
      }
    } else {
      return res.json({ message: "User not found" });
    }
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});