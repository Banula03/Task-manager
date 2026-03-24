import { Request, Response } from 'express';
import Todo from '../models/todoModel';

// @desc    Get all todos for logged in user
// @route   GET /api/todos
// @access  Private
export const getTodos = async (req: any, res: Response) => {
  const todos = await Todo.find({ user: req.user._id });
  res.json(todos);
};

// @desc    Create a new todo
// @route   POST /api/todos
// @access  Private
export const createTodo = async (req: any, res: Response) => {
  const { title, description, priority, category, dueDate } = req.body;

  if (!title) {
    res.status(400);
    throw new Error('Title is required');
  }

  const todo = new Todo({
    user: req.user._id,
    title,
    description,
    priority,
    category,
    dueDate,
  });

  const createdTodo = await todo.save();
  res.status(201).json(createdTodo);
};

// @desc    Update a todo
// @route   PUT /api/todos/:id
// @access  Private
export const updateTodo = async (req: any, res: Response) => {
  const { title, description, isCompleted, priority, category, dueDate } = req.body;

  const todo = await Todo.findById(req.params.id);

  if (todo) {
    if (todo.user.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error('User not authorized');
    }

    todo.title = title || todo.title;
    todo.description = description !== undefined ? description : todo.description;
    todo.isCompleted = isCompleted !== undefined ? isCompleted : todo.isCompleted;
    todo.priority = priority || todo.priority;
    todo.category = category || todo.category;
    todo.dueDate = dueDate || todo.dueDate;

    const updatedTodo = await todo.save();
    res.json(updatedTodo);
  } else {
    res.status(404);
    throw new Error('Todo not found');
  }
};

// @desc    Delete a todo
// @route   DELETE /api/todos/:id
// @access  Private
export const deleteTodo = async (req: any, res: Response) => {
  const todo = await Todo.findById(req.params.id);

  if (todo) {
    if (todo.user.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error('User not authorized');
    }

    await todo.deleteOne();
    res.json({ message: 'Todo removed' });
  } else {
    res.status(404);
    throw new Error('Todo not found');
  }
};
