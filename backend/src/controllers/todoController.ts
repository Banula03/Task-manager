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

    if (isCompleted === true && !todo.isCompleted) {
      todo.completedAt = new Date();
    } else if (isCompleted === false) {
      todo.completedAt = undefined;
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

// @desc    Get todo statistics
// @route   GET /api/todos/stats
// @access  Private
export const getTodoStats = async (req: any, res: Response) => {
  const userId = req.user._id;
  const todos = await Todo.find({ user: userId });

  // 1. Priority Distribution (Incomplete tasks)
  const incomplete = todos.filter(t => !t.isCompleted);
  const priorityStats = [
    { name: 'High', value: incomplete.filter(t => t.priority === 'High').length },
    { name: 'Medium', value: incomplete.filter(t => t.priority === 'Medium').length },
    { name: 'Low', value: incomplete.filter(t => t.priority === 'Low').length },
  ];

  // 2. Completion Trend (Last 7 days)
  const now = new Date();
  const trend = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    
    const count = todos.filter(t => {
      if (!t.isCompleted || !t.completedAt) return false;
      return t.completedAt.toISOString().split('T')[0] === dateStr;
    }).length;

    trend.push({ day: dateStr, count });
  }

  // 3. Streak Calculation
  const completedDates = [...new Set(todos
    .filter(t => t.isCompleted && t.completedAt)
    .map(t => t.completedAt!.toISOString().split('T')[0])
  )].sort().reverse();

  let streak = 0;
  if (completedDates.length > 0) {
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    
    let checkDate = completedDates[0] === today ? today : (completedDates[0] === yesterday ? yesterday : null);
    
    if (checkDate) {
      streak = 1;
      let currentIdx = completedDates.indexOf(checkDate);
      for (let i = currentIdx; i < completedDates.length - 1; i++) {
        const current = new Date(completedDates[i]);
        const next = new Date(completedDates[i + 1]);
        const diff = (current.getTime() - next.getTime()) / 86400000;
        
        if (diff === 1) {
          streak++;
        } else {
          break;
        }
      }
    }
  }

  res.json({
    priorityStats,
    trend,
    streak
  });
};
