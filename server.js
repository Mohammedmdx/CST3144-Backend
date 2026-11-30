const express = require("express");
const app = express();
const path = require("path");

app.use("/images", express.static(path.join(__dirname, "Images")));
// Logs incoming requests
app.use(function (request, response, next) {
    console.log(request.method + " " + request.url);
    next();
});
// Lesson data
const lessons = [
    {
        id: 1001,
        subject: "Computer Science",
        location: "Hendon",
        price: 20,
        availability: 5,
        image: "Images/computerScience.jpg",
        alt: "Computer Science lesson"
    },
    {
        id: 1002,
        subject: "Maths",
        location: "Wembley",
        price: 15,
        availability: 5,
        image: "Images/maths.jpg",
        alt: "Maths lesson"
    },
    {
        id: 1003,
        subject: "Art",
        location: "Camden",
        price: 18,
        availability: 5,
        image: "Images/art.jpg",
        alt: "Art lesson"
    }
];

// Returns all lessons as JSON
app.get("/lessons", function (request, response) {
    response.json(lessons);
});

// Starts the server on port 3000
app.listen(3000, function () {
    console.log("Server running on port 3000");
});