import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => {
    console.log(`MongoDB connection error: ${err}`);
    process.exit(1);
  });


const menuItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ["Appetizer", "Main Course", "Dessert", "Beverage"],
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Text index for search
menuItemSchema.index({ name: "text" });

const MenuItem = mongoose.model("MenuItem", menuItemSchema);



const orderSchema = new mongoose.Schema(
  {
    items: [
      {
        menuItem: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "MenuItem",
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
        },
      },
    ],
    status: {
      type: String,
      enum: ["Pending", "Preparing", "Completed"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);



// Get menu (with search)
app.get("/api/menu", async (req, res) => {
  const { q } = req.query;

  const filter = q
    ? { $text: { $search: q } }
    : {};

  const menu = await MenuItem.find(filter);
  res.json(menu);
});

// Create menu item
app.post("/api/menu", async (req, res) => {
  const item = await MenuItem.create(req.body);
  res.status(201).json(item);
});

// Update menu item
app.put("/api/menu/:id", async (req, res) => {
  const item = await MenuItem.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(item);
});

// Delete menu item
app.delete("/api/menu/:id", async (req, res) => {
  await MenuItem.findByIdAndDelete(req.params.id);
  res.json({ message: "Menu item deleted" });
});

// Toggle availability
app.patch("/api/menu/:id/availability", async (req, res) => {
  const item = await MenuItem.findById(req.params.id);
  item.isAvailable = !item.isAvailable;
  await item.save();
  res.json(item);
});



// Get orders 
app.get("/api/orders", async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = 5;
  const skip = (page - 1) * limit;

  const orders = await Order.find()
    .skip(skip)
    .limit(limit)
    .populate("items.menuItem");

  res.json(orders);
});

// Update order status
app.patch("/api/orders/:id", async (req, res) => {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(order);
});


// Top sellers
app.get("/api/analytics/top-sellers", async (req, res) => {
  const result = await Order.aggregate([
    { $unwind: "$items" },
    {
      $group: {
        _id: "$items.menuItem",
        totalQty: { $sum: "$items.quantity" },
      },
    },
    { $sort: { totalQty: -1 } },
    { $limit: 5 },
  ]);

  res.json(result);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
