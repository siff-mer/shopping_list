     const myInput = document.querySelector("#item");
     const myForm = document.querySelector("form");
     const myul= document.querySelector("ul"); 


    function addItem(event) {  
      event.preventDefault();

      const itemText= myInput.value;
     if (itemText.trim() === "") {
    myInput.focus();
    return;
   }  myInput.value="";
    
    const listItem=document.createElement("li");
    const listText=document.createElement("span");
    const deleteButton=document.createElement("button");
    
    listItem.appendChild(listText);
    listItem.appendChild(deleteButton); 

listText.textContent=itemText;
deleteButton.textContent="Delete";

myul.appendChild(listItem);

deleteButton.addEventListener("click" ,function() { listItem.remove(); 

myInput.focus();
    }); }
myForm.addEventListener("submit", addItem); 

      