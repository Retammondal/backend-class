const todos = document.getElementById("todos")

// Function which will take todos from backend
async function getTodos() {
    try {
        const response = await fetch("http://localhost:5000/todos/", {method : "GET"});    // Bydefault method=GET
        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }
        const data = await response.json();

        renderTodo(data.data)
    } catch (error) {
        console.log(error.message);
    }
}
getTodos();

// CORS (Cross-Origin Resource Sharing) occurs when your frontend requests data from a different origin and the backend doesn't provide the required CORS permissions.

// For example:

// Frontend: http://localhost:5173
// Backend: http://localhost:6000
// Different ports mean different origins.

async function renderTodo(data) {
    let ul = document.createElement("ul");
    data.forEach(todo => {
        let li = document.createElement("li");
        let p = document.createElement("p");

        li.textContent = todo.title;
        p.textContent = todo.description

        ul.append(li,p)
    });
    todos.append(ul)
}