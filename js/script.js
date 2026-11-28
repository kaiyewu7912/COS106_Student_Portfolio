
/* =========================================
   ACADEMIC PLANNER
========================================= */

const taskForm = document.getElementById("taskForm");

if (taskForm) {

    const taskInput = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");
    const totalTasks = document.getElementById("totalTasks");
    const completedTasks = document.getElementById("completedTasks");
    const pendingTasks = document.getElementById("pendingTasks");
    const taskCount = document.getElementById("taskCount");
    const plannerMessage = document.getElementById("plannerMessage");

    let tasks = [];

    try {
        tasks = JSON.parse(localStorage.getItem("academicTasks")) || [];

        if (!Array.isArray(tasks)) {
            tasks = [];
        }
    } catch (error) {
        tasks = [];
    }

    function saveTasks() {
        localStorage.setItem("academicTasks", JSON.stringify(tasks));
    }

    function updateStats() {

        const completed = tasks.filter(task => task.completed).length;
        const pending = tasks.length - completed;

        totalTasks.textContent = tasks.length;
        completedTasks.textContent = completed;
        pendingTasks.textContent = pending;

        taskCount.textContent =
            tasks.length + (tasks.length === 1 ? " Task" : " Tasks");
    }

    function displayTasks() {

        taskList.innerHTML = "";

        if (tasks.length === 0) {

            taskList.innerHTML = `
                <div class="empty-tasks">
                    <span>✦</span>
                    <h4>No tasks added yet</h4>
                    <p>Your academic activities will appear here.</p>
                </div>
            `;

            updateStats();
            return;
        }

        tasks.forEach(task => {

            const taskItem = document.createElement("div");

            taskItem.className = task.completed
                ? "task-item completed"
                : "task-item";

            const taskMain = document.createElement("div");
            taskMain.className = "task-item-main";

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.className = "task-checkbox";
            checkbox.checked = Boolean(task.completed);

            checkbox.setAttribute(
                "aria-label",
                "Mark " + task.text + " as completed"
            );

            const taskText = document.createElement("span");
            taskText.className = "task-text";
            taskText.textContent = task.text;

            const status = document.createElement("span");

            status.className = task.completed
                ? "task-status completed-status"
                : "task-status pending-status";

            status.textContent = task.completed
                ? "Completed"
                : "Pending";

            checkbox.addEventListener("change", () => {

                task.completed = checkbox.checked;

                saveTasks();
                displayTasks();

                plannerMessage.textContent = task.completed
                    ? "Task marked as completed."
                    : "Task moved back to pending.";
            });

            taskMain.appendChild(checkbox);
            taskMain.appendChild(taskText);
            taskMain.appendChild(status);

            const deleteButton = document.createElement("button");

            deleteButton.className = "delete-task";
            deleteButton.textContent = "Delete";
            deleteButton.type = "button";

            deleteButton.setAttribute("aria-label", "Delete task");

            deleteButton.addEventListener("click", () => {

                tasks = tasks.filter(item => item.id !== task.id);

                saveTasks();
                displayTasks();

                plannerMessage.textContent = "Task deleted.";
            });

            taskItem.appendChild(taskMain);
            taskItem.appendChild(deleteButton);

            taskList.appendChild(taskItem);
        });

        updateStats();
    }

    taskForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const taskText = taskInput.value.trim();

        if (taskText === "") {

            plannerMessage.textContent = "Please enter a task.";
            plannerMessage.style.color = "#E6A2A2";

            alert("Please enter a task.");

            taskInput.focus();
            return;
        }

        tasks.push({
            id: Date.now() + Math.random(),
            text: taskText,
            completed: false
        });

        saveTasks();
        displayTasks();

        taskInput.value = "";

        plannerMessage.textContent = "Task added successfully.";
        plannerMessage.style.color = "#D8B66A";
    });

    displayTasks();
}


/* =========================================
   CONTACT FORM VALIDATION
========================================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone");
    const messageInput = document.getElementById("message");
    const formMessage = document.getElementById("formMessage");

    // APPROVED EMAIL DOMAINS
    const allowedEmailDomains = [
        "gmail.com",
        "googlemail.com",
        "hotmail.com",
        "hotmail.co.uk",
        "outlook.com",
        "outlook.co.uk",
        "live.com",
        "live.co.uk",
        "msn.com",
        "yahoo.com",
        "yahoo.co.uk",
        "icloud.com",
        "me.com",
        "aol.com",
        "proton.me",
        "protonmail.com",
        "miva.edu.ng",
        "miva.university"
    ];

    // EMAIL FORMAT
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // NIGERIAN PHONE NUMBER FORMAT
    // 11 digits beginning with 0 OR 13 digits beginning with 234
    const phonePattern = /^(0\d{10}|234\d{10})$/;


    // DISPLAY ERROR MESSAGE
    function showError(message, field) {

        formMessage.textContent = message;
        formMessage.style.display = "block";
        formMessage.style.color = "#E6A2A2";
        formMessage.style.background = "rgba(230, 162, 162, 0.12)";
        formMessage.style.padding = "15px";
        formMessage.style.marginTop = "15px";
        formMessage.style.borderRadius = "6px";

        if (field) {
            field.style.border = "2px solid #E6A2A2";
            field.focus();
        }

        alert(message);
    }


    // DISPLAY SUCCESS MESSAGE
    function showSuccess(message) {

        formMessage.textContent = message;
        formMessage.style.display = "block";
        formMessage.style.color = "#D8B66A";
        formMessage.style.background = "rgba(216, 182, 106, 0.12)";
        formMessage.style.padding = "15px";
        formMessage.style.marginTop = "15px";
        formMessage.style.borderRadius = "6px";

        alert(message);
    }


    // CONTACT FORM SUBMISSION
    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim().toLowerCase();
        const phone = phoneInput.value.trim();
        const message = messageInput.value.trim();

        const fields = [
            nameInput,
            emailInput,
            phoneInput,
            messageInput
        ];

        // CLEAR PREVIOUS ERRORS
        fields.forEach(field => {
            field.style.border = "";
            field.removeAttribute("aria-invalid");
        });

        formMessage.textContent = "";
        formMessage.style.display = "none";


        // CHECK NAME
        if (!name) {

            showError(
                "Please enter your full name.",
                nameInput
            );

            return;
        }


        // CHECK EMAIL
        if (!email) {

            showError(
                "Please enter your email address.",
                emailInput
            );

            return;
        }


        // CHECK EMAIL FORMAT
        if (!emailPattern.test(email)) {

            showError(
                "Please enter a properly formatted email address.",
                emailInput
            );

            return;
        }


        // CHECK APPROVED EMAIL DOMAIN
        const emailDomain = email.split("@")[1];

        if (!allowedEmailDomains.includes(emailDomain)) {

            showError(
                "This email provider is not supported. Please use Gmail, Hotmail, Outlook, Yahoo, iCloud or an approved Miva email address.",
                emailInput
            );

            return;
        }


        // CHECK PHONE
        if (!phone) {

            showError(
                "Please enter your phone number.",
                phoneInput
            );

            return;
        }


        // CHECK NIGERIAN PHONE NUMBER LENGTH AND FORMAT
        if (!phonePattern.test(phone)) {

            showError(
                "Invalid phone number. Enter 11 digits beginning with 0, or 13 digits beginning with 234.",
                phoneInput
            );

            return;
        }


        // CHECK MESSAGE
        if (!message) {

            showError(
                "Please enter your message.",
                messageInput
            );

            return;
        }


        // SUCCESSFUL VALIDATION
        showSuccess(
            "Success! Your contact form has passed all validation checks."
        );

        contactForm.reset();

        fields.forEach(field => {
            field.style.border = "";
        });

    });

}
