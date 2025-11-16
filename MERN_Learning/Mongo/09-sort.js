const { MongoClient } = require('mongodb');

// Connection URI
const uri = 'mongodb://localhost:27017';

// Create a new MongoClient
const client = new MongoClient(uri);

async function run() {
  try {
    // Connect the client to the server
    await client.connect();

    // Establish and verify connection
    const database = client.db("mydatabase");
    const collection = database.collection("customers");

    // Sort documents
    const sort = { name: 1 }; // 1 for ascending, -1 for descending
    const cursor = collection.find({}).sort(sort);

    await cursor.forEach(console.dir);

  } finally {
    // Ensures that the client will close when you finish/error
    await client.close();
  }
}
run().catch(console.dir);