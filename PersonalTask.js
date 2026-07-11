import Task from "./Task.js";


class PersonalTask extends Task {


    constructor(id, title){

        super(id, title);

        this.type = "Personal";

    }


}


export default PersonalTask;