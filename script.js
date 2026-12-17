let tasks=[];
let taskInput=document.getElementById("taskInput");
let addBtn=document.getElementById("addBtn");
let taskList=document.getElementById("taskList")
addBtn.addEventListener("click",function(){
    let task=taskInput.value.trim();
    if(task.trim()==""){
        alert("Please enter a task!");
    }
    else{
        let li=document.createElement("li");
        li.textContent=task;
        li.addEventListener("click",function(){
            if(li.style.textDecoration==="line-through"){
                li.style.textDecoration="none";
            }
            else{
                li.style.textDecoration="line-through"; 
            }
        });
        let deleteBtn=document.createElement("button");
        deleteBtn.textContent="Delete";
        deleteBtn.addEventListener("click",function(event){
            event.stopPropagation();
            li.remove();
        });
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
        taskInput.value="";
    }
});
taskInput.addEventListener("keypress",function(event){
    if(event.key==="Enter"){
        addBtn.click();
    }
});