import productModel from "../models/product.model.js";
import userModel from "../models/user.model.js";
import categoryModel from "../models/category.model.js";

const searchProduct = async (req, res) => {
  const { query } = req.query;
  try {
    if (!query) {
      return res
        .status(400)
        .json({ success: false, message: "Query parameter is required" });
    }
    console.log("Search query:", query);
const products = await productModel.find({
  isActive: true,
  $or: [
    { name: { $regex: query, $options: "i" } },
    { sku: { $regex: query, $options: "i" } },
    { slug: { $regex: query, $options: "i" } }
  ]
});
   return res.status(200).json({
  success: true,
  total: products.length,
  products
});
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};

export { searchProduct };
