
const express = require("express");
const app = express();
const cors = require("cors");
const pool = require("./db");

// Middleware
app.use(cors());
app.use(express.json()); // req.body


// Routes //

// 1. Create a Todo (POST)
app.post("/todos", async (req, res) => {
    try {
        const { description } = req.body;

        if (!description) {
            return res.status(400).json({
                message: "Description is required"
            });
        }

        const newTodo = await pool.query(
            "INSERT INTO todo (description) VALUES($1) RETURNING *",
            [description]
        );

        res.status(201).json(newTodo.rows[0]);

    } catch (err) {
        console.error(err.message);
        res.status(500).json({
            message: "Server Error"
        });
    }
});


// 2. Get All Todos (GET)
app.get("/todos", async (req, res) => {
    try {
        const allTodos = await pool.query(
            "SELECT * FROM todo ORDER BY todo_id ASC"
        );

        res.json(allTodos.rows);

    } catch (err) {
        console.error(err.message);
        res.status(500).json({
            message: "Server Error"
        });
    }
});


// 3. Get a Single Todo (GET by ID)
app.get("/todos/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const todo = await pool.query(
            "SELECT * FROM todo WHERE todo_id = $1",
            [id]
        );

        if (todo.rows.length === 0) {
            return res.status(404).json({
                message: "Todo not found"
            });
        }

        res.json(todo.rows[0]);

    } catch (err) {
        console.error(err.message);
        res.status(500).json({
            message: "Server Error"
        });
    }
});


// 4. Update a Todo (PUT)
app.put("/todos/:id", async (req, res) => {
  console.log("Request Body:", req.body);
    try {
        const { id } = req.params;
        const { description } = req.body;

        if (!description) {
            return res.status(400).json({
                message: "Description is required"
            });
        }

        const updateTodo = await pool.query(
            "UPDATE todo SET description = $1 WHERE todo_id = $2 RETURNING *",
            [description, id]
        );

        if (updateTodo.rows.length === 0) {
            return res.status(404).json({
                message: "Todo not found"
            });
        }

        res.json(updateTodo.rows[0]);

    } catch (err) {
        console.error(err.message);
        res.status(500).json({
            message: "Server Error"
        });
    }
});


// 5. Delete a Todo (DELETE)
app.delete("/todos/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const deleteTodo = await pool.query(
            "DELETE FROM todo WHERE todo_id = $1 RETURNING *",
            [id]
        );

        if (deleteTodo.rows.length === 0) {
            return res.status(404).json({
                message: "Todo not found"
            });
        }

        res.json({
            message: "Todo deleted successfully",
            todo: deleteTodo.rows[0]
        });

    } catch (err) {
        console.error(err.message);
        res.status(500).json({
            message: "Server Error"
        });
    }
});


// Start Server
app.listen(5000, () => {
    console.log("Server has started on port 5000");
});
