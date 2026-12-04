const express = require("express");
const router = express.Router();

const {
    getDashboardStats
} = require("../controllers/adminDashboardController");

const { protect } = require("../middleware/authMiddleware");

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

// GET DASHBOARD STATISTICS
router.get("/stats", protect, adminOnly, getDashboardStats);

module.exports = router;
