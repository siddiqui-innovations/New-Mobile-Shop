const Inventory = require('../models/Inventory');
const { escapeRegex } = require('../utils/validators');

const CATEGORY_TO_PUBLIC = {
  Mobile: 'Mobiles',
  Tablet: 'Tablets',
  Accessory: 'Accessories',
};

const PUBLIC_TO_DB_CATEGORY = {
  mobile: 'Mobile',
  mobiles: 'Mobile',
  tablet: 'Tablet',
  tablets: 'Tablet',
  accessory: 'Accessory',
  accessories: 'Accessory',
};

const toPublicCategory = (dbCategory) => CATEGORY_TO_PUBLIC[dbCategory] || 'Mobiles';

const toPublicProduct = (item) => ({
  id: String(item._id),
  category: toPublicCategory(item.category),
  condition: item.condition || 'New',
  status: item.status || '',
  brand: (item.companyName || '').trim() || 'Unity Mobiles',
  name: (item.modelName || '').trim() || 'Accessory',
  price: Number(item.price) || 0,
  stockQuantity: Number(item.quantity) || 0,
  inStock: (Number(item.quantity) || 0) > 0,
  updatedAt: item.updatedAt,
});

const PUBLIC_PROJECTION = '_id category condition status companyName modelName quantity price updatedAt';

// @desc    Public read-only product listing from live Inventory (no IMEIs or internal data)
// @route   GET /api/public/products
exports.getPublicProducts = async (req, res, next) => {
  try {
    const { search = '', category = '', condition = '' } = req.query;

    const query = { quantity: { $gt: 0 } };

    if (category && category !== 'All' && category !== 'All Categories') {
      const mapped = PUBLIC_TO_DB_CATEGORY[String(category).trim().toLowerCase()];
      if (!mapped) {
        return res.status(200).json({
          success: true,
          count: 0,
          categories: { Mobiles: 0, Tablets: 0, Accessories: 0 },
          data: [],
        });
      }
      query.category = mapped;
    }

    if (condition && condition !== 'All') {
      if (condition === 'New' || condition === 'Used') {
        query.condition = condition;
      }
    }

    if (typeof search === 'string' && search.trim()) {
      const escaped = escapeRegex(search.trim());
      query.$or = [
        { modelName: { $regex: escaped, $options: 'i' } },
        { companyName: { $regex: escaped, $options: 'i' } },
        { condition: { $regex: escaped, $options: 'i' } },
        { status: { $regex: escaped, $options: 'i' } },
      ];
    }

    const [items, categoryCounts] = await Promise.all([
      Inventory.find(query).select(PUBLIC_PROJECTION).sort({ updatedAt: -1 }).lean(),
      Inventory.aggregate([
        { $match: { quantity: { $gt: 0 } } },
        { $group: { _id: '$category', count: { $sum: 1 } } },
      ]),
    ]);

    const categories = { Mobiles: 0, Tablets: 0, Accessories: 0 };
    for (const row of categoryCounts) {
      const pubCat = toPublicCategory(row._id);
      if (Object.prototype.hasOwnProperty.call(categories, pubCat)) {
        categories[pubCat] = row.count;
      }
    }

    return res.status(200).json({
      success: true,
      count: items.length,
      categories,
      data: items.map(toPublicProduct),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Public read-only single product details
// @route   GET /api/public/products/:id
exports.getPublicProductById = async (req, res, next) => {
  try {
    const item = await Inventory.findOne({
      _id: req.params.id,
      quantity: { $gt: 0 },
    })
      .select(PUBLIC_PROJECTION)
      .lean();

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Product not found or currently out of stock.',
      });
    }

    return res.status(200).json({
      success: true,
      data: toPublicProduct(item),
    });
  } catch (error) {
    next(error);
  }
};
