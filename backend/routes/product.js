

const router = require("express").Router();
const Product = require("../models/Product");
const multer = require("multer");
const path = require("path");
const storage = multer.diskStorage({
  destination: path.join(__dirname, "../uploads/bills"),
  filename: (req, file, cb) => {
    const clean = file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_");
    cb(null, Date.now() + "-" + clean);          // e.g. 1790000000-bill.png
  },
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });
const requireAuth = require("../middleware/auth");

// CREATE PRODUCT
router.post("/", requireAuth, upload.single("billFile"), async (req, res) => {
  try {
    const product = await Product.create({
      ...req.body,
      owner: req.userId,
      billFilePath: req.file ? "uploads/bills/" + req.file.filename : null
    });

    res.status(201).json(product);

  } catch (err) {
    res.status(400).json({
      error: err.message
    });
  }
});

// GET ALL PRODUCTS OF LOGGED-IN USER
router.get("/", requireAuth, async (req, res) => {
  try {
    const { search, category, brand } = req.query;

    const filter = {
      owner: req.userId
    };

    // Category filter
    if (category) {
      filter.category = category;
    }

    // Brand filter
    if (brand) {
      filter.brand = brand;
    }

    // Search filter
    if (search) {
      filter.$or = [
        {
          productName: {
            $regex: search,
            $options: "i"
          }
        },
        {
          brand: {
            $regex: search,
            $options: "i"
          }
        },
        {
          seller: {
            $regex: search,
            $options: "i"
          }
        },
        {
          invoiceNumber: {
            $regex: search,
            $options: "i"
          }
        },
        {
          serialNumber: {
            $regex: search,
            $options: "i"
          }
        }
      ];
    }
    const products = await Product.find(filter)
      .sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

// GET ONE PRODUCT
router.get("/:id", requireAuth, async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: req.params.id,
      owner: req.userId
    });
    if (!product) {
      return res.status(404).json({
        error: "Product not found"
      });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

// UPDATE PRODUCT
router.put("/:id", requireAuth, upload.single("billFile"), async (req, res) => {
  try {
    const update = { ...req.body };
    delete update.owner;
    delete update._id;
    if (req.file) update.billFilePath = "uploads/bills/" + req.file.filename;

    const product = await Product.findOneAndUpdate(
      {
        _id: req.params.id,
        owner: req.userId
      },
      update,
      {
        new: true
      }
    );

    if (!product) {
      return res.status(404).json({
        error: "Product not found"
      });
    }

    res.json(product);

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});


// DELETE PRODUCT
router.delete("/:id", requireAuth, async (req, res) => {
  try {
    const result = await Product.findOneAndDelete({
      _id: req.params.id,
      owner: req.userId
    });

    if (!result) {
      return res.status(404).json({
        error: "Product not found"
      });
    }

    res.json({
      message: "Product deleted successfully"
    });

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});


module.exports = router;
