"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const todoController_1 = require("../controllers/todoController");
const authMiddleware_1 = require("../middlewares/authMiddleware");
const router = (0, express_1.Router)();
router.route('/').get(authMiddleware_1.protect, todoController_1.getTodos).post(authMiddleware_1.protect, todoController_1.createTodo);
router
    .route('/:id')
    .put(authMiddleware_1.protect, todoController_1.updateTodo)
    .delete(authMiddleware_1.protect, todoController_1.deleteTodo);
exports.default = router;
