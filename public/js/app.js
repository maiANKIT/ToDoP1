const BASE_URL = "https://todo-pf9u.onrender.com/api/v1";

const todosDiv = document.getElementById("todos");

async function loadTodos() {

    try {

        const response = await fetch(
            `${BASE_URL}/getTodos`
        );

        const result = await response.json();

        displayTodos(result.data);

    }
    catch (error) {

        console.log(error);

        todosDiv.innerHTML = `
            <div class="empty-state">
                <h2>Something went wrong</h2>
                <p>Unable to fetch tasks.</p>
            </div>
        `;
    }
}

function displayTodos(todos) {

    const totalTasks =
        document.getElementById("totalTasks");

    if (totalTasks) {
        totalTasks.textContent = todos.length;
    }

    if (todos.length === 0) {

        todosDiv.innerHTML = `
            <div class="empty-state">
                <h2>No Tasks Found</h2>
                <p>Create your first task.</p>
            </div>
        `;

        return;
    }

    todosDiv.innerHTML = '';

    todos.forEach(todo => {

        todosDiv.innerHTML += `

        <div class="card">

            <h3>${todo.title}</h3>

            <p>${todo.description}</p>

            <div class="actions">

                <button
                onclick="window.location.href='edit.html?id=${todo._id}'">
                    Edit
                </button>

                <button
                onclick="deleteTodo('${todo._id}')">
                    Delete
                </button>

            </div>

        </div>

        `;
    });
}

async function deleteTodo(id) {

    const ok =
        confirm("Delete this task?");

    if (!ok) return;

    try {

        await fetch(
            `${BASE_URL}/deleteTodo/${id}`,
            {
                method: "DELETE"
            }
        );

        loadTodos();

    }
    catch (error) {

        console.log(error);
    }
}

loadTodos();