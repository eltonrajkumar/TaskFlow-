const Task = require('../models/Task');
const fields = ['title', 'description', 'priority', 'status', 'dueDate'];
exports.list = async (req, res, next) => {
  try {
    const { status, priority, search, sort = 'createdAt' } = req.query;
    const filter = { user: req.user._id };
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (search) filter.title = { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
    const allowedSort = ['createdAt', 'dueDate', 'priority', 'title'];
    const tasks = await Task.find(filter).sort({ [allowedSort.includes(sort) ? sort : 'createdAt']: sort === 'dueDate' ? 1 : -1 });
    res.json({ tasks });
  } catch (err) { next(err); }
};
exports.create = async (req, res, next) => {
  try {
    if (!req.body.title?.trim()) return res.status(400).json({ message: 'Task title is required' });
    const data = Object.fromEntries(fields.filter(k => req.body[k] !== undefined).map(k => [k, req.body[k]]));
    const task = await Task.create({ ...data, title: data.title.trim(), user: req.user._id });
    res.status(201).json({ task });
  } catch (err) { next(err); }
};
exports.update = async (req, res, next) => {
  try {
    const data = Object.fromEntries(fields.filter(k => req.body[k] !== undefined).map(k => [k, req.body[k]]));
    const task = await Task.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, data, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ task });
  } catch (err) { next(err); }
};
exports.remove = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch (err) { next(err); }
};
exports.stats = async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.user._id });
    const counts = { total: tasks.length, todo: 0, inProgress: 0, completed: 0, highPriority: 0 };
    tasks.forEach(t => {
      if (t.status === 'Todo') counts.todo++;
      if (t.status === 'In Progress') counts.inProgress++;
      if (t.status === 'Completed') counts.completed++;
      if (t.priority === 'High') counts.highPriority++;
    });
    counts.completion = counts.total ? Math.round(counts.completed / counts.total * 100) : 0;
    res.json({ stats: counts });
  } catch (err) { next(err); }
};
