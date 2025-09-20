// backend/seedAdmin.js
import bcrypt from "bcryptjs";
import User from "./models/User.js";

const seedAdmin = async () => {
  try {
    // Check if admin already exists
    const adminExists = await User.findOne({ role: "admin" });
    
    if (!adminExists && process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
      const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12);
      
      await User.create({
        username: process.env.ADMIN_USERNAME || "Admin",
        email: process.env.ADMIN_EMAIL,
        password: hashedPassword,
        role: "admin",
      });
      
      console.log("✅ Admin user created successfully");
    } else if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
      console.warn("⚠️  Admin credentials not found in environment variables");
    } else {
      console.log("⚡ Admin user already exists");
    }
  } catch (err) {
    console.error("❌ Error creating admin user:", err.message);
  }
};

export default seedAdmin;