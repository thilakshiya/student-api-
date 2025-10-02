import { config } from "dotenv";
config(); // load .env
import app from "./app.js";
import { connectDB } from "./config/mongoose.js";
await connectDB(process.env.MONGO_URI);
app.listen(process.env.PORT, () =>
console.log(`🚀 Server running on http://localhost:${process.env.PORT}`)
);