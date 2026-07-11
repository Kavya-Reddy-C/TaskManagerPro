function searchTasks(tasks, keyword){

    return tasks.filter(task =>

        task.title
            .toLowerCase()
            .includes(keyword.toLowerCase())

    );

}

export default searchTasks;
