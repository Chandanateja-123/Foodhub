import mongoose from "mongoose";
const uri = "mongodb+srv://root:Lavanya123@cluster0.5mmcfx1.mongodb.net/foodiehub?retryWrites=true&w=majority&appName=Cluster0";
async function deleteUnknownOrders() {
  try {
    console.log("🔄 Connecting to MongoDB Atlas...");
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ Connected to MongoDB Atlas successfully!");

    // Your schema
    const OrderSchema = new mongoose.Schema({
      customerName: String,
      items: Array,
      totalAmount: Number,
    });

    const Order = mongoose.model("Order", OrderSchema, "orders");

    const result = await Order.deleteMany({ customerName: "unknown" });
    console.log(`🗑️ Deleted ${result.deletedCount} unknown orders`);

    await mongoose.disconnect();
    console.log("✅ Disconnected successfully");
  } catch (err) {
    console.error("❌ Error:", err);
  }
}

deleteUnknownOrders();
