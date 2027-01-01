const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
 owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },  
  productName: { type: String, required: true },
  brand: String,
  category: String,
  modelNumber: String,
  serialNumber: String,
  purchasePrice: Number,
  purchaseDate: { type: Date, required: true },
  seller: String,
  invoiceNumber: String,
  warrantyMonths: { type: Number, default: 12 },   // e.g. 12 = 1 year
  returnDays: { type: Number, default: 7 },
  billFilePath: String,
  extractionMethod: { type: String, enum: ["AI", "Manual"], default: "Manual" },
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);