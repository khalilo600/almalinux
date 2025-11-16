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

    // Create a collection
    database.createCollection("products", function(err, res) {
      if (err) throw err;
      console.log("Collection created!");
      client.close();
    });

  } finally {
    // Ensures that the client will close when you finish/error
    // client.close(); // Closed inside the callback for createCollection
  }
}
run().catch(console.dir);