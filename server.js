const express = require("express");
const path = require("path");
const cors = require("cors");

const app = express();

// Logs incoming requests
app.use(function (request, response, next) {
    console.log(request.method + " " + request.url);
    next();
});

app.use(cors());
app.use(express.json());

// Serves lesson images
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
    },
    {
        id: 1004,
        subject: "English",
        location: "Finchley",
        price: 12,
        availability: 5,
        image: "",
        alt: "English lesson"
    },
    {
        id: 1005,
        subject: "Science",
        location: "Barnet",
        price: 22,
        availability: 5,
        image: "",
        alt: "Science lesson"
    },
    {
        id: 1006,
        subject: "Music",
        location: "Edgware",
        price: 25,
        availability: 5,
        image: "",
        alt: "Music lesson"
    },
    {
        id: 1007,
        subject: "History",
        location: "Colindale",
        price: 14,
        availability: 5,
        image: "",
        alt: "History lesson"
    },
    {
        id: 1008,
        subject: "Geography",
        location: "Mill Hill",
        price: 16,
        availability: 5,
        image: "",
        alt: "Geography lesson"
    },
    {
        id: 1009,
        subject: "Drama",
        location: "Golders Green",
        price: 19,
        availability: 5,
        image: "",
        alt: "Drama lesson"
    },
    {
        id: 1010,
        subject: "French",
        location: "Brent Cross",
        price: 17,
        availability: 5,
        image: "",
        alt: "French lesson"
    }
];

// Returns all lessons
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

// Handles missing images and unknown routes
app.use(function (request, response) {
    response.status(404).json({
        message: "Resource not found"
    });
});

// Starts the server
const port = process.env.PORT || 3000;

app.listen(port, function () {
    console.log("Server running on port " + port);
});