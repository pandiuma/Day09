const TaskList = () =>{
    const tasks =[
        {id:1, title:"Reading", completed:true},
        {id:2, title:"Writing", completed:false},
        {id:3, title:"Listening", completed:true}
    ];
    return(
        <div>
            <h3>Completed Tasks</h3>
            <ul>
                {tasks.filter((task) => task.completed === true)
                .map((task) =>(
                    <li key = {task.id}>{task.title}</li>
                ))}
            </ul>
        </div>

    );
};

export default TaskList;