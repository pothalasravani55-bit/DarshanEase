const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

router.get("/", async (req, res) => {
    try {
        const temples = await mongoose.connection
            .collection("temples")
            .find({})
            .toArray();

        res.json(temples);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;