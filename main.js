// // Seting Up Variables
// let Theinput = document.querySelector(".add-task input");
// let AddButton = document.querySelector(".add-task .plus");
// let tasksContainer = document.querySelector(".tasks-content");
// let noTaskMsg = document.getElementById("no-tasks-message");
// let tasksCount = document.querySelector(".tasks-count span");
// let tasksCompleted = document.querySelector(".tasks-completed span");
// // focus to input failed
// window.onload = function () {
//   Theinput.focus();
//   loadTasks();
//   CalculateTasks();
// };

// // Function to add task
// function addTask(value) {
//   if (noTaskMsg) {
//     noTaskMsg.remove();
//   }

//   // create Main span element
//   let MainSpan = document.createElement("span");

//   // createDelete Button
//   let DeleteDutton = document.createElement("button");

//   // create the Main span text
//   let textToSpan = document.createTextNode(value);

//   //  create the delete button text
//   let deletetext = document.createTextNode("Delete");

//   // Add text to Main span
//   MainSpan.appendChild(textToSpan);
//   // Add class to Main span
//   MainSpan.className = "task-box";

//   // Add Text To Delete Button
//   DeleteDutton.appendChild(deletetext);
//   // Add class to  DeleteDutton
//   DeleteDutton.className = "Delete";

//   // Add Delete Button To Main Span
//   MainSpan.appendChild(DeleteDutton);

//   // Add the task to Container
//   tasksContainer.appendChild(MainSpan);

//   // Empty the input
//   Theinput.value = '';
//   Theinput.focus();
// }

// // Adding the task
// AddButton.onclick = function () {
//   // if the input failed empty
//   if (Theinput.value === '') {
//     Swal.fire(
//       'Error',
//       'The input field cannot be empty.',
//       'warning',
//     )
//   } else {
//     let noTaskMsg = document.getElementById("no-tasks-message");

//     // cheak if the span With no Tasks message is exist
//     if (document.body.contains(document.querySelector(".no-tasks-message"))) {
//       noTaskMsg.remove();
//     }



//     let Similar = Array.from(tasksContainer.children).some(task => {
//       return task.firstChild.textContent.trim() === Theinput.value.trim();
//     });

//     if (Similar) {
//       Theinput.blur();
//       Swal.fire({
//         title: "Are you sure?",
//         text: "The value already exists",
//         icon: "question",
//         showCancelButton: true,
//         confirmButtonText: "Yes, add it",
//         cancelButtonText: "No, cancel"
//       }).then((result) => {
//         Theinput.focus();
//         if (result.isConfirmed) {
//           addTask(Theinput.value);
//           SaveTask(Theinput.value);
//           CalculateTasks();
//         } else {
//           console.log("Cancel");
//         }
//       });
//       return; // stop the swal
//     }
//     // If it doesn't exist before, add it now.
//     addTask(Theinput.value);
//     SaveTask(Theinput.value);
//     CalculateTasks();
//   }
// }

// // Save To LocalStroge
// function SaveTask(Task) {
//   // Bring the Local storg if there is
//   let Tasks = JSON.parse(localStorage.getItem("Tasks")) || [];
//   // Add A New Task Form Array
//   Tasks.push(Task);
//   //Store the Array after converting it to a String again.  || قم بتخزين المصفوفة بعد تحويلها إلى سلسلة مرة أخرى.
//   localStorage.setItem("Tasks", JSON.stringify(Tasks));
// }
// // Bring All Tasks in the local Storge
// function loadTasks() {
//   // Bring all of local storge
//   let Tasks = JSON.parse(localStorage.getItem("Tasks")) || [];
//   //loop of task and make it appear again on the page.
//   Tasks.forEach(task => addTask(task));
// }

// // Delete task
// document.addEventListener("click", function (e) {
//   if (e.target.className === "Delete") {
//     // tasktext
//     let taskText = e.target.parentNode.firstChild.textContent.trim();

//     // remove the parent and element if contain class name == Delete ;
//     e.target.parentNode.remove();

//     //Bring all the tasks from local Storge
//     let Tasks = JSON.parse(localStorage.getItem("Tasks")) || [];

//     //Filter the Tasks to remove this task
//     Tasks = Tasks.filter(task => task !== taskText);

//     //Return the Tasks back to the Local Stroge
//     localStorage.setItem("Tasks", JSON.stringify(Tasks));

//     // cheak number of Tasks inside the container
//     if (tasksContainer.childElementCount == 0) {
//       createNoTasks();
//     }
//   }
//   // finish task
//   if (e.target.classList.contains("task-box")) {
//     // toggle class finished
//     e.target.classList.toggle("finished");
//   }
//   CalculateTasks();
// });

// // function Create No tasks message
// function createNoTasks() {
//   if (document.getElementById('no-tasks-message')) return; // Prevent message duplication || الغاء تكرار الرساله
//   // create Message Span Element
//   let MsgSpan = document.createElement("span");

//   // create text message
//   let MsgText = document.createTextNode("No Tasks To Show");

//   // Add MsgText to MsgSpan
//   MsgSpan.appendChild(MsgText);

//   // Add ClassName to MsgSpan
//   MsgSpan.className = 'no-tasks-message';

//   //Add id to MsgSpan
//   MsgSpan.id = 'no-tasks-message';

//   // Append the MsgSpan ELement To The tasksContainer
//   tasksContainer.appendChild(MsgSpan);
// }
// // Funcation to Calculate tasks
// function CalculateTasks() {
//   // Calculate All Tasks
//   tasksCount.innerHTML = document.querySelectorAll(".tasks-content .task-box").length;
//   // Calculate All Tasks completed
//   tasksCompleted.innerHTML = document.querySelectorAll(".tasks-content .finished").length;
// }
// Seting Up Variables 
// Define variables
let input = document.querySelector(".add-task input");
let addButton = document.querySelector(".add-task .plus");
let tasksContainer = document.querySelector(".tasks-content");
let tasksCount = document.querySelector(".tasks-count span");
let tasksCompleted = document.querySelector(".tasks-completed span");

// Focus on input
window.onload = function () {
  input.focus();
  loadTasks(); // ✅ تحميل المهام من localStorage عند فتح الصفحة
  CalculateTasks();
};

// Add task
addButton.onclick = function () {
  if (input.value.trim() === "") {
    Swal.fire("Oops!", "Task cannot be empty", "error");
  } else {
    addTask(input.value, false); // ✅ نضيف المهمة جديدة
    saveTasks();
    input.value = "";
    input.focus();
  }
};

// Add task to DOM
function addTask(taskText, completed) {
  // لو فيه رسالة no tasks نمسحها
  let noTaskMsg = document.querySelector(".no-tasks-message");
  if (noTaskMsg) noTaskMsg.remove();

  // create main span
  let mainSpan = document.createElement("span");
  mainSpan.className = "task-box";
  if (completed) mainSpan.classList.add("finished");

  // create text
  let text = document.createTextNode(taskText);
  mainSpan.appendChild(text);

  // create delete button
  let deleteButton = document.createElement("button");
  deleteButton.className = "Delete";
  deleteButton.textContent = "Delete";

  mainSpan.appendChild(deleteButton);
  tasksContainer.appendChild(mainSpan);

  CalculateTasks();
}

// Show "No Tasks To Show"
function createNoTasks() {
  let msgSpan = document.createElement("span");
  msgSpan.className = "no-tasks-message";
  msgSpan.appendChild(document.createTextNode("No Tasks To Show"));
  tasksContainer.appendChild(msgSpan);
}

// Load tasks from localStorage
function loadTasks() {
  let Tasks = JSON.parse(localStorage.getItem("Tasks")) || [];

  if (Tasks.length === 0) {
    createNoTasks();
    return;
  }

  Tasks.forEach(task => {
    if (task && task.text) {
      addTask(task.text, task.completed);
    }
  });
}

// Save tasks to localStorage
function saveTasks() {
  let allTasks = Array.from(document.querySelectorAll(".task-box")).map(task => {
    return {
      text: task.firstChild.textContent.trim(),
      completed: task.classList.contains("finished"),
    };
  });
  localStorage.setItem("Tasks", JSON.stringify(allTasks));
}

// Handle delete & toggle finish
document.addEventListener("click", function (e) {
  // delete task
  if (e.target.className === "Delete") {
    let parent = e.target.parentElement;
    let taskText = parent.firstChild.textContent.trim();

    parent.remove();

    let Tasks = JSON.parse(localStorage.getItem("Tasks")) || [];
    Tasks = Tasks.filter(t => t.text !== taskText);
    localStorage.setItem("Tasks", JSON.stringify(Tasks));

    if (tasksContainer.querySelectorAll(".task-box").length === 0) {
      createNoTasks();
    }

    CalculateTasks();
  }

  // finish task
  if (e.target.classList.contains("task-box")) {
    e.target.classList.toggle("finished");
    saveTasks();
    CalculateTasks();
  }
});

// Calculate tasks
function CalculateTasks() {
  // Calculate all tasks
  tasksCount.innerHTML = document.querySelectorAll(".tasks-content .task-box").length;

  // Calculate completed tasks
  tasksCompleted.innerHTML = document.querySelectorAll(".tasks-content .finished").length;
}
