import dns from "node:dns";
import mongoose from "mongoose";

// Connect to the MongoDB database

const connectDB = async () => {
    const rawUri = process.env.MONGODB_URI;
    if (!rawUri) {
        throw new Error("MONGODB_URI is not defined in environment variables");
    }

    const baseUri = rawUri.replace(/\/+$/, "");

    // Fallback to public DNS if the local resolver refuses SRV lookups (e.g. querySrv ECONNREFUSED on Windows/ISPs)
    if (baseUri.startsWith("mongodb+srv://")) {
        const host = new URL(baseUri).hostname;
        try {
            await dns.promises.resolveSrv(`_mongodb._tcp.${host}`);
        } catch (err) {
            if (err.code === "ECONNREFUSED" || err.code === "ETIMEOUT" || err.code === "ENOTFOUND") {
                dns.setServers(["8.8.8.8", "1.1.1.1"]);
                dns.promises.setServers(["8.8.8.8", "1.1.1.1"]);
            }
        }
    }

    mongoose.connection.on('connected', () => console.log('Database Connected'));

    await mongoose.connect(`${baseUri}/lms`);
};

export default connectDB;