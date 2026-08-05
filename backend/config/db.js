import mongoose from 'mongoose';

/**
 * Establishes connection to MongoDB database.
 * Mongoose pools connections automatically for high performance.
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.log(`💡 Mentorship Tip: Ensure local MongoDB service is running or set a valid MONGODB_URI in backend/.env for MongoDB Atlas.`);
    // Don't kill process immediately in dev so app can start with informative logs
  }
};

export default connectDB;
