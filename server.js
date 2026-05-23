const express = require('express');
const mongoose = require('mongoose');

const User = require('./model/User');

const app = express();

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose.connect(
    "mongodb+srv://mveeku_db_user:2001@cluster0.4ugggnh.mongodb.net/studentDB?retryWrites=true&w=majority"
)
.then(() => {
    console.log("DB Connected");
})
.catch((err) => {
    console.log(err);
});

// Routes
app.get("/", (req, res) => {
    res.send("hi");
});

app.get("/about", (req, res) => {
    res.send("about page");
});

// Add Student
app.post("/students/add", async (req, res) => {
    try {

        const user = new User(req.body);

        await user.save();

        res.status(201).send(user);

    } catch (err) {

        res.status(500).send(err);

    }
});

// Get All Students
app.get("/students", async (req, res) => {
    try {

        const users = await User.find();

        res.send(users);

    } catch (err) {

        res.status(500).send(err);

    }
});


// Get Single Student
app.get("/students/:id", async (req, res) => {
    try {

        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).send("Student not found");
        }

        res.send(user);

    } catch (err) {

        res.status(500).send(err);

    }
});


// Update Student
app.put("/students/update/:id", async (req, res) => {
    try {

        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!user) {
            return res.status(404).send("Student not found");
        }

        res.send(user);

    } catch (err) {

        res.status(500).send(err);

    }
});


// Delete Student
app.delete("/students/delete/:id", async (req, res) => {
    try {

        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).send("Student not found");
        }

        res.send({
            message: "Student deleted successfully",
            user
        });

    } catch (err) {

        res.status(500).send(err);

    }
});

app.listen(4000, () => {
    console.log("server started");
});