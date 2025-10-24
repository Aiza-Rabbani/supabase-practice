import supabase from "./config.js";

// get elements
let displayUser = document.getElementById("displayUser");
let logoutBtn = document.getElementById("logoutBtn");
let todoTitle = document.getElementById("todoTitle");
let todoDesc = document.getElementById("todoDesc");
let addBtn = document.getElementById("addBtn");
let todoList = document.getElementById("todoList");

// filter buttons
let showAll = document.getElementById("showAll");
let showHigh = document.getElementById("showHigh");
let showMed = document.getElementById("showMed");
let showLow = document.getElementById("showLow");

// ===============================
// SHOW CURRENT USER
// ===============================
async function getUser() {
  const { data, error } = await supabase.auth.getUser();
  if (data && data.user) {
    displayUser.innerText = data.user.user_metadata?.Name || "User";
  } else {
    location.href = "index.html";
  }
}
getUser();

// ===============================
// ADD TODO
// ===============================
async function addTodo() {
  let selectedPriority;
  let radios = document.getElementsByName("taskPriority");
  for (let r of radios) {
    if (r.checked) {
      selectedPriority = r.value;
    }
  }

  if (!todoTitle.value || !todoDesc.value || !selectedPriority) {
    Swal.fire("Please fill all fields");
    return;
  }

  const { data, error } = await supabase.from("Todos").insert({
    title: todoTitle.value,
    description: todoDesc.value,
    priority: selectedPriority
  });

  if (error) {
    Swal.fire("Error adding todo");
  } else {
    Swal.fire("Todo Added!");
    fetchTodos(); // refresh list
    todoTitle.value = "";
    todoDesc.value = "";
  }
}
addBtn.addEventListener("click", addTodo);

// ===============================
// FETCH ALL TODOS
// ===============================
async function fetchTodos(filter = null) {
  let query = supabase.from("Todos").select("*");

  if (filter) {
    query = query.eq("priority", filter);
  }

  const { data, error } = await query;

  if (error) {
    console.log(error);
    return;
  }

  todoList.innerHTML = "";

  data.forEach((todo) => {
    let div = document.createElement("div");
    div.classList.add("card", "m-2", "p-2");
    div.style.width = "18rem";

    // Apply color based on priority
    if (todo.priority === "Hi") div.classList.add("high");
    if (todo.priority === "Med") div.classList.add("medium");
    if (todo.priority === "Lo") div.classList.add("low");

    div.innerHTML = `
      <div class="card-body">
        <h5 class="card-title">${todo.title}</h5>
        <p class="card-text">${todo.description}</p>
        <p class="card-text"><b>${todo.priority}</b></p>
        <button class="btn btn-sm btn-danger" onclick="deleteTodo(${todo.id})"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;

    todoList.appendChild(div);
  });
}
fetchTodos();

// ===============================
// FILTER BUTTONS
// ===============================
showAll.addEventListener("click", () => fetchTodos());
showHigh.addEventListener("click", () => fetchTodos("Hi"));
showMed.addEventListener("click", () => fetchTodos("Med"));
showLow.addEventListener("click", () => fetchTodos("Lo"));

// ===============================
// LOGOUT
// ===============================
async function logout() {
  await supabase.auth.signOut();
  location.href = "index.html";
}
logoutBtn.addEventListener("click", logout);
