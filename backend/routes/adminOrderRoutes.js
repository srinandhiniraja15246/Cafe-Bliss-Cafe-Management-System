
const express = require("express");
const router = express.Router();

const {
    getAllOrders,
    updateOrderStatus
} = require("../controllers/adminOrderController");

const { protect } = require("../middleware/authMiddleware");

// ADMIN ROLE CHECK
const adminOnly = (req, res, next) => {
    const userRole = String(req.user?.role || "").trim().toLowerCase();

    if (userRole !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Admin access required"
        });
    }

    next();
};

// GET ALL ORDERS
router.get("/", protect, adminOnly, getAllOrders);

// UPDATE ORDER STATUS
router.put("/:id/status", protect, adminOnly, updateOrderStatus);

module.exports = router;
