const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const User = require("./models/User");


const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://admin:Prakash2026@cluster0.oibyeew.mongodb.net/loginDB?retryWrites=true&w=majority")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));


// REGISTER API
app.post("/register", async (req, res) => {
  const { email, password } = req.body;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return res.send("Already Registered");
  }

  const newUser = new User({ email, password });
  await newUser.save();

  res.send("Registered Successfully");
});


// LOGIN API
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });

  if (user) {
    res.send("Login Successful");
  } else {
    res.send("Invalid Credentials");
  }
});


app.get("/", (req, res) => {
  res.send("Backend + MongoDB Connected");
});

app.listen(5000, () => {
  console.log("Server started on port 5000");
});
