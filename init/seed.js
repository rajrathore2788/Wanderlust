const mongoose = require("mongoose");
require("dotenv").config();
const { data } = require("./data.js"); // your sampleListings exported as { data: sampleListings }
const Listing = require("../models/listing");

const dbUrl =
  process.env.ATLASDB_URL || "mongodb://127.0.0.1:27017/major-project";

async function seed() {
  try {
    await mongoose.connect(dbUrl, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("DB connected");

    // optional: clear existing listings
    await Listing.deleteMany({});
    console.log("Existing listings removed");

    // insert sample listings
    const inserted = await Listing.insertMany(data);
    console.log(`Inserted ${inserted.length} listings`);
  } catch (err) {
    console.error("Seed error:", err);
  } finally {
    await mongoose.disconnect();
    console.log("DB disconnected");
  }
}

seed();
