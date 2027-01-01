// ----------------------------------------------------------------------------------------------------
// src/model/user.model.js - User Model (Data Schema & Database Entity Blueprint)
// ----------------------------------------------------------------------------------------------------
// In MVC, the Model layer defines the shape of your data and talks directly to the database
// (e.g., MongoDB via Mongoose, or PostgreSQL via Prisma/Sequelize).
//
// Planned User Entity Structure (from your MVC notes):
//   - name  : String
//   - email : String (unique)
//   - age   : Number
//   - role  : "seller" | "user" | "admin"  (enum)
//
// 💡 Future Mongoose Example (once MongoDB is connected):
/*
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:  { type: String, required: true },
    email: { type: String, required: true, unique: true },
    age:   { type: Number },
    role:  { type: String, enum: ["seller", "user", "admin"], default: "user" }
}, { timestamps: true });

export default mongoose.model("User", userSchema);
*/


