
// Student Management System

// Add Student Function
function addStudent() {

    let name = document.getElementById("name").value.trim();

    let course = document.getElementById("course").value.trim();

    // Validate input
    if (name === "" || course === "") {

        alert("Please enter all student details!");

        return;
    }

    // Create student list item
    let li = document.createElement("li");

    // Student details
    let studentDetails = document.createElement("span");

    studentDetails.textContent = name + " - " + course;

    // Delete button
    let deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";

    deleteButton.onclick = function () {
        deleteStudent(li);
    };

    // Add details and button to list item
    li.appendChild(studentDetails);

    li.appendChild(deleteButton);

    // Add student to list
    document.getElementById("studentList").appendChild(li);

    // Clear form
    clearForm();

    // Refresh search
    searchStudent();

    alert("Student added successfully!");
}


// Clear Form Function
function clearForm() {

    document.getElementById("name").value = "";

    document.getElementById("course").value = "";

}


// Search Student Function
function searchStudent() {

    let searchValue = document
        .getElementById("search")
        .value
        .toLowerCase()
        .trim();

    let students = document
        .getElementById("studentList")
        .getElementsByTagName("li");

    for (let i = 0; i < students.length; i++) {

        let studentDetails = students[i]
            .querySelector("span")
            .textContent
            .toLowerCase();

        if (studentDetails.includes(searchValue)) {

            students[i].style.display = "";

        } else {

            students[i].style.display = "none";

        }
    }
}


// Delete Student Function
function deleteStudent(studentItem) {

    let confirmation = confirm(
        "Are you sure you want to delete this student?"
    );

    if (confirmation) {

        studentItem.remove();

        alert("Student deleted successfully!");

    }
}
