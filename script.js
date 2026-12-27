const input_content = document.querySelector(".all-input-content");
const input_value = document.getElementById("in");
const STORAGE_KEY = "to do data";

const getToDoListData = () => {
    try {
        const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
};

let localToDoList = getToDoListData();

const saveToDoList = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(localToDoList));
};

const createTodoRow = (taskText) => {
    const create_div = document.createElement("div");
    create_div.classList.add("todo-list");

    const li = document.createElement("li");
    li.textContent = taskText;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.classList.add("deletebtn");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", () => {
        localToDoList = localToDoList.filter((item) => item !== taskText);
        saveToDoList();
        create_div.remove();
    });

    
    create_div.append(li, deleteBtn);
    input_content.append(create_div);
};


localToDoList.forEach(createTodoRow);

const addToDoList = (e) => {
    e.preventDefault();

    const todoListData = input_value.value.trim();
    if (!todoListData) return;

    const isDuplicate = localToDoList.includes(todoListData);
    if (!isDuplicate) {
        localToDoList.push(todoListData);
        saveToDoList();
        createTodoRow(todoListData);
    }


    input_value.value = "";
    input_value.focus();
};

document.querySelector(".btn").addEventListener("click", addToDoList);
