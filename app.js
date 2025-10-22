const express = require("express");
const app = express();

app.use(express.json()); // Enable JSON body parsing


let todos = [
  { id: 1, task: "Learn Express", completed: false },
  { id: 2, task: "Build Todo API", completed: true },
  { id: 3, task: "Test CRUD routes", completed: false }
];


app.post("/todos", (req, res) => {
  const { task, completed = false } = req.body;

  // Validation: ensure task field is provided
  if (!task || typeof task !== "string" || task.trim() === "") {
    return res.status(400).json({ error: "Task field is required" });
  }

  const newTodo = {
    id: todos.length ? todos[todos.length - 1].id + 1 : 1,
    task: task.trim(),
    completed
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
});


app.get("/todos", (req, res) => {
  res.json(todos);
});

app.get("/todos/active", (req, res) => {
  const activeTodos = todos.filter(t => !t.completed);
  res.json(activeTodos);
});

app.get("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);

  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }

  res.json(todo);
});



app.put("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);

  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }

  const { task, completed } = req.body;

  
  if (task && (typeof task !== "string" || task.trim() === "")) {
    return res.status(400).json({ error: "Task must be a non-empty string" });
  }

  if (task) todo.task = task.trim();
  if (typeof completed === "boolean") todo.completed = completed;

  res.json({ message: "Todo updated", todo });
});

app.delete("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = todos.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Todo not found" });
  }

  todos.splice(index, 1);
  res.json({ message: "Todo deleted successfully" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log( 'Server running on port ${PORT}'));