// 1. SELECTING ELEMENTS: We grab the HTML elements we need to interact with.
const input = document.querySelector("input"); // The text box where users type tasks
const button = document.querySelector(`button`); // The checkmark button to add tasks
const todolist = document.querySelector(`.todolist`); // The container <div> where tasks will appear

// 2. EVENT LISTENER: We tell the browser to run the 'addToDoListItem' function every time the button is clicked.
button.addEventListener(`click`, addToDoListItem);

/**
 * Main function to create and add a new task to the list.
 */
function addToDoListItem() {
    
    // 3. VALIDATION: If the input is empty, we stop the function immediately so we don't add blank tasks.
    if (input.value.trim() === "") return; 

    // 4. CREATING THE WRAPPER: We create a <div> to hold both the task text and the delete button.
    const toDoDiv = document.createElement(`div`);
    
    // We apply Tailwind classes here:
    // 'justify-between' pushes text to the left and button to the far right.
    // 'min-h-[3.5rem]' allows the box to expand if text wraps to a second line.
    // 'overflow-hidden' ensures no content spills out of the rounded corners.
    toDoDiv.className = "w-full min-h-[3.5rem] py-3 px-6 flex items-center justify-between bg-white rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-4 overflow-hidden";
    
    // 5. CREATING THE TEXT: We create a <p> tag for the task content.
    const item = document.createElement(`p`);
    
    // 'break-words' is crucial—it forces long strings (like links) to wrap instead of overflowing.
    // 'max-w-[80%]' ensures the text doesn't overlap the delete button.
    item.className = "text-xl text-gray-800 font-medium break-words max-w-[80%]";
    item.innerHTML = input.value; // Set the paragraph text to whatever the user typed
    
    // 6. CREATING THE DELETE BUTTON: We create a secondary button inside the task row.
    const deleteButton = document.createElement(`button`);
    deleteButton.innerText = "Delete";
    
    // Styling the delete button with a red background and a smaller "hard shadow".
    deleteButton.className = "bg-red-500 text-white px-4 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[1px] hover:translate-y-[1px] transition-all font-bold text-sm ml-4";
    
    // 7. DELETE LOGIC: We define what happens when the "Delete" button is clicked.
    // This 'closure' remembers which 'toDoDiv' it was created inside of.
    deleteButton.onclick = function() {
        toDoDiv.remove(); // Removes the entire task row from the DOM
    };

    // 8. ASSEMBLING THE ELEMENTS:
    toDoDiv.appendChild(item);         // Put the text inside the wrapper div
    toDoDiv.appendChild(deleteButton); // Put the delete button inside the wrapper div
    todolist.appendChild(toDoDiv);     // Finally, add the complete task row to the main list on the page

    // 9. CLEANUP: Clear the input field so the user can type the next task immediately.
    input.value = "";
}