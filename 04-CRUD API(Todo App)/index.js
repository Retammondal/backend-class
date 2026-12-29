// ----------------------------------------------------------------------------------------------------
// 09-express-crud-todo-api.js - Full REST CRUD Backend (To-Do App with File-Based JSON Persistence)
// ----------------------------------------------------------------------------------------------------
// CRUD Operations & Their Standard HTTP Methods:
//   - Create (Add new Data)         --> POST
//   - Read   (Retrieve Data)        --> GET
//   - Update (Modify Existing Data) --> PUT (Full Replace) & PATCH (Partial Update)
//   - Delete (Remove Data)          --> DELETE
//
// ====================================================================================================
// API Contract (To-Do App Backend)
// ====================================================================================================
// 1. Create Todo     : POST   /todos       --> Body: { title, description }
// 2. Read All Todos  : GET    /todos       --> Returns array of all todos
// 3. Read One Todo   : GET    /todos/:id   --> Returns single todo matching `:id`
// 4. Update Todo     : PATCH  /todos/:id   --> Body: any subset of { title, description, isCompleted }
// 5. Delete Todo     : DELETE /todos/:id   --> Removes todo matching `:id`

import express from "express";
import fs from "node:fs/promises";
import cors from "cors";

const app = express();
const PORT = 5000;                                      // 💡 Tip: Chrome/Firefox block port 6000
                                                        // (ERR_UNSAFE_PORT); use 5050/8000 for browsers!
const FILE_PATH = "todos.json";

// Parse incoming `application/json` request bodies into `req.body`
app.use(express.json());
app.use(cors())
// app.use(cors({
//     origin : [],
//     methods : []
// }))




// ====================================================================================================
// Part 1: Reusable File Persistence Helpers (Simulating a Database with `todos.json`)
// ====================================================================================================
// Keeping Read/Write file logic in helper functions prevents repeating the same `try/catch` block
// across every route handler (DRY Principle = Don't Repeat Yourself).

async function getTodosFromFile() {
    try {
        const raw = await fs.readFile(FILE_PATH, "utf-8");

        // 💡 Guard: If the file exists but is completely empty (""), JSON.parse("") throws a
        // SyntaxError instead of returning undefined — checking `raw.trim()` keeps it safe!
        return raw.trim() ? JSON.parse(raw) : [];
    } catch (error) {
        // `ENOENT` = Error NO ENTry (file does not exist yet on the very first run)
        if (error.code === "ENOENT") {
            await fs.writeFile(FILE_PATH, "[]");        // Auto-initialize with an empty JSON array
            return [];
        }
        throw error;                                    // Re-throw unexpected errors (e.g., bad JSON)
    }
}

async function saveTodosToFile(todos) {
    // Pretty-print with 2-space indentation so `todos.json` stays human-readable
    await fs.writeFile(FILE_PATH, JSON.stringify(todos, null, 2));
}


// ====================================================================================================
// Part 2: Health-Check / Home Route
// ====================================================================================================
app.get("/", (req, res) => {
    // ❌ Bug Fix: NEVER write `res.status = 201` (that overwrites the `res.status` function!).
    // ✅ Always call `res.status(201)` as a method and chain `.send()` / `.json()`.
    res.status(201).send("Hii");
});


// ====================================================================================================
// Part 3: CREATE Todo (`POST /todos`)
// ====================================================================================================
app.post("/todos", async (req, res) => {
    // 💡 Safe Destructuring (`req.body || {}`):
    // If the client sends NO body at all, `req.body` is `undefined` and destructuring it directly
    // crashes with a TypeError. Falling back to `{}` guarantees `title` & `description` safely
    // evaluate to `undefined` (similar to optional chaining: `req.body?.title`).
    const { title, description } = req.body || {};
    console.log({ title, description });

    // Input Validation: `.trim()` catches whitespace-only strings like `"   "` too!
    if (!title?.trim()) {
        return res.status(400).json({                   // 400 = Bad / Invalid Request
            success: false,
            message: "Title is required"
        });
    }
    if (!description?.trim()) {
        return res.status(400).json({
            success: false,
            message: "Description is required"
        });
    }

    // Build the new Todo object
    // - `crypto.randomUUID()`: Built-in Web Crypto global (Node v19+) -> generates unique IDs
    //   like "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d" (no `uuid` npm package needed!).
    // - `Date.now()`: Stores creation time as a Unix timestamp in milliseconds.
    const newTodo = {
        id: crypto.randomUUID(),
        title: title.trim(),
        description: description.trim(),
        isCompleted: false,
        createdAt: Date.now()
    };

    const todos = await getTodosFromFile();
    todos.push(newTodo);
    await saveTodosToFile(todos);

    res.status(201).json({                              // 201 = Created
        success: true,
        message: "Todo Created Successfully",
        data: newTodo
    });
});


// ====================================================================================================
// Part 4: READ All Todos (`GET /todos`) & READ Single Todo (`GET /todos/:id`)
// ====================================================================================================

// --- Get All Todos ---
app.get("/todos", async (req, res) => {
    const data = await getTodosFromFile();

    res.status(200).json({
        success: true,
        message: "Todos fetched successfully",
        data
    });
});

// --- Get Single Todo by ID ---
app.get("/todos/:id", async (req, res) => {
    const { id } = req.params;                          // UUIDs are strings -> no `Number()` needed!

    const todos = await getTodosFromFile();
    const todo = todos.find((item) => item.id === id);

    if (!todo) {
        return res.status(404).json({                   // 404 = Not Found
            success: false,
            message: "Todo Not Found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Todo fetched successfully",
        data: todo
    });
});


// ====================================================================================================
// Part 5: UPDATE Todo (`PATCH /todos/:id`)
// ====================================================================================================
// 💡 Why `PATCH` instead of `PUT` here?
//   - PUT   --> Replaces the ENTIRE resource (client must send every field, or missing fields reset).
//   - PATCH --> Partial update (client sends ONLY the fields they want to change, e.g., `isCompleted`).

app.patch("/todos/:id", async (req, res) => {
    const { id } = req.params;
    const { title, description, isCompleted } = req.body || {};

    const todos = await getTodosFromFile();
    const todo = todos.find((item) => item.id === id);

    if (!todo) {
        return res.status(404).json({
            success: false,
            message: "Todo Not Found"
        });
    }

    // Notice: `todo` is a direct object REFERENCE inside the `todos` array, so mutating its
    // properties here automatically updates the item inside `todos` before we save it back!
    if (title?.trim()) {
        todo.title = title.trim();
    }
    if (description?.trim()) {
        todo.description = description.trim();
    }
    // 💡 Why `typeof isCompleted === "boolean"` instead of `if (isCompleted)`?
    // Because `false` is falsy! `if (isCompleted)` would NEVER allow marking a completed todo back
    // to `false`, and would accidentally accept non-booleans like `"yes"` or `123`.
    if (typeof isCompleted === "boolean") {
        todo.isCompleted = isCompleted;
    }

    await saveTodosToFile(todos);

    res.status(200).json({
        success: true,
        message: "Todo Updated",
        data: todo
    });
});


// ====================================================================================================
// Part 6: DELETE Todo (`DELETE /todos/:id`)
// ====================================================================================================
app.delete("/todos/:id", async (req, res) => {
    const { id } = req.params;

    let todos = await getTodosFromFile();
    const todo = todos.find((item) => item.id === id);

    if (!todo) {
        return res.status(404).json({
            success: false,
            message: "Todo Not Found"
        });
    }

    // Keep every todo whose `id` does NOT match the deleted `id`
    // 💡 Always return a boolean condition from `.filter()` (cleaner than returning the object `t`)
    todos = todos.filter((t) => t.id !== id);

    await saveTodosToFile(todos);

    res.status(200).json({
        success: true,
        message: "Todo Deleted Successfully"
    });
});


// ====================================================================================================
// Part 7: Starting the Server
// ====================================================================================================
app.listen(PORT, () => {
    console.log("Server is running on port :", PORT);
});


// ====================================================================================================
// 💡 Quick Cheat Sheet: REST CRUD Mapping & Consistent API Response Shape
// ====================================================================================================
// Notice every route follows the SAME predictable JSON envelope: `{ success, message, data? }`.
// This makes frontend handling (`if (res.success) ...`) super clean and consistent!
/*
| Operation   | HTTP Method | Route       | Success Code | Error Codes | Purpose                      |
| :---        | :---        | :---        | :---         | :---        | :---                         |
| Create      | POST        | /todos      | 201 Created  | 400         | Validate & add a new todo    |
| Read (All)  | GET         | /todos      | 200 OK       | —           | Fetch all todos from file    |
| Read (One)  | GET         | /todos/:id  | 200 OK       | 404         | Fetch a single todo by UUID  |
| Update      | PATCH       | /todos/:id  | 200 OK       | 404         | Partially update todo fields |
| Replace     | PUT         | /todos/:id  | 200 OK       | 400 / 404   | Replace entire todo object   |
| Delete      | DELETE      | /todos/:id  | 200 OK       | 404         | Remove todo matching UUID    |
*/