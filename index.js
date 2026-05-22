const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());

// Allow JSON requests
app.use(express.json());

// Store tasks in array
let tasks = [];

// =========================
// GET ALL TASKS
// =========================

app.get('/api/tasks', async function (req, res) {
  try {
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to get tasks',
    });
  }
});

app.post('/api/tasks', async function (req, res) {
  try {
    const { text, category } = req.body;

    if (!text || text.trim() === '') {
      return res.status(400).json({
        message: 'Task text is required',
      });
    }

    // Create new task
    const newTask = {
      id: Date.now(),
      text: text,
      category: category || 'General',
      completed: false,
      timeLeft: 60,
    };

    // Add task to array
    tasks.push(newTask);

    // Success response
    res.status(201).json({
      message: 'Task created successfully',
      task: newTask,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to create task',
    });
  }
});

app.put('/api/tasks/:id', async function (req, res) {
  try {
    // Get ID from URL
    const id = parseInt(req.params.id);

    // Get body data
    const { text, completed, category } = req.body;

    // Find task
    const task = tasks.find(function (t) {
      return t.id === id;
    });

    // If task not found
    if (!task) {
      return res.status(404).json({
        message: 'Task not found',
      });
    }

    // Update task text
    if (text !== undefined) {
      task.text = text;
    }

    // Update completed status
    if (completed !== undefined) {
      task.completed = completed;
    }

    // Update category
    if (category !== undefined) {
      task.category = category;
    }

    // Success response
    res.status(200).json({
      message: 'Task updated successfully',
      task: task,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to update task',
    });
  }
});

// =========================
// DELETE TASK
// =========================

app.delete('/api/tasks/:id', async function (req, res) {
  try {
    // Get ID from URL
    const id = parseInt(req.params.id);

    // Find task
    const task = tasks.find(function (t) {
      return t.id === id;
    });

    // If task not found
    if (!task) {
      return res.status(404).json({
        message: 'Task not found',
      });
    }

    // Remove task
    tasks = tasks.filter(function (t) {
      return t.id !== id;
    });

    // Success response
    res.status(200).json({
      message: 'Task deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete task',
    });
  }
});

// =========================
// SERVER
// =========================

const PORT = 3000;

app.listen(PORT, function () {
  console.log(`Server running on port ${PORT}`);
});
