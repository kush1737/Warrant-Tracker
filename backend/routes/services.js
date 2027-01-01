const router = require("express").Router();
const Service = require("../models/Services");
const Product = require("../models/Product");
const requireAuth = require("../middleware/auth");

// every service route needs a logged-in user
router.use(requireAuth);

// does this product belong to the logged-in user?
const ownsProduct = (productId, userId) => Product.findOne({ _id: productId, owner: userId });

// find a service record only if its product belongs to the logged-in user
async function ownedService(id, userId) {
  const service = await Service.findById(id);
  if (!service) return null;
  return (await ownsProduct(service.product, userId)) ? service : null;
}

// ALL service records of the logged-in user (used by the Services page)
router.get("/", async (req, res) => {
  const products = await Product.find({ owner: req.userId }).select("_id");
  const services = await Service.find({ product: { $in: products.map((p) => p._id) } })
    .sort({ serviceDate: -1 })
    .populate("product", "productName");
  res.json(services);
});

// service records of one product
router.get("/product/:productId", async (req, res) => {
  if (!(await ownsProduct(req.params.productId, req.userId)))
    return res.status(404).json({ error: "Product not found" });
  const services = await Service.find({ product: req.params.productId }).sort({ serviceDate: -1 });
  res.json(services);
});

// add a service record
router.post("/", async (req, res) => {
  try {
    if (!(await ownsProduct(req.body.product, req.userId)))
      return res.status(404).json({ error: "Product not found" });
    const service = await Service.create(req.body);
    res.status(201).json(service);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put("/:id", async (req, res) => {
  const service = await ownedService(req.params.id, req.userId);
  if (!service) return res.status(404).json({ error: "Service not found" });
  const { product, ...changes } = req.body;          // a record cannot be moved to another product
  res.json(await Service.findByIdAndUpdate(req.params.id, changes, { new: true }));
});

router.delete("/:id", async (req, res) => {
  const service = await ownedService(req.params.id, req.userId);
  if (!service) return res.status(404).json({ error: "Service not found" });
  await Service.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
