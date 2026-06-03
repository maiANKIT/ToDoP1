const express = require('express');

const router = express.Router();

//import conroller
const {createToDo} = require('../controllers/createToDo');
const {getTodo, getTodoById} = require('../controllers/getToDo');
const {updateToDo} = require('../controllers/updateToDo');
const {deleteTodo} = require('../controllers/deleteToDo');

//define API routes
router.post('/createToDo', createToDo);
router.get('/getTodos', getTodo);
router.get('/getTodos/:id', getTodoById);
router.put('/updateTodo/:id', updateToDo);
router.delete('/deleteTodo/:id', deleteTodo);

module.exports = router;