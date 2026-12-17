
 // STUDENT REGISTRATION

const registerForm = document.getElementById("studentRegisterForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("studentName").value.trim();
        const regNo = document.getElementById("registerNo").value.trim();
        const department = document.getElementById("department").value.trim();
        const year = document.getElementById("year").value;
        const semester = document.getElementById("semester").value;
        const password = document.getElementById("registerPassword").value;

        let registeredStudents = JSON.parse(
            localStorage.getItem("registeredStudents") || "[]"
        );

        const alreadyRegistered = registeredStudents.some(function(student) {
            return student.regNo.toLowerCase() === regNo.toLowerCase();
        });

        if (alreadyRegistered) {
            alert("This Register Number is already registered!");
            return;
        }

        const newStudent = {
            name: name,
            regNo: regNo,
            department: department,
            year: year,
            semester: semester,
            password: password
        };

        registeredStudents.push(newStudent);

        localStorage.setItem(
            "registeredStudents",
            JSON.stringify(registeredStudents)
        );

        alert("Registration Successful! Please Login.");

        window.location.href = "student-login.html";
    });
}



// STUDENT LOGIN

const loginForm = document.getElementById("studentLoginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const regNo = document.getElementById("regNo").value.trim();
        const password = document.getElementById("password").value;

        const registeredStudents = JSON.parse(
            localStorage.getItem("registeredStudents") || "[]"
        );

        const student = registeredStudents.find(function(item) {
            return item.regNo === regNo && item.password === password;
        });

        if (student) {
            const currentStudent = {
                name: student.name,
                regNo: student.regNo,
                department: student.department,
                year: student.year,
                semester: student.semester
            };

            localStorage.setItem(
                "studentDetails",
                JSON.stringify(currentStudent)
            );

            alert("Login Successful!");
            window.location.href = "student-dashboard.html";

        } else {
            alert("Invalid Register Number or Password!");
        }
    });
}


// PHOTO PREVIEW

const studentPhoto = document.getElementById("studentPhoto");
const photoPreview = document.getElementById("photoPreview");

let selectedPhoto = "";

if (studentPhoto) {
    studentPhoto.addEventListener("change", function() {

        const file = studentPhoto.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select an image file!");
            studentPhoto.value = "";
            return;
        }

        // Keep image size below 1 MB
        if (file.size > 1024 * 1024) {
            alert("Please select a photo below 1 MB!");
            studentPhoto.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = function(event) {
            selectedPhoto = event.target.result;

            photoPreview.src = selectedPhoto;
            photoPreview.style.display = "block";
        };

        reader.readAsDataURL(file);
    });
}

// SUBJECT ADD / REMOVE FUNCTIONALITY

let enteredSubjects = [];

const subjectInput = document.getElementById("subjectInput");
const addSubjectBtn = document.getElementById("addSubjectBtn");
const subjectList = document.getElementById("subjectList");

function displaySubjects() {

    if (!subjectList) return;

    subjectList.innerHTML = "";

    enteredSubjects.forEach(function(subject, index) {

        const subjectItem = document.createElement("div");

        subjectItem.style.display = "flex";
        subjectItem.style.justifyContent = "space-between";
        subjectItem.style.alignItems = "center";
        subjectItem.style.padding = "10px";
        subjectItem.style.marginBottom = "8px";
        subjectItem.style.background = "#f0f4ff";
        subjectItem.style.borderRadius = "6px";

        const subjectName = document.createElement("span");
        subjectName.textContent = subject;

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.textContent = "Remove";

        removeBtn.addEventListener("click", function() {
            enteredSubjects.splice(index, 1);
            displaySubjects();
        });

        subjectItem.appendChild(subjectName);
        subjectItem.appendChild(removeBtn);

        subjectList.appendChild(subjectItem);
    });
}

if (addSubjectBtn && subjectInput) {

    addSubjectBtn.addEventListener("click", function() {

        const subject = subjectInput.value.trim();

        if (subject === "") {
            alert("Please enter a subject name!");
            return;
        }

        const alreadyExists = enteredSubjects.some(
            item => item.toLowerCase() === subject.toLowerCase()
        );

        if (alreadyExists) {
            alert("This subject is already added!");
            return;
        }

        enteredSubjects.push(subject);

        subjectInput.value = "";

        displaySubjects();
    });
}



// DYNAMIC TEACHER LOGIN

const teacherLoginForm = document.getElementById("teacherLoginForm");

if (teacherLoginForm) {

    teacherLoginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const teacherId = document.getElementById("teacherId").value.trim();

        const password = document.getElementById("teacherPassword").value;

        const teachers = JSON.parse(
            localStorage.getItem("registeredTeachers") || "[]"
        );

        const matchedTeacher = teachers.find(function(teacher) {

            return teacher.teacherId === teacherId &&
                   teacher.password === password;

        });

        if (matchedTeacher) {

            localStorage.setItem("currentTeacher", matchedTeacher.teacherId);

            alert("Teacher Login Successful!");

            window.location.href = "teacher-dashboard.html";

        } else {

            alert("Invalid Teacher ID or Password!");

        }

    });

}


// NO DUE APPLICATION SUBMISSION

const noDueForm = document.getElementById("noDueForm");

if (noDueForm) {

    noDueForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get selected subjects
        const subjects = [...enteredSubjects];

        if (subjects.length === 0) {
            alert("Please add at least one subject!");
            return;
        }
        const studentDetails = JSON.parse(
    localStorage.getItem("studentDetails") || "null"
);

if (!studentDetails) {
    alert("Please login first!");
    return;
}

const regNo = studentDetails.regNo;
const name = studentDetails.name;
const department = studentDetails.department;
const year = studentDetails.year;
const semester = studentDetails.semester;
        const reason = document.getElementById("reason").value;

        if (studentPhoto && !selectedPhoto) {
            alert("Please upload your student photo!");
            return;
        }

        // Get department-wise teacher mapping
const mappings = JSON.parse(
    localStorage.getItem("subjectTeacherMapping") || "{}"
);

const departmentKey = department.trim().toUpperCase();

const departmentMappings = mappings[departmentKey] || {};

const assignedTeachers = {};

const unassignedSubjects = [];

subjects.forEach(function(subject) {

    const subjectKey = subject.trim().toLowerCase();

    const matchedSubject = Object.keys(departmentMappings).find(function(item) {
        return item.trim().toLowerCase() === subjectKey;
    });

    if (matchedSubject) {
        assignedTeachers[subject] = departmentMappings[matchedSubject];
    } else {
        unassignedSubjects.push(subject);
    }

});

// Stop submission if any subject has no assigned teacher
if (unassignedSubjects.length > 0) {
    alert(
        "Teacher not assigned for: " +
        unassignedSubjects.join(", ") +
        ". Please contact your department staff."
    );
    return;
}

const application = {
    name: name,
    regNo: regNo,
    department: department,
    year: year,
    semester: semester,
    reason: reason,
    subjects: subjects,
    assignedTeachers: assignedTeachers,
    photo: selectedPhoto,
    status: "Pending",
    applicationId: Date.now(),
    submittedAt: new Date().toLocaleDateString()
};

        try {

            localStorage.setItem(
                "noDueApplication",
                JSON.stringify(application)
            );

            let history = JSON.parse(
                localStorage.getItem("applicationHistory") || "[]"
            );

            history.push(application);

            localStorage.setItem(
                "applicationHistory",
                JSON.stringify(history)
            );

            alert("Application Submitted Successfully!");

            window.location.href = "student-dashboard.html";

        } catch (error) {

            alert("Unable to save application. Please try a smaller photo.");

        }

    });

}

// TEACHER DASHBOARD

const viewApplicationsBtn = document.getElementById("viewApplications");
const applicationsList = document.getElementById("applicationsList");

if (viewApplicationsBtn) {
    viewApplicationsBtn.addEventListener("click", function() {
        displayApplication();
    });
}

// DISPLAY ASSIGNED APPLICATIONS


function displayApplication() {

    const currentTeacher = localStorage.getItem("currentTeacher");

    const allApplications = JSON.parse(
        localStorage.getItem("applicationHistory") || "[]"
    );

    // Get latest application of each student
    const latestByStudent = {};

    allApplications.forEach(function(app) {

        const key = (app.regNo || "").toLowerCase();

        if (!key) return;

        if (
            !latestByStudent[key] ||
            Number(app.applicationId) >
            Number(latestByStudent[key].applicationId)
        ) {
            latestByStudent[key] = app;
        }
    });

    const applications = Object.values(latestByStudent);

    const assignedApplications = [];

    applications.forEach(function(application) {

        const assignedTeachers = application.assignedTeachers || {};

        const mySubjects = (application.subjects || []).filter(
            function(subject) {
                return assignedTeachers[subject] === currentTeacher;
            }
        );

        if (mySubjects.length > 0) {
            assignedApplications.push({
                application: application,
                subjects: mySubjects
            });
        }
    });

    if (assignedApplications.length === 0) {
        applicationsList.innerHTML =
            "<p>No applications assigned to you yet.</p>";
        return;
    }

    applicationsList.innerHTML = assignedApplications.map(
        function(item) {

            const app = item.application;

            const subjectHTML = item.subjects.map(
                function(subject) {

                    const status =
                        (app.subjectStatus || {})[subject] || "Pending";

                    const reason =
                        (app.subjectReasons || {})[subject] || "";

                    return `
                        <li>
                            <strong>${subject}</strong>

                            <p>Status: ${status}</p>

                            ${status === "Rejected"
                                ? `<p>Reason: ${reason}</p>`
                                : ""}

                            <button type="button"
                                onclick="updateSubjectStatus(${app.applicationId}, '${subject}', 'Approved')">
                                Approve
                            </button>

                            <button type="button"
                                onclick="updateSubjectStatus(${app.applicationId}, '${subject}', 'Rejected')">
                                Reject
                            </button>
                        </li>
                    `;
                }
            ).join("");

            return `
                <div class="application-card">

                    <h3>Student Application</h3>

                    <p><strong>Name:</strong> ${app.name}</p>

                    <p><strong>Register Number:</strong> ${app.regNo}</p>

                    <p><strong>Department:</strong> ${app.department}</p>

                    <p><strong>Year:</strong> ${app.year}</p>

                    <p><strong>Semester:</strong> ${app.semester}</p>

                    <h3>My Assigned Subjects</h3>

                    <ul>${subjectHTML}</ul>

                </div>
            `;
        }
    ).join("");
}


// UPDATE INDIVIDUAL SUBJECT STATUS

function updateSubjectStatus(appId, subject, newStatus) {

    const applications = JSON.parse(
        localStorage.getItem("applicationHistory") || "[]"
    );

    const appIndex = applications.findIndex(
        app => app.applicationId === appId
    );

    if (appIndex === -1) {
        alert("Application not found!");
        return;
    }

    const application = applications[appIndex];
    if (!application.subjectStatus) {
        application.subjectStatus = {};
    }

    if (!application.subjectReasons) {
        application.subjectReasons = {};
    }

    let reason = "";

    // Ask reason only when teacher rejects
    if (newStatus === "Rejected") {

        reason = prompt("Please enter the rejection reason:");

        if (reason === null || reason.trim() === "") {
            alert("Rejection reason is required!");
            return;
        }

    }

    application.subjectStatus[subject] = newStatus;

    if (newStatus === "Rejected") {
        application.subjectReasons[subject] = reason.trim();
    } else {
        delete application.subjectReasons[subject];
    }

    // Update overall application status
    const allSubjects = application.subjects || [];

    const statuses = allSubjects.map(subject =>
        application.subjectStatus[subject] || "Pending"
    );

    if (statuses.includes("Rejected")) {
        application.status = "Rejected";
    } else if (statuses.length > 0 &&
        statuses.every(status => status === "Approved")) {
        application.status = "Approved";
    } else {
        application.status = "Pending";
    }

    localStorage.setItem(
        "applicationHistory",
        JSON.stringify(applications)
    );

    const latestApplication = JSON.parse(
        localStorage.getItem("noDueApplication") || "null"
    );

    if (latestApplication &&
        latestApplication.applicationId === application.applicationId) {

        localStorage.setItem(
            "noDueApplication",
            JSON.stringify(application)
        );
    }

    alert(subject + " " + newStatus + " Successfully!");

    displayApplication();
}




// UPDATE APPLICATION STATUS

function updateApplicationStatus(newStatus) {

    const application = JSON.parse(
        localStorage.getItem("noDueApplication")
    );

    if (!application) {
        alert("No application found!");
        return;
    }

    application.status = newStatus;

    localStorage.setItem(
        "noDueApplication",
        JSON.stringify(application)
    );

    alert("Application " + newStatus + " Successfully!");

    displayApplication();
}

// MY PROFILE PAGE

const profileName = document.getElementById("profileName");

if (profileName) {

    const student = JSON.parse(
        localStorage.getItem("studentDetails")
    );

    const application = JSON.parse(
        localStorage.getItem("noDueApplication")
    );

    if (student) {

        profileName.textContent = student.name;

        document.getElementById("profileRegNo").textContent = student.regNo;
        document.getElementById("profileDepartment").textContent = student.department;
        document.getElementById("profileYear").textContent = student.year;
        document.getElementById("profileSemester").textContent = student.semester;

    } else {
        profileName.textContent = "Please login first";
    }

    // Display student photo
    if (application && application.photo) {

        const profilePhoto = document.getElementById("profilePhoto");

        profilePhoto.src = application.photo;
        profilePhoto.style.display = "block";
    }
}

// EDIT PROFILE FUNCTIONALITY

const editProfileBtn = document.getElementById("editProfileBtn");
const saveProfileBtn = document.getElementById("saveProfileBtn");

if (editProfileBtn && saveProfileBtn) {

    const phoneDisplay = document.getElementById("profilePhone");
    const emailDisplay = document.getElementById("profileEmail");

    const editForm = document.getElementById("editProfileForm");
    const phoneInput = document.getElementById("editPhone");
    const emailInput = document.getElementById("editEmail");

    // Load saved contact details
    const savedContact = JSON.parse(
        localStorage.getItem("studentContact") || "{}"
    );

    phoneDisplay.textContent = savedContact.phone || "Not added";
    emailDisplay.textContent = savedContact.email || "Not added";

    // Open edit form
    editProfileBtn.addEventListener("click", function() {

        phoneInput.value = savedContact.phone || "";
        emailInput.value = savedContact.email || "";

        editForm.style.display = "block";
    });

    // Save contact details
    saveProfileBtn.addEventListener("click", function() {

        const phone = phoneInput.value.trim();
        const email = emailInput.value.trim();

        if (!phone || !email) {
            alert("Please enter both phone number and email!");
            return;
        }

        const contact = {
            phone: phone,
            email: email
        };

        localStorage.setItem(
            "studentContact",
            JSON.stringify(contact)
        );

        phoneDisplay.textContent = phone;
        emailDisplay.textContent = email;

        editForm.style.display = "none";

        alert("Profile Updated Successfully!");
    });
}


// DEPARTMENT STAFF DASHBOARD

const viewStaffApplicationsBtn = document.getElementById("viewStaffApplications");
const staffApplicationsList = document.getElementById("staffApplicationsList");

if (viewStaffApplicationsBtn) {

    viewStaffApplicationsBtn.addEventListener("click", function() {
        displayStaffApplications();
    });

}

function displayStaffApplications() {

    const allApplications = JSON.parse(
        localStorage.getItem("applicationHistory") || "[]"
    );

    // Get only the latest application of each student
    const latestByStudent = {};

    allApplications.forEach(function(app) {
        const key = (app.regNo || "").trim().toUpperCase();

        if (!key) return;

        if (
            !latestByStudent[key] ||
            Number(app.applicationId) > Number(latestByStudent[key].applicationId)
        ) {
            latestByStudent[key] = app;
        }
    });

    const applications = Object.values(latestByStudent);

    if (applications.length === 0) {
        staffApplicationsList.innerHTML =
            "<p>No student applications available.</p>";
        return;
    }

    // DISPLAY STUDENT APPLICATIONS

const teachers = JSON.parse(
    localStorage.getItem("registeredTeachers") || "[]"
);

staffApplicationsList.innerHTML = applications.map(function(app, index) {

    const subjects = Array.isArray(app.subjects) ? app.subjects : [];

    const subjectHTML = subjects.map(function(subject) {

        const assignedTeacherId =
            (app.assignedTeachers || {})[subject] || "";

        const teacher = teachers.find(function(item) {
            return item.teacherId === assignedTeacherId;
        });

        const status =
            (app.subjectStatus || {})[subject] || "Pending";

        return `
            <div class="subject-assignment">

                <p><strong>${subject}</strong></p>

                <p>
                    Assigned Teacher:
                    ${teacher ? teacher.name : "Not Assigned"}
                </p>

                <p>Status: ${status}</p>

            </div>
        `;

    }).join("");

    return `
        <div class="dashboard">

            <h3>Application ${index + 1}</h3>

            <p><strong>Student Name:</strong> ${app.name}</p>

            <p><strong>Register Number:</strong> ${app.regNo}</p>

            <p><strong>Department:</strong> ${app.department}</p>

            <p><strong>Year:</strong> ${app.year}</p>

            <p><strong>Semester:</strong> ${app.semester}</p>

            <h3>Subject Assignment Details</h3>

            ${subjectHTML || "<p>No subjects added.</p>"}

        </div>
    `;

}).join("");
}
// STUDENT APPLICATION STATUS

const applicationStatus = document.getElementById("applicationStatus");

if (applicationStatus) {

    const applications = JSON.parse(
        localStorage.getItem("applicationHistory") || "[]"
    );

    const student = JSON.parse(
        localStorage.getItem("studentDetails") || "null"
    );

    const myApplication = applications
        .filter(app => student && app.regNo === student.regNo)
        .slice(-1)[0];

    if (!myApplication) {

        applicationStatus.innerHTML =
            "<p>No application submitted yet.</p>";

    } else {

        const subjects = myApplication.subjects || [];

        const subjectHTML = subjects.map(subject => {

            const status = (myApplication.subjectStatus || {})[subject] || "Pending";
const reason = (myApplication.subjectReasons || {})[subject] || "";
            return `
    <div class="dashboard">
        <h3>${subject}</h3>
        <p>Status: <strong>${status}</strong></p>

        ${status === "Rejected" ? `
            <p><strong>Rejection Reason:</strong> ${reason}</p>
        ` : ""}
    </div>
`;
        }).join("");

        applicationStatus.innerHTML = `
            <h3>Student Name: ${myApplication.name}</h3>
            <p>Register Number: ${myApplication.regNo}</p>
            <p>Overall Status: ${myApplication.status || "Pending"}</p>

            <h3>Subject-wise Status</h3>

            ${subjectHTML}
        `;
    }
}

// STUDENT DASHBOARD NAME

const dashboardStudentName = document.getElementById("dashboardStudentName");

if (dashboardStudentName) {
    const student = JSON.parse(
        localStorage.getItem("studentDetails") || "null"
    );

    if (student) {
        dashboardStudentName.textContent = student.name;
    }
}

// AUTO-FILL STUDENT DETAILS IN APPLICATION FORM

const applicationName = document.getElementById("registerNumber");

if (applicationName) {

    const student = JSON.parse(
        localStorage.getItem("studentDetails") || "null"
    );

    if (!student) {
        alert("Please login first!");
        window.location.href = "student-login.html";

    } else {
        document.getElementById("studentName").value = student.name;
        document.getElementById("registerNumber").value = student.regNo;
        document.getElementById("department").value = student.department;
        document.getElementById("year").value = student.year;
        document.getElementById("semester").value = student.semester;
    }
}

// Department Staff Login
const staffLoginForm = document.getElementById("staffLoginForm");

if (staffLoginForm) {
    staffLoginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const staffId = document.getElementById("staffId").value.trim();
        const password = document.getElementById("staffPassword").value;

        if (staffId === "S001" && password === "staff123") {
            alert("Staff Login Successful!");
            window.location.href = "staff-dashboard.html";
        } else {
            alert("Invalid Staff ID or Password!");
        }
    });
}

// TEACHER REGISTRATION

const addTeacherForm = document.getElementById("addTeacherForm");

function displayTeachers() {

    const teacherList = document.getElementById("teacherList");

    if (!teacherList) return;

    const teachers = JSON.parse(
        localStorage.getItem("registeredTeachers") || "[]"
    );

    if (teachers.length === 0) {
        teacherList.innerHTML = "<p>No teachers added yet.</p>";
        return;
    }

    teacherList.innerHTML = teachers.map(function(teacher) {
        return `
            <div class="teacher-card">
                <h4>${teacher.name}</h4>
                <p>Teacher ID: ${teacher.teacherId}</p>
                <p>Department: ${teacher.department}</p>
            </div>
        `;
    }).join("");
}

if (addTeacherForm) {

    addTeacherForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("teacherName").value.trim();
        const teacherId = document.getElementById("newTeacherId").value.trim();
        const password = document.getElementById("newTeacherPassword").value;
        const department = document.getElementById("teacherDepartment").value.trim();

        let teachers = JSON.parse(
            localStorage.getItem("registeredTeachers") || "[]"
        );

        const alreadyExists = teachers.some(function(teacher) {
            return teacher.teacherId.toLowerCase() === teacherId.toLowerCase();
        });

        if (alreadyExists) {
            alert("This Teacher ID already exists!");
            return;
        }

        const newTeacher = {
            name: name,
            teacherId: teacherId,
            password: password,
            department: department
        };

        teachers.push(newTeacher);

        localStorage.setItem(
            "registeredTeachers",
            JSON.stringify(teachers)
        );

        alert("Teacher Added Successfully!");

        addTeacherForm.reset();

        displayTeachers();
    });
}

displayTeachers();

// SUBJECT - TEACHER MAPPING

const assignmentDepartmentInput = document.getElementById("assignmentDepartment");
const subjectTeacherDropdown = document.getElementById("subjectTeacher");

function filterTeachersByDepartment() {
    if (!assignmentDepartmentInput || !subjectTeacherDropdown) return;

    const department = assignmentDepartmentInput.value.trim().toUpperCase();

    const teachers = JSON.parse(localStorage.getItem("registeredTeachers") || "[]");

    subjectTeacherDropdown.innerHTML = '<option value="">Select Teacher</option>';

    if (!department) return;

    const filteredTeachers = teachers.filter(function(teacher) {
        return teacher.department.trim().toUpperCase() === department;
    });

    filteredTeachers.forEach(function(teacher) {
        const option = document.createElement("option");
        option.value = teacher.teacherId;
        option.textContent = teacher.name + " (" + teacher.teacherId + ")";
        subjectTeacherDropdown.appendChild(option);
    });

    if (filteredTeachers.length === 0) {
        subjectTeacherDropdown.innerHTML = '<option value="">No teachers in this department</option>';
    }
}

function displaySubjectAssignments() {
    const assignmentList = document.getElementById("subjectAssignmentList");
    if (!subjectTeacherDropdown || !assignmentList) return;

    const teachers = JSON.parse(localStorage.getItem("registeredTeachers") || "[]");
    const assignments = JSON.parse(localStorage.getItem("subjectTeacherMapping") || "{}");

    filterTeachersByDepartment();

    let html = "";

    Object.keys(assignments).forEach(function(department) {
        Object.keys(assignments[department]).forEach(function(subject) {
            const teacher = teachers.find(function(item) {
                return item.teacherId === assignments[department][subject];
            });

            html += `
                <div class="teacher-card">
                    <strong>${subject}</strong>
                    <p>Department: ${department}</p>
                    <p>Teacher: ${teacher ? teacher.name : "Teacher not found"}</p>
                </div>`;
        });
    });

    assignmentList.innerHTML = html || "<p>No subject assignments yet.</p>";
}

if (assignmentDepartmentInput) {
    assignmentDepartmentInput.addEventListener("input", filterTeachersByDepartment);
}

const subjectAssignmentForm = document.getElementById("subjectAssignmentForm");

if (subjectAssignmentForm) {
    subjectAssignmentForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const department = assignmentDepartmentInput.value.trim().toUpperCase();
        const subject = document.getElementById("subjectName").value.trim();
        const teacherId = subjectTeacherDropdown.value;

        if (!department || !subject || !teacherId) {
            alert("Enter department, subject and select teacher!");
            return;
        }

        const teachers = JSON.parse(localStorage.getItem("registeredTeachers") || "[]");

        const teacher = teachers.find(function(item) {
            return item.teacherId === teacherId;
        });

        if (!teacher || teacher.department.trim().toUpperCase() !== department) {
            alert("Please select a teacher from the entered department!");
            return;
        }

        const assignments = JSON.parse(localStorage.getItem("subjectTeacherMapping") || "{}");

        if (!assignments[department]) {
            assignments[department] = {};
        }

        assignments[department][subject] = teacherId;

        localStorage.setItem("subjectTeacherMapping", JSON.stringify(assignments));

        alert("Teacher assigned successfully!");

        subjectAssignmentForm.reset();
        displaySubjectAssignments();
    });
}

displaySubjectAssignments();