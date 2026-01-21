let entry=document.getElementById("taskInput");
let addButton=document.getElementById("addTaskButton");
let takslist=document.getElementById("Tak");



addButton.addEventListener("click",function(){
    const taskText = entry.value.trim();
    takslist.style.visibility="visible";
    
    if(taskText === ""){
        alert("Please enter a task!");
        return;
    }
    
    const adddata=document.createElement("li");
    
    adddata.style.display="flex";
    adddata.style.justifyContent="flex-start";
    adddata.style.alignItems="center";
    adddata.style.marginBottom="10px";
    
    
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.style.marginRight = "10px";
    
    
    const taskSpan = document.createElement("span");
    taskSpan.textContent = taskText;
    
    adddata.appendChild(checkbox);
    adddata.appendChild(taskSpan);
    
    let taskList=document.getElementById("taskList");
    
    
    taskList.appendChild(adddata);
    entry.value = "";  
    deletebutton=document.createElement("button");
    deletebutton.textContent="Delete";
    deletebutton.style.marginLeft="auto";
    deletebutton.style.backgroundColor="#FF6B6B";
    deletebutton.style.color="white";
    deletebutton.style.border="none";
    deletebutton.style.borderRadius="10px";
    deletebutton.style.padding="5px 10px";
    deletebutton.style.cursor="pointer";
    adddata.appendChild(deletebutton);
    deletebutton.addEventListener("click",function(){
        taskList.removeChild(adddata);
    });
    
    
    
    

    
});
