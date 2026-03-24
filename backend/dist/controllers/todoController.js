"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTodo = exports.updateTodo = exports.createTodo = exports.getTodos = void 0;
const todoModel_1 = __importDefault(require("../models/todoModel"));
// @desc    Get all todos for logged in user
// @route   GET /api/todos
// @access  Private
const getTodos = async (req, res) => {
    const todos = await todoModel_1.default.find({ user: req.user._id });
    res.json(todos);
};
exports.getTodos = getTodos;
// @desc    Create a new todo
// @route   POST /api/todos
// @access  Private
const createTodo = async (req, res) => {
    const { title, description, priority, dueDate } = req.body;
    if (!title) {
        res.status(400);
        throw new Error('Title is required');
    }
    const todo = new todoModel_1.default({
        user: req.user._id,
        title,
        description,
        priority,
        dueDate,
    });
    const createdTodo = await todo.save();
    res.status(201).json(createdTodo);
};
exports.createTodo = createTodo;
// @desc    Update a todo
// @route   PUT /api/todos/:id
// @access  Private
const updateTodo = async (req, res) => {
    const { title, description, isCompleted, priority, dueDate } = req.body;
    const todo = await todoModel_1.default.findById(req.params.id);
    if (todo) {
        if (todo.user.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error('User not authorized');
        }
        todo.title = title || todo.title;
        todo.description = description !== undefined ? description : todo.description;
        todo.isCompleted = isCompleted !== undefined ? isCompleted : todo.isCompleted;
        todo.priority = priority || todo.priority;
        todo.dueDate = dueDate || todo.dueDate;
        const updatedTodo = await todo.save();
        res.json(updatedTodo);
    }
    else {
        res.status(404);
        throw new Error('Todo not found');
    }
};
exports.updateTodo = updateTodo;
// @desc    Delete a todo
// @route   DELETE /api/todos/:id
// @access  Private
const deleteTodo = async (req, res) => {
    const todo = await todoModel_1.default.findById(req.params.id);
    if (todo) {
        if (todo.user.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error('User not authorized');
        }
        await todo.deleteOne();
        res.json({ message: 'Todo removed' });
    }
    else {
        res.status(404);
        throw new Error('Todo not found');
    }
};
exports.deleteTodo = deleteTodo;
