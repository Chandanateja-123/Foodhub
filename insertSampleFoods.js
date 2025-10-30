import mongoose from "mongoose";
import dotenv from "dotenv";
import FoodItem from "./models/FoodItem.js";

dotenv.config();

const foods = [
  { name: "Margherita Pizza", price: 299, category: "Pizza" },
  { name: "Veg Burger", price: 149, category: "Burger" },
  { name: "Pasta Alfredo", price: 199, category: "Pasta" },
  { name: "French Fries", price: 99, category: "Snacks" }
];

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    await FoodItem.insertMany(foods);
    console.log("✅ Sample foods inserted!");
    mongoose.connection.close();
  })
  .catch((err) => console.log(err));
