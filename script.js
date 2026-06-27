let btn = document.getElementById("button");
let input = document.getElementById("input");
let list = document.getElementById("list");
taskId = 0;

btn.addEventListener("click", function () {
  if (input.value.trim() === "") {
    alert("please inter something!");
    return;
  }
  taskId++;
  let listChild = document.createElement("tr");
  listChild.setAttribute("id", taskId);

  let firstData = document.createElement("td");
  firstData.textContent = taskId;
  firstData.className = "border-2 px-4 py-2";

  let secondData = document.createElement("td");
  secondData.textContent = input.value;
  secondData.className = "border-2 px-4 py-2";

  list.appendChild(firstData);
  list.appendChild(secondData);
  list.appendChild(listChild);
  input.value = "";
});
