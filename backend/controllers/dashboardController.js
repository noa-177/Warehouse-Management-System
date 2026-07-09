const pool = require("../config/db");

exports.getDashboard = async (req, res) => {
  try {
    const productsPromise = pool.query("SELECT COUNT(*) FROM products");
    const categoriesPromise = pool.query("SELECT COUNT(*) FROM categories");
    const suppliersPromise = pool.query("SELECT COUNT(*) FROM suppliers");
    const warehousesPromise = pool.query("SELECT COUNT(*) FROM warehouses");
    
    const lowStockPromise = pool.query(`
      SELECT COUNT(*) 
      FROM products 
      WHERE quantity <= minimum_stock
    `);

    const transactionsPromise = pool.query(`
      SELECT 
        p.product_name,
        t.transaction_type,
        t.quantity,
        t.created_at
      FROM transactions t
      JOIN products p ON t.product_id = p.id
      ORDER BY t.created_at DESC
      LIMIT 5
    `);

    const [
      productsRes,
      categoriesRes,
      suppliersRes,
      warehousesRes,
      lowStockRes,
      transactionsRes
    ] = await Promise.all([
      productsPromise,
      categoriesPromise,
      suppliersPromise,
      warehousesPromise,
      lowStockPromise,
      transactionsPromise
    ]);

    res.json({
      success: true,
      statistics: {
        totalProducts: Number(productsRes.rows[0].count),
        totalCategories: Number(categoriesRes.rows[0].count),
        totalSuppliers: Number(suppliersRes.rows[0].count),
        totalWarehouses: Number(warehousesRes.rows[0].count),
        lowStockProducts: Number(lowStockRes.rows[0].count)
      },
      recentTransactions: transactionsRes.rows
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Dashboard error"
    });
  }
};