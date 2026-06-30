// Contact Form Validation

document.getElementById("contactForm").addEventListener("submit", function(event){

event.preventDefault();

let name=document.getElementById("name").value.trim();
let email=document.getElementById("email").value.trim();
let phone=document.getElementById("phone").value.trim();
let subject=document.getElementById("subject").value.trim();
let message=document.getElementById("message").value.trim();

let error=document.getElementById("error");

let emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let phonePattern=/^[0-9]{10}$/;

if(name=="" || email=="" || phone=="" || subject=="" || message==""){

error.style.color="red";
error.innerHTML="Please fill all the fields.";

return;

}

if(!emailPattern.test(email)){

error.style.color="red";
error.innerHTML="Please enter a valid email address.";

return;

}

if(!phonePattern.test(phone)){

error.style.color="red";
error.innerHTML="Phone number must contain exactly 10 digits.";

return;

}

error.style.color="green";
error.innerHTML="Form Submitted Successfully!";

document.getElementById("contactForm").reset();

});


// Technologies selection

document.querySelectorAll(".card").forEach(function(card){

card.setAttribute("role", "button");
card.setAttribute("tabindex", "0");
card.setAttribute("aria-pressed", "false");

card.addEventListener("click", function(){

card.classList.toggle("selected");
card.setAttribute("aria-pressed", card.classList.contains("selected") ? "true" : "false");

});

card.addEventListener("keydown", function(event){

if(event.key === "Enter" || event.key === " "){
event.preventDefault();
card.click();
}

});

});


// To-Do List

function addTask(){

let input=document.getElementById("taskInput");

let task=input.value.trim();

if(task==""){

alert("Please enter a task.");

return;

}

let li=document.createElement("li");

li.innerHTML=`${task}
<button onclick="deleteTask(this)">Delete</button>`;

document.getElementById("taskList").appendChild(li);

input.value="";

}

function deleteTask(button){

button.parentElement.remove();

}