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

    // Delete many documents
    const query = { address: /^S/ };
    const result = await collection.deleteMany(query);
    console.log(`${result.deletedCount} document(s) was/were deleted.`);

  } finally {
    // Ensures that the client will close when you finish/error
    await client.close();
  }
}
run().catch(console.dir);