
// Student Management System

// Function to add a new student
function addStudent() {

    // Get input values
    let name = document.getElementById("name").value.trim();

    let course = document.getElementById("course").value.trim();

    // Validate input
    if (name === "" || course === "") {

        alert("Please enter all student details!");

        return;
    }

    // Create a new list item
    let li = document.createElement("li");

    // Store student information
    li.textContent = name + " - " + course;

    // Add student to the list
    document.getElementById("studentList").appendChild(li);

    // Clear input fields
    clearForm();

    // Show success message
    alert("Student added successfully!");

    // Refresh search results if a search is active
    searchStudent();
}


// Function to clear the registration form
function clearForm() {

    document.getElementById("name").value = "";

    document.getElementById("course").value = "";

}


// Function to search students
function searchStudent() {

    // Get search input
    let searchValue = document
        .getElementById("search")
        .value.toLowerCase()
        .trim();

    // Get all student list items
    let students = document
        .getElementById("studentList")
        .getElementsByTagName("li");

    // Search through student records
    for (let i = 0; i < students.length; i++) {

        let studentDetails = students[i]
            .textContent
            .toLowerCase();

        // Show matching students
        if (studentDetails.includes(searchValue)) {

            students[i].style.display = "";

        } else {

            students[i].style.display = "none";

        }
    }
}
