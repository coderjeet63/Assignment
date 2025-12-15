const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');

const taskController = require('../controllers/taskController');



const { getTasks, createTask, updateTask, deleteTask } = taskController;

router.get('/', authMiddleware, getTasks);
router.post('/', authMiddleware, createTask);
router.put('/:id', authMiddleware, updateTask);
router.delete('/:id', authMiddleware, deleteTask);

module.exports = router;