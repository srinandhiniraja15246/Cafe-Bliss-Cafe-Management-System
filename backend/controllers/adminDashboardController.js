const Order = require("../models/Order");

// GET ADMIN DASHBOARD STATISTICS
const getDashboardStats = async (req, res) => {
    try {
        const totalOrders = await Order.countDocuments();

        const pendingOrders = await Order.countDocuments({
            status: "Placed"
        });

        const preparingOrders = await Order.countDocuments({
            status: "Preparing"
        });

        const readyOrders = await Order.countDocuments({
            status: "Ready"
        });

        const deliveredOrders = await Order.countDocuments({
            status: "Delivered"
        });

        const cancelledOrders = await Order.countDocuments({
            status: "Cancelled"
        });

        const revenueResult = await Order.aggregate([
            {
                $match: {
                    status: "Delivered"
                }
            },
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: "$totalAmount" }
                }
            }
        ]);

        const totalRevenue = revenueResult.length > 0
            ? revenueResult[0].totalRevenue
            : 0;

        res.status(200).json({
            success: true,
            statistics: {
                totalOrders,
                totalRevenue,
                pendingOrders,
                preparingOrders,
                readyOrders,
                deliveredOrders,
                cancelledOrders
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { getDashboardStats };
