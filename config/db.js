const mongoose = require('mongoose');
const dns = require('dns');

dns.setServers([
    '1.1.1.1',
    '8.8.8.8',
]);

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("Connect to DB");
    } catch (err) {
        console.error("DB connection failed:", err);
    }
}

module.exports = connectDB;