const mainContainer = document.querySelector(".main");
const boxContainer= document.querySelector(".container");
const taskTitle = document.querySelector(".title");
const addBtns= document.querySelector("#addBtns");

let inputTitle;
let inputBoxs;
const title=()=>{
     inputBoxs = document.createElement("div");
    inputBoxs.classList.add("inputBox");
    inputBoxs.innerHTML=`
     <h1>Enter your Task Title</h1>
             <input type="text" autofocus  name="" id="input" placeholder="Enter title......">
    ` 
    mainContainer.appendChild(inputBoxs);
    inputTitle = document.querySelector("#input");
    inputTitle.focus();
    inputTitle.addEventListener("keydown",()=>{
    if(inputTitle.value!=""){
     setTimeout(()=>{
        addBtns.innerText="Submit";
    },1000);
   }
   }
    )
};

const createNotes =()=>{
        const div=document.createElement("div");
        div.classList.add("container");
        div.innerHTML=`
        <header class="nav">
               <p class="title">${inputTitle.value}</p> 
               <div class="icon">
                <i class="save fa-solid fa-floppy-disk"></i>
                <i class="fa-regular fa-trash-can"></i>
               </div>
            </header>
            <textarea class="dataArea" placeholder="Write something...." ></textarea>
        `
        mainContainer.appendChild(div);
        inputBoxs.remove();
        addBtns.innerHTML = "Add Task";
        addBtns.className="add"
};
// save delete operation perfome
mainContainer.addEventListener("click", (e) => {
   if (e.target.classList.contains("save")) {
                const parent = e.target.closest(".container");
                const title = parent.querySelector(".title").innerText;
                const text = parent.querySelector(".dataArea").value;
                // agar title blank hai
                if(text.trim() === ""){
                    alert("please Write your notes, cannot save!");
                   return;    
                };
                // SAVE IN LOCAL STORAGE
                const task = {
                    title: title,
                    content: text
                };
                localStorage.setItem(title, JSON.stringify(task));
                alert("Saved Successfully!");
            }else if(e.target.classList.contains("fa-trash-can")) {
              const parent = e.target.closest(".container");
              const key = parent.querySelector(".title").innerText;
              e.target.closest(".container").remove();
              localStorage.removeItem(key);

            }; 
});       //listner

addBtns.addEventListener("click",()=>{
    if(addBtns.innerText === "Add Task"){
        title();
        addBtns.innerText = "Waiting...";
    }else if(addBtns.innerText === "Submit" && inputTitle.value.trim() !== ""){
        
        createNotes();
        
       
    }; // close else if
});

function showNotes() {
    if(localStorage.length > 0){
        addBtns.className="add";
    }
    for (let i = 0; i < localStorage.length; i++) {

        const key = localStorage.key(i);
        const task = JSON.parse(localStorage.getItem(key));

        // create note layout again
        const div = document.createElement("div");
        div.classList.add("container");
        div.innerHTML = `
        <header class="nav">
            <p class="title">${task.title}</p>
            <div class="icon">
                <i class="save fa-solid fa-floppy-disk"></i>
                <i class="fa-regular fa-trash-can"></i>
            </div>
        </header>
        <textarea class="dataArea">${task.content}</textarea>
        `;

        mainContainer.appendChild(div);
    }
}

showNotes();
