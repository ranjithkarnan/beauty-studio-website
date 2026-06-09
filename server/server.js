import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const appointmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: String,
    service: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    message: String,
    status: { type: String, default: "new" }
  },
  { timestamps: true }
);

const inquirySchema = new mongoose.Schema(
  {
    name: String,
    phone: String,
    email: String,
    message: String,
    source: { type: String, default: "website" }
  },
  { timestamps: true }
);

const Appointment = mongoose.models.Appointment || mongoose.model("Appointment", appointmentSchema);
const Inquiry = mongoose.models.Inquiry || mongoose.model("Inquiry", inquirySchema);

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "Veloura Beauty Studio API" });
});

app.post("/api/appointments", async (req, res) => {
  try {
    const appointment = await Appointment.create(req.body);
    res.status(201).json({ message: "Appointment request received", appointment });
  } catch (error) {
    res.status(400).json({ message: "Invalid appointment request", error: error.message });
  }
});

app.get("/api/appointments", async (_req, res) => {
  const appointments = await Appointment.find().sort({ createdAt: -1 }).limit(100);
  res.json(appointments);
});

app.post("/api/inquiries", async (req, res) => {
  const inquiry = await Inquiry.create(req.body);
  res.status(201).json({ message: "Inquiry received", inquiry });
});

app.get("/api/gallery", (_req, res) => {
  res.json([
    { category: "Bridal Makeup", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=80" },
    { category: "Hair Styling", image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80" },
    { category: "Nail Art", image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80" }
  ]);
});

app.get("/api/blog", (_req, res) => {
  res.json([
    { title: "Bridal Skin Prep Timeline", category: "Bridal Beauty Guide" },
    { title: "Glossy Hair Care Rituals", category: "Hair Care Advice" },
    { title: "Long-Wear Makeup Essentials", category: "Makeup Tutorials" }
  ]);
});

async function start() {
  if (process.env.MONGODB_URI) {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected");
  } else {
    console.log("MONGODB_URI not set; API routes that write data require MongoDB.");
  }

  app.listen(port, () => console.log(`API running on http://localhost:${port}`));
}

start().catch((error) => {
  console.error(error);
  process.exit(1);
});
