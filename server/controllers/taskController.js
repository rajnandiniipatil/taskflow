const mongoose = require('mongoose');
const Task = require('../models/Task');

const STATUSES = ['Pending', 'In Progress', 'Completed'];
const PRIORITIES = ['Low', 'Medium', 'High'];

// Set the status code and throw; the error middleware sends the response
const fail = (res, code, message) => {
  res.status(code);
  throw new Error(message);
};

// Escape regex special characters so user input is treated as plain text
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Validate the body and return ONLY the fields we allow.
// isUpdate = true means every field is optional (partial update).
const validateTaskInput = (body, res, isUpdate = false) => {
  const data = {};

  if (!isUpdate || body.title !== undefined) {
    if (typeof body.title !== 'string' || !body.title.trim()) {
      fail(res, 400, 'Title is required');
    }
    if (body.title.trim().length > 100) {
      fail(res, 400, 'Title cannot exceed 100 characters');
    }
    data.title = body.title.trim();
  }

  if (body.description !== undefined) {
    if (body.description !== null && typeof body.description !== 'string') {
      fail(res, 400, 'Description must be text');
    }
    if (body.description && body.description.length > 500) {
      fail(res, 400, 'Description cannot exceed 500 characters');
    }
    data.description = (body.description || '').trim();
  }

  if (body.status !== undefined) {
    if (!STATUSES.includes(body.status)) {
      fail(res, 400, 'Status must be Pending, In Progress or Completed');
    }
    data.status = body.status;
  }

  if (body.priority !== undefined) {
    if (!PRIORITIES.includes(body.priority)) {
      fail(res, 400, 'Priority must be Low, Medium or High');
    }
    data.priority = body.priority;
  }

  if (body.dueDate !== undefined) {
    if (body.dueDate === null || body.dueDate === '') {
      data.dueDate = null; // clears the due date
    } else {
      const date = new Date(body.dueDate);
      if (Number.isNaN(date.getTime())) fail(res, 400, 'Due date is invalid');
      data.dueDate = date;
    }
  }

  return data;
};

// GET /api/tasks?search=&status=&priority=
const getTasks = async (req, res, next) => {
  try {
    const { search, status, priority } = req.query;
    const filter = { user: req.user._id }; // ownership rule

    // typeof checks stop query-string tricks like ?status[$ne]=x
    if (search !== undefined) {
      if (typeof search !== 'string') fail(res, 400, 'Invalid search value');
      if (search.trim()) filter.title = { $regex: escapeRegex(search.trim()), $options: 'i' };
    }
    if (status) {
      if (!STATUSES.includes(status)) fail(res, 400, 'Invalid status filter');
      filter.status = status;
    }
    if (priority) {
      if (!PRIORITIES.includes(priority)) fail(res, 400, 'Invalid priority filter');
      filter.priority = priority;
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ count: tasks.length, tasks });
  } catch (error) {
    next(error);
  }
};

// GET /api/tasks/stats
const getStats = async (req, res, next) => {
  try {
    const owner = { user: req.user._id };

    const [total, pending, inProgress, completed, recentTasks] = await Promise.all([
      Task.countDocuments(owner),
      Task.countDocuments({ ...owner, status: 'Pending' }),
      Task.countDocuments({ ...owner, status: 'In Progress' }),
      Task.countDocuments({ ...owner, status: 'Completed' }),
      Task.find(owner).sort({ createdAt: -1 }).limit(5),
    ]);

    res.status(200).json({ total, pending, inProgress, completed, recentTasks });
  } catch (error) {
    next(error);
  }
};

// POST /api/tasks
const createTask = async (req, res, next) => {
  try {
    const data = validateTaskInput(req.body, res);
    const task = await Task.create({ ...data, user: req.user._id });
    res.status(201).json({ task });
  } catch (error) {
    next(error);
  }
};

// PUT /api/tasks/:id
const updateTask = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) fail(res, 400, 'Invalid ID format');
    const data = validateTaskInput(req.body, res, true);

    // Match BOTH the id and the owner. Someone else's task looks "not found".
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) fail(res, 404, 'Task not found');

    task.set(data);
    await task.save(); // runs schema validators and updates updatedAt

    res.status(200).json({ task });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/tasks/:id
const deleteTask = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) fail(res, 400, 'Invalid ID format');
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) fail(res, 404, 'Task not found');

    res.status(200).json({ message: 'Task deleted successfully', id: task._id });
  } catch (error) {
    next(error);
  }
};

module.exports = { getTasks, getStats, createTask, updateTask, deleteTask };