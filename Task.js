class Task {


    constructor(

        id,

        title,

        priority = "Medium",

        dueDate = "",

        completed = false,

        category = "Other"

    ){


        this.id = id;

        this.title = title;

        this.priority = priority;

        this.dueDate = dueDate;

        this.completed = completed;

        this.category = category;


    }





    completeTask(){


        this.completed = true;


    }







    updateTask(

        title,

        priority,

        dueDate,

        category

    ){


        this.title = title;

        this.priority = priority;

        this.dueDate = dueDate;

        this.category = category;


    }



}



export default Task;