import Task from "./Task.js";


class OfficeTask extends Task {


    constructor(id, title){

        super(id, title);

        this.type = "Office";

    }


}


export default OfficeTask;