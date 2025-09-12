const express = require('express')
const Todo = require('../model/Todo')
const {verifyToken} = require('../middleware/Verify')

const router = express.Router()

router.post('/',verifyToken, async (req, res) => {
  try {
    const todo = await Todo.create(req.body)
    res.status(200).json(todo)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

router.get('/',verifyToken, async (req, res) => {
  try {
    const id = req.user.id
    const tasks = await Todo.find({user_id : id});
    res.status(200).json(tasks)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

router.put('/:id',verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Todo.findByIdAndUpdate(id,
      { $set: { "isDone": req.body.isDone } },
      { new: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task Not Found" });
    }
    const updated = await Todo.findById(id);
    res.status(200).json(updated)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

router.delete('/:id',verifyToken, async (req, res) => {
  try {
    const { id } = req.params
    const task = await Todo.findByIdAndDelete(id);
    if (!task) {
      res.status(404).json({ message: "Task not found" })
    }
    res.status(200).json(task)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router