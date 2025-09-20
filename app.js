const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo");

const authRoutes = require("./routers/auth"); // ✅ import router

const app = express();
app.use(express.json());

// session
app.use(
  session({
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: "mongodb://localhost:27017/sessiondb" }),
    cookie: { maxAge: 1000 * 60 * 60 },
  })
);

app.get("/", (req, res) => {
  res.send("Server is running. Try /auth/register, /auth/login, /auth/logout");
});

// ✅ gắn router
app.use("/auth", authRoutes);

mongoose.connect("mongodb://localhost:27017/myapp")
  .then(() => {
    console.log("MongoDB connected");
    app.listen(3000, () => console.log("Server running on http://localhost:3000"));
  })
  .catch(err => console.error(err));
