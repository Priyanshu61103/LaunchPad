import { MongoClient } from "mongodb";

const dbName = "LaunchPad";
const password = "";
const url = `mongodb+srv://priyanshuparashar108:${password}@cluster0.rkiizre.mongodb.net/?appName=Cluster0`;
const client = new MongoClient(url);
async function dbConnection(){
   const connection = await client.connect(); 
   console.log(".....connected......");
   return connection.db(dbName);
}

export default dbConnection;