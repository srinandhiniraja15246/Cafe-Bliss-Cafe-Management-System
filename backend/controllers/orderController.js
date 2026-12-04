
const Order = require("../models/Order");
const Menu = require("../models/Menu");

// PLACE CUSTOMER ORDER
const createOrder = async (req, res) => {
    try {
        const { items, paymentMethod } = req.body;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please add items to your order"
            });
        }

        const orderItems = [];
        let totalAmount = 0;

        for (const item of items) {
            const { menuItem, quantity } = item;

            if (!menuItem || !Number.isInteger(quantity) || quantity < 1) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid menu item or quantity"
                });
            }

            const menu = await Menu.findById(menuItem);

            if (!menu || !menu.available) {
                return res.status(404).json({
                    success: false,
                    message: "Menu item not found or unavailable"
                });
            }

            const subtotal = menu.price * quantity;
            totalAmount += subtotal;

            orderItems.push({
                menuItem: menu._id,
                name: menu.name,
                price: menu.price,
                quantity,
                subtotal
            });
        }

        const order = await Order.create({
            user: req.user.id,
            items: orderItems,
            totalAmount,
            paymentMethod: paymentMethod || "Cash"
        });

        res.status(201).json({
            success: true,
            message: "Order placed successfully",
            order
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET CUSTOMER ORDERS
const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: orders.length,
            orders
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET SINGLE ORDER
const getOrderById = async (req, res) => {
    try {
        const order = await Order.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        res.status(200).json({
            success: true,
            order
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// CANCEL CUSTOMER ORDER
const cancelOrder = async (req, res) => {
    try {
        const order = await Order.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        if (order.status !== "Placed") {
            return res.status(400).json({
                success: false,
                message: "Only placed orders can be cancelled"
            });
        }

        order.status = "Cancelled";
        await order.save();

        res.status(200).json({
            success: true,
            message: "Order cancelled successfully",
            order
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    createOrder,
    getMyOrders,
    getOrderById,
    cancelOrder
};
