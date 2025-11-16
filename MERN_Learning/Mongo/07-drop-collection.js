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

    // Drop a collection
    database.collection("customers").drop(function(err, delOK) {
      if (err) throw err;
      if (delOK) console.log("Collection deleted");
      client.close();
    });

  } finally {
    // Ensures that the client will close when you finish/error
    // client.close(); // Closed inside the callback for drop
  }
}
run().catch(console.dir);