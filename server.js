const express = require("express");
const path = require("path");
const cors = require("cors");
require("dotenv").config({ path: "config.env" });
const { MongoClient, ObjectId } = require("mongodb");
const app = express();
// MongoDB connection
const uri = process.env.MONGODB_PREFIX +
    encodeURIComponent(process.env.MONGODB_USERNAME) + ":" +
    encodeURIComponent(process.env.MONGODB_PASSWORD) + "@" +
    process.env.MONGODB_URL;

const client = new MongoClient(uri);
const db = client.db("AfterSchoolClub");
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

// Returns all lessonsapp.get("/lessons"
app.get("/lessons", async function (request, response) {
    try {
        const results = await db.collection("Lessons").find({}).toArray();
        response.json(results);
    } catch (error) {
        response.status(500).json({ message: "Error retrieving lessons" });
    }
});

// Receives customer orders
app.post("/orders", async function (request, response) {
    try {
        const order = request.body;
if (
    !order ||
    typeof order.name !== "string" ||
    !order.name.trim() ||
    typeof order.phone !== "string" ||
    !order.phone.trim() ||
    !Array.isArray(order.lessonIds) ||
    order.lessonIds.length === 0
) {
    return response.status(400).json({
        message: "Enter a name and phone number and select at least one lesson."
    });
}
        const result = await db.collection("Orders").insertOne(order);

        console.log("Order saved to MongoDB!");

        response.status(201).json({
            message: "Order received successfully",
            orderId: result.insertedId
        });
    } catch (error) {
        response.status(500).json({
            message: "Error saving order"
        });
    }
});
// Updates a lesson in MongoDB
app.put("/lessons/:_id", async function (request, response) {
    try {
        const result = await db.collection("Lessons").updateOne(
            { _id: new ObjectId(request.params._id) },
            { $set: request.body }
        );

        if (result.matchedCount === 0) {
            return response.status(404).json({
                message: "Lesson not found"
            });
        }

        response.json({
            message: "Lesson updated successfully"
        });
    } catch (error) {
        response.status(500).json({
            message: "Error updating lesson"
        });
    }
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

// Transfers existing lessons into MongoDB
async function seedLessons() {
    try {
        await client.connect();

        const collection = db.collection("Lessons");

        for (const lesson of lessons) {
            await collection.updateOne(
                { id: lesson.id },
                { $setOnInsert: lesson },
                { upsert: true }
            );
        }

        console.log("Lessons saved to MongoDB!");
    } catch (error) {
        console.log("Database error:", error.message);
    }
}

seedLessons();