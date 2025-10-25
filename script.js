
// select DDOM elements
const input = document.getElementById("input-todo")
const addbtn = document.getElementById("add-btn")
const list = document.getElementById("todo-list")

// try to load saved todos from local storage(if any)
const saved = localStorage.getItem("todos");

const todos = saved ? JSON.parse(saved) : [];


function saveTodos() {
    // save current todos array to localstorage
    localStorage.setItem("todos", JSON.stringify(todos));
}


// create a dom node for a todo object and append it to the list
function createTodoNode(todo, index) {
    const li = document.createElement("li");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener("change", () => {
        todo.completed = checkbox.checked;
        // todo : visual feedback: strike through when completed
        textspan.style.textDecoration = todo.completed ? "line-through" : "";
        saveTodos();
    })

    const textspan = document.createElement("span");
    textspan.textContent = todo.text;
    textspan.style.margin = "0 8px";
    if (todo.completed) {
        textspan.style.textDecoration = "line-through";
    }


    // add double click event listener to edit todo

    textspan.addEventListener("dblclick", () => {
        const newText = prompt("Edit Todo", todo.text);
        if (newText !== null) {
            todo.text = newText.trim();
            textspan.textContent = todo.text;
            saveTodos();
        }
    })
    // delete todo button
    const dltBtn = document.createElement("button")
    dltBtn.textContent = "Delete";
    dltBtn.addEventListener("click", () => {
        todos.splice(index, 1)
        render();
        saveTodos();
    })
    li.appendChild(checkbox);
    li.appendChild(textspan);
    li.appendChild(dltBtn);
    return li


}



// render the whole todo list from todos array
function render() {
    list.innerHTML = "";
    todos.forEach((todo, index) => {
        const node = createTodoNode(todo, index);
        list.appendChild(node)
    });
}


function addTodo() {
    const text = input.value.trim()

    if (!text) {
        return
    }
    todos.push({ text, completed: false });
    input.value = "";
    render();
    saveTodos();


}
addbtn.addEventListener("click", addTodo)
render();





