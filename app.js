import TaskManager from "./classes/TaskManager.js";
import debounce from "./modules/debounce.js";


class App {


constructor(){


this.taskInput = document.getElementById("taskInput");

this.category = document.getElementById("category");

this.priority = document.getElementById("priority");

this.dueDate = document.getElementById("dueDate");

this.addTaskBtn = document.getElementById("addTaskBtn");

this.taskList = document.getElementById("taskList");

this.searchInput = document.getElementById("searchInput");

this.darkModeBtn = document.getElementById("darkModeBtn");

this.exportBtn = document.getElementById("exportBtn");

this.importFile = document.getElementById("importFile");



// FILTERS

this.allFilter = document.getElementById("allFilter");

this.completedFilter = document.getElementById("completedFilter");

this.pendingFilter = document.getElementById("pendingFilter");

this.highFilter = document.getElementById("highFilter");

this.mediumFilter = document.getElementById("mediumFilter");

this.lowFilter = document.getElementById("lowFilter");




// EDIT POPUP

this.editModal = document.getElementById("editModal");

this.editTitle = document.getElementById("editTitle");

this.editCategory = document.getElementById("editCategory");

this.editPriority = document.getElementById("editPriority");

this.editDueDate = document.getElementById("editDueDate");

this.saveEditBtn = document.getElementById("saveEditBtn");

this.cancelEditBtn = document.getElementById("cancelEditBtn");

this.editId = null;




// CHARTS

this.statusChart = null;

this.priorityChart = null;

this.categoryChart = null;





this.currentFilter = "all";




this.manager = new TaskManager(

this.taskList

);



}









init(){


this.manager.loadTasks();



if(localStorage.getItem("darkMode")==="true"){


document.body.classList.add("dark");


}



this.addEvents();


this.updateStats();


this.renderTasks(

this.manager.tasks

);



this.updateCharts();



}









addEvents(){



// ADD TASK


this.addTaskBtn.onclick = ()=>{


const title = this.taskInput.value.trim();



if(title===""){


this.showToast(

"Enter task name"

);


return;


}




this.manager.addTask(

title,

this.priority.value,

this.dueDate.value,

this.category.value

);



this.clearInputs();



this.updateStats();



this.renderTasks(

this.manager.tasks

);



this.updateCharts();



this.showToast(

"Task Added"

);



};









// TASK BUTTONS


this.taskList.onclick=(event)=>{


const id = Number(

event.target.dataset.id

);



if(event.target.classList.contains("delete")){


this.manager.deleteTask(id);


this.renderTasks(

this.manager.tasks

);


this.updateStats();


this.updateCharts();



}
if(event.target.classList.contains("complete")){


this.manager.completeTask(id);


this.renderTasks(

this.manager.tasks

);


this.updateStats();


this.updateCharts();



this.showToast(

"Task Completed"

);



}







if(event.target.classList.contains("edit")){


const task = this.manager.tasks.find(

t=>t.id===id

);



this.editId=id;



this.editTitle.value=task.title;

this.editCategory.value=task.category || "Other";

this.editPriority.value=task.priority;

this.editDueDate.value=task.dueDate;



this.editModal.style.display="flex";



}



};








// SAVE EDIT


this.saveEditBtn.onclick=()=>{


const task=this.manager.tasks.find(

t=>t.id===this.editId

);



if(task){


this.manager.editTask(

this.editId,

this.editTitle.value,

this.editPriority.value,

this.editDueDate.value,

this.editCategory.value

);



this.renderTasks(

this.manager.tasks

);



this.updateStats();


this.updateCharts();



this.showToast(

"Task Updated"

);



}



this.editModal.style.display="none";


};









// CANCEL EDIT


this.cancelEditBtn.onclick=()=>{


this.editModal.style.display="none";


};









// SEARCH


const search=debounce(()=>{


const value=this.searchInput.value.toLowerCase();



const result=this.manager.tasks.filter(task=>


task.title.toLowerCase().includes(value)


);



this.renderTasks(result);



},500);



this.searchInput.addEventListener(

"input",

search

);









// FILTER BUTTONS


this.allFilter.onclick=()=>{

this.currentFilter="all";

this.applyFilter();

};



this.completedFilter.onclick=()=>{

this.currentFilter="completed";

this.applyFilter();

};



this.pendingFilter.onclick=()=>{

this.currentFilter="pending";

this.applyFilter();

};



this.highFilter.onclick=()=>{

this.currentFilter="high";

this.applyFilter();

};



this.mediumFilter.onclick=()=>{

this.currentFilter="medium";

this.applyFilter();

};



this.lowFilter.onclick=()=>{

this.currentFilter="low";

this.applyFilter();

};









// DARK MODE


this.darkModeBtn.onclick=()=>{


document.body.classList.toggle(

"dark"

);



localStorage.setItem(

"darkMode",

document.body.classList.contains("dark")

);



};









// EXPORT


this.exportBtn.onclick=()=>{


const data=JSON.stringify(

this.manager.tasks,

null,

2

);



const blob=new Blob(

[data],

{

type:"application/json"

}

);



const url=URL.createObjectURL(blob);



const link=document.createElement("a");



link.href=url;



link.download="tasks.json";



link.click();



URL.revokeObjectURL(url);



};









// IMPORT


this.importFile.onchange=(event)=>{


const file=event.target.files[0];



if(!file)

return;



const reader=new FileReader();



reader.onload=(e)=>{


this.manager.tasks=JSON.parse(

e.target.result

);



this.manager.saveTasks();



this.renderTasks(

this.manager.tasks

);



this.updateStats();


this.updateCharts();



};



reader.readAsText(file);



};



}









applyFilter(){


let tasks;



if(this.currentFilter==="completed"){


tasks=this.manager.tasks.filter(

task=>task.completed

);


}

else if(this.currentFilter==="pending"){


tasks=this.manager.tasks.filter(

task=>!task.completed

);


}

else if(this.currentFilter==="high"){


tasks=this.manager.tasks.filter(

task=>task.priority==="High"

);


}

else if(this.currentFilter==="medium"){


tasks=this.manager.tasks.filter(

task=>task.priority==="Medium"

);


}

else if(this.currentFilter==="low"){


tasks=this.manager.tasks.filter(

task=>task.priority==="Low"

);


}

else{


tasks=this.manager.tasks;


}



this.renderTasks(tasks);


}








renderTasks(tasks){


this.taskList.innerHTML="";



if(tasks.length===0){


this.taskList.innerHTML=`

<div class="empty-message">

<h2>📭 No Tasks Found</h2>

</div>

`;

return;


}
tasks.forEach(task=>{


const li=document.createElement("li");



li.innerHTML=`

<div>


<h3>

${task.title}

</h3>



<p>

📂 Category:

${task.category || "Other"}

</p>



<p class="priority ${task.priority.toLowerCase()}">

${task.priority} Priority

</p>



<p>

📅 Due:

${task.dueDate || "No Date"}

</p>


</div>





<div>


<button class="complete"

data-id="${task.id}">

✔

</button>




<button class="edit"

data-id="${task.id}">

✏️

</button>




<button class="delete"

data-id="${task.id}">

🗑

</button>


</div>


`;





if(task.completed){


li.classList.add(

"completed-task"

);


}





this.taskList.appendChild(li);



});



}









updateStats(){


const stats=this.manager.getStatistics();



document.getElementById("totalTasks").textContent=stats.total;

document.getElementById("completedTasks").textContent=stats.completed;

document.getElementById("pendingTasks").textContent=stats.pending;





const percent = stats.total===0

?

0

:

Math.round(

(stats.completed/stats.total)*100

);





const bar=document.getElementById("progressBar");

const text=document.getElementById("progressText");



if(bar)

bar.style.width=percent+"%";



if(text)

text.textContent=percent+"% Completed";



}









updateCharts(){



const completed=this.manager.tasks.filter(

task=>task.completed

).length;



const pending=this.manager.tasks.filter(

task=>!task.completed

).length;





const high=this.manager.tasks.filter(

task=>task.priority==="High"

).length;



const medium=this.manager.tasks.filter(

task=>task.priority==="Medium"

).length;



const low=this.manager.tasks.filter(

task=>task.priority==="Low"

).length;







const categories={};



this.manager.tasks.forEach(task=>{


const cat=task.category || "Other";


categories[cat]=(categories[cat]||0)+1;


});







if(this.statusChart)

this.statusChart.destroy();



this.statusChart=new Chart(

document.getElementById("statusChart"),

{

type:"pie",

data:{

labels:["Completed","Pending"],

datasets:[{

data:[completed,pending]

}]

}

}

);









if(this.priorityChart)

this.priorityChart.destroy();



this.priorityChart=new Chart(

document.getElementById("priorityChart"),

{

type:"bar",

data:{

labels:["High","Medium","Low"],

datasets:[{

label:"Tasks",

data:[high,medium,low]

}]

}

}

);









if(this.categoryChart)

this.categoryChart.destroy();



this.categoryChart=new Chart(

document.getElementById("categoryChart"),

{

type:"doughnut",

data:{

labels:Object.keys(categories),

datasets:[{

data:Object.values(categories)

}]

}

}

);



}









showToast(message){


const toast=document.getElementById("toast");



if(!toast)

return;



toast.textContent=message;



toast.classList.add("show");



setTimeout(()=>{


toast.classList.remove("show");


},2000);



}









clearInputs(){


this.taskInput.value="";


this.category.value="Study";


this.priority.value="Medium";


this.dueDate.value="";


}



}





export default App;