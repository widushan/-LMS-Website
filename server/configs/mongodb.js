import dns from "node:dns";
import mongoose from "mongoose";

let connectionPromise = null;

// Connect to the MongoDB database (cached for serverless environments like Vercel)
const connectDB = async () => {
    if (mongoose.connection.readyState === 1) {
        return mongoose.connection;
    }

    if (connectionPromise) {
        return connectionPromise;
    }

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

    if (!mongoose.connection.listeners("connected").length) {
        mongoose.connection.on("connected", () => console.log("Database Connected"));
    }

    connectionPromise = mongoose
        .connect(`${baseUri}/lms`)
        .then((conn) => conn)
        .catch((err) => {
            connectionPromise = null;
            throw err;
        });

    return connectionPromise;
};

export default connectDB;
