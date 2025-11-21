let myForm = document.getElementById("taskForm")
myForm.addEventListener('submit',addTask)


// Access the input element
// Retrieve its value
function addTask(e){
    e.preventDefault()
    console.log("Form has been submitted")
    let nameInput = document.getElementById('taskName')
    let name = nameInput.value
    console.log(name)
    let descriptionInput = document.getElementById('taskDescription')
    let description = descriptionInput.value
    console.log(description)
    let dueDateInput = document.getElementById('dueDate')
    let dueDate = dueDateInput.value
    let newTask = {name:name, description:description, due_date:dueDate}
    console.log(newTask)
    let tasksArray = []
    tasksArray.push(newTask)
    displayTasks(tasksArray)
}

function displayTasks(tasks){
    // this function receives a task array, loops over it, and displays every task in the webpage.
    // let task = {name: 'Homework', description: 'Complete homework', due_date: '2025-11-21'}
    let tasksContainer = document.getElementById("taskContainer")
    for(const task of tasks){
        let listItem = document.createElement('li')
        // <li>Task Name: Homework, Description: Complete homework, Due by: 2025-11-21</li>
        listItem.textContent = `Task Name: ${task.name}, Task Description: ${task.description}, Due By: ${task.due_date}`
        tasksContainer.appendChild(listItem)
    }

}

// create an array to store the task objects
// once a new task is added, push it to the array
// loop over the array and show all tasks in our web page