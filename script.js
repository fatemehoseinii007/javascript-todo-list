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

let thirdData = document.createElement("td");
thirdData.textContent = "حذف";
thirdData.className = "text-center text-red-500 cursor-pointer border-2 px-4 py-2"
thirdData.addEventListener("click",function(e){
    e.target.parentElement.remove();
})

  listChild.appendChild(firstData);
  listChild.appendChild(secondData);
  listChild.appendChild(thirdData);
  list.appendChild(listChild);
  input.value = "";
});
