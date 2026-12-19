const express = require('express');
const {
  getTasks,
  getStats,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect); // every task route requires a valid JWT

router.get('/stats', getStats); // MUST be before '/:id'
router.route('/').get(getTasks).post(createTask);
router.route('/:id').put(updateTask).delete(deleteTask);

module.exports = router;