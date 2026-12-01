const express = require("express");
const app = express();
const path = require("path");
const cors = require("cors");

// Logs incoming requests
app.use(function (request, response, next) {
    console.log(request.method + " " + request.url);
    next();
});

app.use(cors());
app.use(express.json());
app.use("/images", express.static(path.join(__dirname, "Images")));
// Lesson data
const lessons = [
    {
        id: 1001,
        subject: "Computer Science",
        location: "Hendon",
        price: 20,
        availability: 5,
        image: "http://localhost:3000/images/computerScience.jpg",
        alt: "Computer Science lesson"
    },
    {
        id: 1002,
        subject: "Maths",
        location: "Wembley",
        price: 15,
        availability: 5,
        image: "http://localhost:3000/images/maths.jpg",
        alt: "Maths lesson"
    },
    {
        id: 1003,
        subject: "Art",
        location: "Camden",
        price: 18,
        availability: 5,
        image: "http://localhost:3000/images/art.jpg",
        alt: "Art lesson"
    }
];

// Returns all lessons as JSON
app.get("/lessons", function (request, response) {
    response.json(lessons);
});
// Receives customer orders
app.post("/orders", function (request, response) {
    const order = request.body;
    console.log("Order received:", order);

    response.status(201).json({
        message: "Order received successfully"
    });
});
// Handles missing images and invalid routes
app.use(function (request, response) {
    response.status(404).send("File or resource not found");
});
// Starts the server on port 3000
app.listen(3000, function () {
    console.log("Server running on port 3000");
});