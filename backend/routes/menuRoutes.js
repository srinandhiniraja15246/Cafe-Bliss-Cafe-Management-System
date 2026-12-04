
const express = require("express");
const router = express.Router();

const {
    addMenuItem,
    getMenuItems,
    getMenuItem,
    updateMenuItem,
    deleteMenuItem
} = require("../controllers/menuController");

const { protect } = require("../middleware/authMiddleware");

// ADMIN ACCESS MIDDLEWARE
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

// GET ALL MENU ITEMS
router.get("/", getMenuItems);

// GET SINGLE MENU ITEM
router.get("/:id", getMenuItem);

// ADD MENU ITEM
router.post("/", protect, adminOnly, addMenuItem);

// UPDATE MENU ITEM
router.put("/:id", protect, adminOnly, updateMenuItem);

// DELETE MENU ITEM
router.delete("/:id", protect, adminOnly, deleteMenuItem);

module.exports = router;


