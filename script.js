
// Student Management System

// Function to add a new student
function addStudent() {

    // Get values from input fields
    let name = document.getElementById("name").value.trim();
    let course = document.getElementById("course").value.trim();

    // Validate input fields
    if (name === "" || course === "") {
        alert("Please enter all student details!");
        return;
    }

    // Create a new list item
    let li = document.createElement("li");

    // Display student name and course
    li.textContent = name + " - " + course;

    // Add student to the student list
    document.getElementById("studentList").appendChild(li);

    // Clear input fields
    clearForm();

    // Success message
    alert("Student added successfully!");
}


// Function to clear the form
function clearForm() {

    document.getElementById("name").value = "";
    document.getElementById("course").value = "";

}
