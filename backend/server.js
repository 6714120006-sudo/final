require("dotenv").config();

const db = require("./db");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const rateLimit = require("express-rate-limit");
const { body, validationResult } = require("express-validator");
const xss = require("xss");

const app = express();

/* ============================== */
app.use(express.json());
app.use(cors());
app.use(helmet());

const SECRET_KEY = process.env.JWT_SECRET || "secretkey";

/* ==============================
   Rate Limit
============================== */
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: "Too many login attempts"
});

/* ==============================
   AUTH
============================== */
function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return res.sendStatus(401);

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
}

/* ============================== */
app.get("/", (req, res) => {
  res.send("API Running");
});

/* ==============================
   REGISTER
============================== */
app.post("/register",
[
  body("username").isLength({ min: 3 }),
  body("email").isEmail(),
  body("password").isLength({ min: 6 })
],
async (req, res) => {

  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });

  const { username, email, password } = req.body;

  try {
    const hash = await bcrypt.hash(password, 10);

    db.query(
      "INSERT INTO users (username,email,password) VALUES (?,?,?)",
      [username, email, hash],
      (err) => {
        if (err) {
          console.log("REGISTER ERROR:", err);
          return res.status(500).json({ error: err.message });
        }
        res.json({ message: "Register success" });
      }
    );

  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

/* ==============================
   LOGIN
============================== */
app.post("/login", loginLimiter, (req, res) => {

  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Missing fields" });
  }

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    async (err, result) => {

      if (err) return res.status(500).json(err);

      if (result.length === 0)
        return res.status(401).json({ message: "User not found" });

      const user = result[0];

      const valid = await bcrypt.compare(password, user.password);

      if (!valid)
        return res.status(401).json({ message: "Wrong password" });

      // 🔥 กำหนด role
      let role = "user";

      if (user.email === "admin@test.com") {
        role = "admin";
      }

      const token = jwt.sign(
        { id: user.id, email: user.email, role },
        SECRET_KEY,
        { expiresIn: "1h" }
      );

      res.json({ token });

    }
  );
});

/* ==============================
   SUBMIT REPORT
============================== */
app.post("/submit-report",
authenticateToken,
[
  body("title").isLength({ min: 3 }),
  body("description").isLength({ min: 10 }),
  body("severity").notEmpty()
],
(req, res) => {

  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });

  const { title, type, description, poc, severity } = req.body;

  const cleanDesc = xss(description);
  const cleanPoc = xss(poc);

  db.query(
    `INSERT INTO vulnerabilities 
    (title,type,description,poc,severity,user_id) 
    VALUES (?,?,?,?,?,?)`,
    [title, type, cleanDesc, cleanPoc, severity, req.user.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Report submitted" });
    }
  );
});

/* ==============================
   MY REPORTS
============================== */
app.get("/my-reports", authenticateToken, (req, res) => {

  db.query(
    "SELECT * FROM vulnerabilities WHERE user_id=?",
    [req.user.id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
});

/* ==============================
   ADMIN
============================== */
app.get("/all-reports", authenticateToken, (req, res) => {

  if (req.user.role !== "admin")
    return res.status(403).json({ message: "Access denied" });

  db.query("SELECT * FROM vulnerabilities", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

/* ==============================
   GET REPORT
============================== */
app.get("/report/:id", authenticateToken, (req, res) => {

  const id = req.params.id;

  db.query(
    "SELECT * FROM vulnerabilities WHERE id=? AND (user_id=? OR ?='admin')",
    [id, req.user.id, req.user.role],
    (err, result) => {

      if (err) return res.status(500).json(err);

      if (result.length === 0)
        return res.status(403).json({ message: "Forbidden" });

      res.json(result[0]);
    }
  );
});

/* ==============================
   DELETE
============================== */
app.delete("/report/:id", authenticateToken, (req, res) => {

  db.query(
    "DELETE FROM vulnerabilities WHERE id=? AND (user_id=? OR ?='admin')",
    [req.params.id, req.user.id, req.user.role],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Deleted" });
    }
  );
});

/* ==============================
   SOCKET
============================== */
const http = require("http");
const { Server } = require("socket.io");

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

io.use((socket, next) => {

  const token = socket.handshake.auth.token;

  if (!token) return next(new Error("Auth error"));

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    socket.user = decoded;
    next();
  } catch {
    next(new Error("Auth error"));
  }

});

io.on("connection", (socket) => {

  socket.on("joinReport", (reportId) => {

    db.query(
      "SELECT * FROM vulnerabilities WHERE id=? AND (user_id=? OR ?='admin')",
      [reportId, socket.user.id, socket.user.role],
      (err, result) => {

        if (result.length === 0) return;

        socket.join(String(reportId));
      }
    );
  });

  socket.on("sendMessage", (data) => {

    if (!data.reportId || !data.message) return;

    io.to(String(data.reportId)).emit("receiveMessage", {
      user: socket.user.email,
      message: xss(data.message),
      time: new Date()
    });

  });

});

/* ============================== */
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log("Server running on port", PORT);
});

/* ==============================
   GLOBAL ERROR HANDLER
============================== */
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong" });
});