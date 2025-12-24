const mongoose = require("mongoose");
const Property = require("./models/Property");
require("dotenv").config();

const seedProperties = [
  {
    name: "2 Bedroom Terrace",
    type: "terrace",
    price: 25000000,
    description:
      "Cozy layout with garden view and natural lighting. Perfect for small families or couples.",
    features: [
      "Garden View",
      "Natural Lighting",
      "Modern Kitchen",
      "Parking Space",
    ],
    bedrooms: 2,
    bathrooms: 2,
    area: 120,
    location: "Emetuma Estate Phase 1",
  },
  {
    name: "3 Bedroom Duplex",
    type: "duplex",
    price: 55000000,
    description:
      "Spacious interiors with private flower patio. Ideal for growing families.",
    features: [
      "Private Patio",
      "Spacious Living Room",
      "Master Bedroom En-suite",
      "Security",
    ],
    bedrooms: 3,
    bathrooms: 3,
    area: 200,
    location: "Emetuma Estate Phase 2",
  },
  {
    name: "Family Bungalow",
    type: "bungalow",
    price: 65000000,
    description:
      "Simple, elegant design perfect for family life with ample outdoor space.",
    features: [
      "Large Compound",
      "Family Living Room",
      "Children's Play Area",
      "24/7 Security",
    ],
    bedrooms: 4,
    bathrooms: 3,
    area: 300,
    location: "Emetuma Estate Phase 1",
  },
  {
    name: "Executive 4 Bedroom Duplex",
    type: "duplex",
    price: 85000000,
    description:
      "Luxurious executive duplex with premium finishes and modern amenities.",
    features: [
      "Premium Finishes",
      "Home Office",
      "Walk-in Closets",
      "Generator Backup",
    ],
    bedrooms: 4,
    bathrooms: 4,
    area: 350,
    location: "Emetuma Estate Phase 3",
  },
  {
    name: "1 Bedroom Flat",
    type: "flats",
    price: 15000000,
    description:
      "Compact and efficient flat perfect for singles or young professionals.",
    features: [
      "Compact Design",
      "City View",
      "Modern Appliances",
      "Secure Access",
    ],
    bedrooms: 1,
    bathrooms: 1,
    area: 80,
    location: "Emetuma Estate Phase 1",
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://localhost:27017/emetuma-estate"
    );

    // Clear existing properties
    await Property.deleteMany({});

    // Insert seed data
    await Property.insertMany(seedProperties);

    console.log("Database seeded successfully!");
    console.log(`Added ${seedProperties.length} properties`);
  } catch (error) {
    console.error("Error seeding database:", error);
  } finally {
    await mongoose.connection.close();
  }
}

// Run seeder if called directly
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
