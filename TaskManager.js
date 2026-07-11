import Task from "./Task.js";


class TaskManager {


constructor(taskList){


this.tasks = [];

this.nextId = 1;

this.taskList = taskList;


}







addTask(

title,

priority,

dueDate,

category

){


const task = new Task(

this.nextId++,

title,

priority,

dueDate,

false,

category

);



this.tasks.push(task);



this.saveTasks();



}








deleteTask(id){


this.tasks = this.tasks.filter(

task => task.id !== id

);



this.saveTasks();


}








editTask(

id,

title,

priority,

dueDate,

category

){


const task = this.tasks.find(

task => task.id === id

);



if(task){


task.updateTask(

title,

priority,

dueDate,

category

);



this.saveTasks();



}


}








completeTask(id){


const task = this.tasks.find(

task => task.id === id

);



if(task){


task.completeTask();



this.saveTasks();



}


}









getStatistics(){


return {


total:this.tasks.length,



completed:this.tasks.filter(

task=>task.completed

).length,



pending:this.tasks.filter(

task=>!task.completed

).length



};


}









saveTasks(){


localStorage.setItem(

"tasks",

JSON.stringify(this.tasks)

);



}









loadTasks(){


const data = localStorage.getItem(

"tasks"

);



if(data){


const savedTasks = JSON.parse(data);



this.tasks = savedTasks.map(task =>


new Task(

task.id,

task.title,

task.priority,

task.dueDate,

task.completed,

task.category || "Other"

)


);



this.nextId = this.tasks.length + 1;



}


}







*[Symbol.iterator](){


for(let task of this.tasks){


yield task;


}


}



}



export default TaskManager;