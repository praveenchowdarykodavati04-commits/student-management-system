// 1. NOTIFICATION BUTTON
var notificationBtn = document.getElementById("notificationBtn");

notificationBtn.addEventListener("click", function() {
    alert("You have 3 new notifications!");
});


// 2. SIDEBAR MENU ACTIVE EFFECT
var menuItems = document.querySelectorAll(".menu-item");

for (var i = 0; i < menuItems.length; i++) {

    menuItems[i].addEventListener("click", function() {

        // Remove active class from all menu items
        for (var j = 0; j < menuItems.length; j++) {
            menuItems[j].classList.remove("active");
        }

        // Add active class to clicked item
        this.classList.add("active");
    });
}


// 3. DOCUMENT FORM VALIDATION
var documentForm = document.getElementById("documentForm");
var formMessage = document.getElementById("formMessage");

documentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    var studentName = document.getElementById("studentName").value.trim();
    var documentType = document.getElementById("documentType").value;
    var documentFile = document.getElementById("documentFile").files[0];

    // Check empty fields
    if (studentName === "" || documentType === "" || !documentFile) {

        formMessage.textContent = "Please fill all the fields!";
        formMessage.style.color = "red";

    } 
    // Check file size (maximum 2 MB)
    else if (documentFile.size > 2 * 1024 * 1024) {

        formMessage.textContent = "File size must be less than 2 MB!";
        formMessage.style.color = "red";

    } 
    // Check file type
    else if (documentFile.type !== "application/pdf") {

        formMessage.textContent = "Please upload a PDF file only!";
        formMessage.style.color = "red";

    } 
    // Successful validation
    else {

        formMessage.textContent = "Document submitted successfully!";
        formMessage.style.color = "green";

        alert("Thank you, " + studentName + "! Your document is submitted.");

        documentForm.reset();
    }
});


// 4. WELCOME MESSAGE
function showWelcomeMessage() {

    var currentHour = new Date().getHours();
    var message;

    if (currentHour < 12) {
        message = "Good Morning!";
    } 
    else if (currentHour < 17) {
        message = "Good Afternoon!";
    } 
    else {
        message = "Good Evening!";
    }

    console.log(message + " Welcome to CampusConnect.");
}

showWelcomeMessage();


// 5. BACK TO TOP BUTTON
window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        console.log("You are scrolling down the page.");
    }

});