import { MongoClient, ServerApiVersion } from "mongodb";

// Define your collection names
export const collections = {
  MenuItems: "menuitems",
};

let client;

async function getClient() {
  const uri = process.env.MONGODB_URI;
  const dbname = process.env.DBNAME;

  if (!uri) throw new Error("Please define MONGODB_URI in environment variables");
  if (!dbname) throw new Error("Please define DBNAME in environment variables");

  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      },
    });
    global._mongoClientPromise = client.connect().catch((err) => {
      global._mongoClientPromise = null;
      throw err;
    });
  }
  return { connectedClient: await global._mongoClientPromise, dbname };
}

// dbConnect function
export async function dbConnect(collectionName) {
  const { connectedClient, dbname } = await getClient();
  return connectedClient.db(dbname).collection(collectionName);
}
