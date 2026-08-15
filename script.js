let btn = document.getElementById("button");
let input = document.getElementById("input");
let list = document.getElementById("list");
let mainTable = document.getElementById("table");
let firstBtn = document.getElementById("firstBtn");
let secondBtn = document.getElementById("secondBtn");
let thirdBtn = document.getElementById("thirdBtn");
let allTaskCounter = document.getElementById("allTaskCounter");
let doneTaskCounter = document.getElementById("doneTaskCounter");
let pendingTaskCounter = document.getElementById("pendingTaskCounter");
let searchBox = document.getElementById("searchBox");
let search = document.getElementById("search");
let modal = document.getElementById("modal");
let priority = document.getElementById("priority");
let save = document.getElementById("save");
let cancle = document.getElementById("cancle");
taskId = 0;
let tasks = [];
let selectData = null;
let draggedTask = null;
let draggedTaskIndex = null;
let draggedTaskId = null;

let priorityOrder = {
  1: "🟢خیلی مهم",
  2: "🔵معمولی",
  3: "🔴بی اهمیت",
};

function tableCreater(info, index) {
  let listChild = document.createElement("tr");
  listChild.draggable = true;
  listChild.setAttribute("id", info.id);
  let firstData = document.createElement("td");
  firstData.textContent = index + 1;
  firstData.className = "border-2 px-4 py-2";

  listChild.addEventListener("dragstart", (e) => {
    draggedTaskId = Number(e.target.id);
    draggedTaskIndex = tasks.findIndex((task) => task.id === draggedTaskId);
  });
  listChild.addEventListener("dragover", (e) => {
    e.preventDefault();
  });
  listChild.addEventListener("drop", (e) => {
    let droppedTaskId = Number(listChild.id);
    let droppedTaskIndex = tasks.findIndex((task) => task.id === droppedTaskId);
    draggedTask = tasks.splice(draggedTaskIndex, 1);
    tasks.splice(droppedTaskIndex + 1, 0, draggedTask[0]);
    list.innerHTML = "";
    tasks.forEach((info, index) => {
      tableCreater(info, index);
    });
    changeItem();
  });
  let secondData = document.createElement("td");
  secondData.textContent = info.text;
  secondData.className = "text-center border-2 px-4 py-2";

  let thirdData = document.createElement("td");
  thirdData.textContent = "حذف";
  thirdData.className =
    "text-center text-red-500 cursor-pointer border-black border-2 px-4 py-2";
  thirdData.addEventListener("click", function (e) {
    let targetId = Number(e.target.parentElement.id);
    tasks = tasks.filter((task) => task.id !== targetId);
    e.target.parentElement.remove();
    updateCounter();
    renumberRows();
    changeItem();
  });

  let checkBox = document.createElement("input");
  checkBox.type = "checkBox";
  checkBox.className = "w-4 h-4 mt-2 cursor-pointer";

  checkBox.addEventListener("change", function () {
    if (this.checked) {
      info.complete = true;
      secondData.className =
        "text-center border-2 px-4 py-2 text-gray-300 border-black line-through";
    } else {
      info.complete = false;
      secondData.className = "text-center border-2 px-4 py-2 text-black none";
    }
    updateCounter();
    changeItem();
  });

  if (info.complete) {
    checkBox.checked = info.complete;
    secondData.classList.add("line-through", "text-gray-300", "border-black");
  }
  let fifthData = document.createElement("td");
  fifthData.className = "text-center border-2 px-4 py-2";
  fifthData.appendChild(checkBox);

  let forthData = document.createElement("td");
  forthData.textContent = "ویرایش";
  forthData.className = "border-2 text-center px-4 py-2 cursor-pointer";

  let oldText = "";
  forthData.addEventListener("click", function () {
    oldText = info.text;
    secondData.contentEditable = "true";
    secondData.focus();
    secondData.className =
      "text-center border-2 px-4 py-2 bg-gray-300 outline-none";
  });

  secondData.addEventListener("blur", function () {
    if (secondData.textContent.trim() === "") {
      alert("you must enter something!");
      secondData.textContent = oldText;
      secondData.className =
        "text-center border-2 px-4 py-2 bg-transparent outline-none";
    }
    if (checkBox.checked) {
      secondData.classList.add("line-through", "text-gray-300");
    }
    info.text = secondData.textContent;
    secondData.contentEditable = "false";
    secondData.className =
      "text-center border-black px-4 py-2 bg-transparent outline-none";
    if (info.complete) {
      checkBox.checked = info.complete;
      secondData.classList.add("line-through", "text-gray-300", "border-2");
    }
    changeItem();
  });

  secondData.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      this.blur();
    }
  });

  let sixData = document.createElement("td");
  if (info.taskPriority) {
    sixData.textContent = priorityOrder[info.taskPriority];
  } else {
    sixData.textContent = "انتخاب اولویت";
  }
  sixData.className =
    "border-2 text-center px-4 py-2 cursor-pointer underline underline-offset-5";
  sixData.addEventListener("click", function () {
    modal.classList.add("flex");
    modal.classList.remove("hidden");
    selectData = info;
  });

  listChild.appendChild(firstData);
  listChild.appendChild(secondData);
  listChild.appendChild(thirdData);
  listChild.appendChild(forthData);
  listChild.appendChild(fifthData);
  listChild.appendChild(sixData);
  list.appendChild(listChild);
  updateCounter();
}

window.addEventListener("load", function () {
  let data = localStorage.getItem("tasks");
  if (data) {
    tasks = JSON.parse(data);
  }

  tasks.forEach(function (info, index) {
    tableCreater(info, index);
  });
});

function changeItem() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renumberRows() {
  let allRows = list.querySelectorAll("tr");
  allRows.forEach(function (row, index) {
    row.children[0].textContent = index + 1;
  });
}
btn.addEventListener("click", function () {
  if (input.value.trim() === "") {
    alert("please inter something!");
    return;
  }
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id > taskId) {
      taskId = tasks[i].id;
    }
  }
  taskId++;
  let info = {
    id: taskId,
    text: input.value,
    complete: false,
    taskPriority: null,
  };
  input.value = "";
  tasks.push(info);
  changeItem();
  tableCreater(info, tasks.length - 1);
});

input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    btn.click();
  }
});

firstBtn.addEventListener("click", function () {
  let allRows = list.querySelectorAll("tr");

  allRows.forEach((row) => {
    row.style.display = "";
  });
});

secondBtn.addEventListener("click", function () {
  let allRows = list.querySelectorAll("tr");
  let hasCompletedTask = false;

  allRows.forEach((row) => {
    let checkBox = row.querySelector('input[type = "checkbox"]');
    if (checkBox && checkBox.checked) {
      hasCompletedTask = true;
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });

  if (!hasCompletedTask) {
    alert("هیچ تسک انجام شده ای وجود ندارد!!");
    return;
  }
});

thirdBtn.addEventListener("click", function () {
  let allRows = list.querySelectorAll("tr");
  let hasCompletedTask = true;

  allRows.forEach((row) => {
    let checkBox = row.querySelector('input[type = "checkbox"]');
    if (checkBox && checkBox.checked) {
      row.style.display = "none";
    } else {
      hasCompletedTask = false;
      row.style.display = "";
    }
  });

  if (hasCompletedTask) {
    alert("تسک انجام نشده ای وجود ندارد!!");
    return;
  }
});

function updateCounter() {
  let allRows = list.querySelectorAll("tr");
  let total = allRows.length;
  let done = 0;

  allTaskCounter.innerHTML = " همه تسک ها: " + allRows.length;
  allRows.forEach((row) => {
    let checkBox = row.querySelector("input[type = 'checkbox']");
    if (checkBox && checkBox.checked) {
      done++;
    }
  });

  let pending = total - done;
  doneTaskCounter.innerHTML = "تسک های انجام شده:" + done;
  pendingTaskCounter.innerHTML = "تسک های انجام نشده:" + pending;
}

search.onclick = () => {
  searchBox.focus();
};
searchBox.addEventListener("input", searchPart);
function searchPart() {
  tasks.forEach((task) => {
    let selectedTask = document.getElementById(task.id);
    if (task.text.toLowerCase().includes(searchBox.value.toLowerCase())) {
      selectedTask.style.display = "";
    } else {
      selectedTask.style.display = "none";
    }
  });
}

cancle.addEventListener("click", function () {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
});

save.addEventListener("click", function () {
  selectData.taskPriority = Number(priority.value);
  let row = document.getElementById(selectData.id);
  let sixData = row.children[5];
  sixData.textContent = priority.options[priority.selectedIndex].text;

  tasks.sort((a, b) => {
    return a.taskPriority - b.taskPriority;
  });
  let allRows = list.querySelectorAll("tr");
  allRows.forEach((row) => {
    row.remove();
  });
  tasks.forEach(function (info, index) {
    tableCreater(info, index);
  });
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  changeItem();
});
