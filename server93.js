// Store courses
let courses = [];

// Add Course
function addCourse() {

    const courseName =
        document.getElementById("courseName").value;

    const instructor =
        document.getElementById("instructor").value;

    if (!courseName || !instructor) {
        alert("Please fill all fields");
        return;
    }

    const course = {
        id: Date.now(),
        courseName: courseName,
        instructor: instructor,
        students: 0
    };

    courses.push(course);

    document.getElementById("courseName").value = "";
    document.getElementById("instructor").value = "";

    displayCourses();
}

// Display Courses
function displayCourses() {

    const courseList =
        document.getElementById("courseList");

    courseList.innerHTML = "";

    courses.forEach(course => {

        courseList.innerHTML += `
            <div class="course-card">
                <h3>${course.courseName}</h3>

                <p>
                    Instructor:
                    ${course.instructor}
                </p>

                <p>
                    Students Enrolled:
                    ${course.students}
                </p>

                <button
                    onclick="enrollStudent(${course.id})">
                    Enroll Student
                </button>

                <button
                    onclick="deleteCourse(${course.id})">
                    Delete
                </button>

                <hr>
            </div>
        `;
    });
}

// Enroll Student
function enrollStudent(id) {

    const course =
        courses.find(c => c.id === id);

    if (course) {
        course.students++;
    }

    displayCourses();
}

// Delete Course
function deleteCourse(id) {

    courses =
        courses.filter(
            course => course.id !== id
        );

    displayCourses();
}

// Search Course
function searchCourse() {

    const keyword =
        document.getElementById("search")
        .value
        .toLowerCase();

    const filtered =
        courses.filter(course =>
            course.courseName
            .toLowerCase()
            .includes(keyword)
        );

    const courseList =
        document.getElementById("courseList");

    courseList.innerHTML = "";

    filtered.forEach(course => {

        courseList.innerHTML += `
            <div class="course-card">
                <h3>${course.courseName}</h3>
                <p>Instructor: ${course.instructor}</p>
                <p>Students: ${course.students}</p>
                <hr>
            </div>
        `;
    });
}