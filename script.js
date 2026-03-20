window.onload = function() {
    alert("Welcome to my professional portfolio website!");
};



function checkProjects() {

    var answer = confirm("Do you want to view my projects?");

    if (answer == true) {
        window.location.href = "projects.html";
    } 
    else {
        alert("No problem! Feel free to explore the site.");
    }

}

function theme1() {
    document.getElementById("mainContent").style.backgroundColor = "#f7b48d";
}

function theme2() {
    document.getElementById("mainContent").style.backgroundColor = "#c7e6ff";
}

function theme3() {
    document.getElementById("mainContent").style.backgroundColor = "#d8f7c7";
}

function thanksMessage() {
    alert("Thanks for seeing my projects!");
}