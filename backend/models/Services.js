const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  serviceDate: { type: Date, required: true },
  serviceType: { type: String, enum: ["Service", "Repair", "Replacement"], default: "Service" },
  description: String,
  cost: { type: Number, default: 0 },
});

module.exports = mongoose.model("Services", serviceSchema);