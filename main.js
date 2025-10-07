// Task Number 1

const button = document.getElementById("btn");
const body = document.body;

button.addEventListener("click", function () {
    body.classList.toggle("darkMode");
    
    if (body.classList.contains("darkMode")) {
        button.innerHTML = "Light";
        
        button.style.backgroundColor = "#fff";  
        button.style.color = "#000";           
    } else {
        button.innerHTML = "Dark";
        
        button.style.backgroundColor = "#000";  
        button.style.color = "#fff";            
    }
});
