const input = document.querySelector("input");
// console.log(input);
const button = document.querySelector(`button`);
// console.log(button);
const todolist = document.querySelector(`.todolist`);
// console.log(todolist);

button.addEventListener(`click`, addToDoListItem);

function addToDoListItem() {
    // console.log(`button clicked`);
    // console.log(input.value);
    
    const toDoDiv = document.createElement(`div`);
    toDoDiv.className = "w-full min-h-[3.5rem] py-3 px-6 flex items-center justify-between bg-white rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-4 overflow-hidden";
    // console.log(toDoDiv);
    
    const item = document.createElement(`p`);
    item.className = "text-xl text-gray-800 font-medium break-words max-w-[80%]";
    item.innerHTML = input.value;
    toDoDiv.appendChild(item);
    
    if (input.value == ``) return;
    todolist.appendChild(toDoDiv);
    
    const deleteButton = document.createElement(`button`);
    deleteButton.innerText = "Delete";
    deleteButton.className = "bg-red-500 text-white px-4 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[1px] hover:translate-y-[1px] transition-all font-bold text-sm ml-4";
    deleteButton.onclick = function() {
        toDoDiv.remove();
    };
    toDoDiv.appendChild(deleteButton);

    // console.log(toDoDiv);
    // console.log(todolist);

    input.value = "";
}
