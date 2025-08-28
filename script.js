let questionsArray = [
    {
        id: "question1",
        question: "What would you like to use ClickUp for?",
        required: true,
        options: [
            { id: 1, text: "Work", next: "question2" },
            { id: 2, text: "Personal", next: "question2" },
            { id: 3, text: "School", next: "question2" }
        ],
        text: "",
    },
    {
        id: "question2",
        question: "What would you like to manage?",
        required: true,
        options: [
            { id: 1, text: "IT", next: "itOptions" },
            { id: 2, text: "Marketing", next: "marketingOptions" },
            { id: 3, text: "Sales & CRM", next: "salesOptions" },
            { id: 4, text: "PMO", next: "pmoOptions" },
            { id: 5, text: "Support", next: "question4" },
            { id: 6, text: "Software Development", next: "softwareOptions" },
            { id: 7, text: "HR & Recruiting", next: "hrOptions" },
            { id: 8, text: "Professional Services", next: "servicesOptions" },
            { id: 9, text: "Creative & Design", next: "creativeOptions" },
            { id: 10, text: "Operations", next: "operationsOptions" },
            { id: 11, text: "Finance & Accounting", next: "financeOptions" },
            { id: 12, text: "Personal Use", next: "personalOptions" },
            { id: 13, text: "Startup", next: "startupOptions" },
            { id: 14, text: "Other", next: "question4" }
        ],
        text: "Don't worry, you can always add more in the future."
    },
    {
        id: "itOptions",
        question: "Select what you'd like to focus on first",
        required: true,
        multiple: true,
        options: [
            { id: 1, text: "Knowledge & documentation", next: "question4" },
            { id: 2, text: "Goals and strategy", next: "question4" },
            { id: 3, text: "Asset management", next: "question4" },
            { id: 4, text: "IT service desk", next: "question4" },
            { id: 5, text: "Project management", next: "question4" },
            { id: 6, text: "Employee onboarding & offboarding", next: "question4" },
            { id: 7, text: "Requests and approvals", next: "question4" }
        ],
        text: "Help us tailor the best experience for you."
    },
    {
        id: "marketingOptions",
        question: "Select what you'd like to focus on first",
        required: true,
        multiple: true,
        options: [
            { id: 1, text: "Goals and strategy", next: "question4" },
            { id: 2, text: "Website management", next: "question4" },
            { id: 3, text: "Event management", next: "question4" },
            { id: 4, text: "Content management", next: "question4" },
            { id: 5, text: "Project management", next: "question4" },
            { id: 6, text: "Social media", next: "question4" },
            { id: 7, text: "Campaign tracking", next: "question4" }
        ],
        text: "Help us tailor the best experience for you."
    },
    {
        id: "salesOptions",
        question: "Select what you'd like to focus on first",
        required: true,
        multiple: true,
        options: [
            { id: 1, text: "Goals and strategy", next: "question4" },
            { id: 2, text: "Sales pipeline", next: "question4" },
            { id: 3, text: "CRM", next: "question4" },
            { id: 4, text: "Quotes and invoices", next: "question4" },
            { id: 5, text: "Lead management", next: "question4" },
            { id: 6, text: "Marketing activities", next: "question4" },
            { id: 7, text: "Project management", next: "question4" }
        ],
        text: "Help us tailor the best experience for you."
    },
    {
        id: "pmoOptions",
        question: "Select what you'd like to focus on first",
        required: true,
        multiple: true,
        options: [
            { id: 1, text: "Goals and strategy", next: "question4" },
            { id: 2, text: "Resource & time management", next: "question4" },
            { id: 3, text: "Requests and approvals", next: "question4" },
            { id: 4, text: "Project management", next: "question4" },
            { id: 5, text: "Daily operations", next: "question4" },
            { id: 6, text: "Portfolio management", next: "question4" }
        ],
        text: "Help us tailor the best experience for you."
    },
    {
        id: "softwareOptions",
        question: "Select what you'd like to focus on first",
        required: true,
        multiple: true,
        options: [
            { id: 1, text: "Sprint & Backlog Management", next: "question4" },
            { id: 2, text: "Feature Requests", next: "question4" },
            { id: 3, text: "Bug Tracking", next: "question4" },
            { id: 4, text: "Project management", next: "question4" },
            { id: 5, text: "Goals and strategy", next: "question4" },
            { id: 6, text: "Roadmap Planning", next: "question4" },
            { id: 7, text: "Kanban", next: "question4" }
        ],
        text: "Help us tailor the best experience for you."
    },
    {
        id: "hrOptions",
        question: "Select what you'd like to focus on first",
        required: true,
        multiple: true,
        options: [
            { id: 1, text: "Training management", next: "question4" },
            { id: 2, text: "Recruiting & talent acquisition", next: "question4" },
            { id: 3, text: "Project management", next: "question4" },
            { id: 4, text: "Employee experience", next: "question4" },
            { id: 5, text: "Requests and approvals", next: "question4" },
            { id: 6, text: "Employee onboarding & offboarding", next: "question4" },
            { id: 7, text: "Employee performance management", next: "question4" }
        ],
        text: "Help us tailor the best experience for you."
    },
    {
        id: "servicesOptions",
        question: "Select what you'd like to focus on first",
        required: true,
        multiple: true,
        options: [
            { id: 1, text: "Contract management", next: "question4" },
            { id: 2, text: "Daily operations", next: "question4" },
            { id: 3, text: "CRM", next: "question4" },
            { id: 4, text: "Goals and strategy", next: "question4" },
            { id: 5, text: "Resource & time management", next: "question4" },
            { id: 6, text: "Project management", next: "question4" },
            { id: 7, text: "Client onboarding & lifecycle management", next: "question4" }
        ],
        text: "Help us tailor the best experience for you."
    },
    {
        id: "creativeOptions",
        question: "Select what you'd like to focus on first",
        required: true,
        multiple: true,
        options: [
            { id: 1, text: "Content management", next: "question4" },
            { id: 2, text: "Goals and strategy", next: "question4" },
            { id: 3, text: "Daily operations", next: "question4" },
            { id: 4, text: "Content calendar", next: "question4" },
            { id: 5, text: "Requests and approvals", next: "question4" },
            { id: 6, text: "CRM", next: "question4" },
            { id: 7, text: "Project management", next: "question4" }
        ],
        text: "Help us tailor the best experience for you."
    },
    {
        id: "operationsOptions",
        question: "Select what you'd like to focus on first",
        required: true,
        multiple: true,
        options: [
            { id: 1, text: "Event management", next: "question4" },
            { id: 2, text: "Daily operations", next: "question4" },
            { id: 3, text: "Goals and strategy", next: "question4" },
            { id: 4, text: "Portfolio management", next: "question4" },
            { id: 5, text: "Vendor & Contract Management", next: "question4" },
            { id: 6, text: "Asset & inventory management", next: "question4" },
            { id: 7, text: "Project management", next: "question4" }
        ],
        text: "Help us tailor the best experience for you."
    },
    {
        id: "financeOptions",
        question: "Select what you'd like to focus on first",
        required: true,
        multiple: true,
        options: [
            { id: 1, text: "Budget management", next: "question4" },
            { id: 2, text: "Requests and approvals", next: "question4" },
            { id: 3, text: "Payroll task management", next: "question4" },
            { id: 4, text: "Billing and invoicing", next: "question4" },
            { id: 5, text: "Client & contract management", next: "question4" },
            { id: 6, text: "Project management", next: "question4" },
            { id: 7, text: "Month end close", next: "question4" }
        ],
        text: "Help us tailor the best experience for you."
    },
    {
        id: "personalOptions",
        question: "Select what you'd like to focus on first",
        required: true,
        multiple: true,
        options: [
            { id: 1, text: "Personal finance", next: "question4" },
            { id: 2, text: "Personal productivity", next: "question4" },
            { id: 3, text: "Travel planning", next: "question4" },
            { id: 4, text: "Event management", next: "question4" },
            { id: 5, text: "Career & professional development", next: "question4" },
            { id: 6, text: "Home management", next: "question4" },
            { id: 7, text: "Health & fitness", next: "question4" }
        ],
        text: "Help us tailor the best experience for you."
    },
    {
        id: "startupOptions",
        question: "Select what you'd like to focus on first",
        required: true,
        multiple: true,
        options: [
            { id: 1, text: "Knowledge & documentation", next: "question4" },
            { id: 2, text: "Client projects", next: "question4" },
            { id: 3, text: "Project management", next: "question4" },
            { id: 4, text: "Goals and strategy", next: "question4" },
            { id: 5, text: "Daily operations", next: "question4" },
            { id: 6, text: "CRM", next: "question4" },
            { id: 7, text: "Requests and approvals", next: "question4" }
        ],
        text: "Help us tailor the best experience for you."
    },
    {
        id: "question4",
        question: "How did you hear about us?",
        required: true,
        options: [
            { id: 1, text: "Reddit", next: "question5" },
            { id: 2, text: "LinkedIn", next: "question5" },
            { id: 3, text: "Search Engine (Google, Bing, etc.)", next: "question5" },
            { id: 4, text: "Software Review Sites", next: "question5" },
            { id: 5, text: "TV / Streaming (Hulu, NBC, etc.)", next: "question5" },
            { id: 6, text: "Facebook / Instagram", next: "question5" },
            { id: 7, text: "Friend / Colleague", next: "question5" },
            { id: 8, text: "YouTube", next: "question5" },
            { id: 9, text: "AI Tools (ChatGPT, Perplexity, etc.)", next: "question5" },
            { id: 10, text: "TikTok", next: "question5" },
            { id: 11, text: "Other", next: "question5" }
        ],
        text: ""
    },
    {
        id: "question5",
        question: "Enter your phone number if you'd like help with account setup:",
        required: false,
        type: "input",
        next: "question6",
        text: "Our team might reach out to help you get started. We won't share your phone number, ever. By entering your phone number, you consent to receiving calls and messages from us for informational and promotional purposes. You may opt out of these at any time."
    },
    {
        id: "question6",
        question: "Invite people to your Workspace:",
        required: false,
        type: "input",
        next: "question7",
        text: "Don't do it alone - Invite your team to get started 2x faster."
    },
    {
        id: "question7",
        question: "Choose your tools and get started faster",
        required: false,
        // type: "sual",
        multiple: true,
        options: [
            { id: 1, text: "Basecamp", next: "question8" },
            { id: 2, text: "Asana", next: "question8" },
            { id: 3, text: "Zoom", next: "question8" },
            { id: 4, text: "Monday", next: "question8" },
            { id: 5, text: "Wrike", next: "question8" },
            { id: 6, text: "MS Teams", next: "question8" },
            { id: 7, text: "Google Drive", next: "question8" },
            { id: 8, text: "Confluence", next: "question8" },
            { id: 9, text: "GitHub", next: "question8" },
            { id: 10, text: "Trello", next: "question8" },
            { id: 11, text: "Todoist", next: "question8" },
            { id: 12, text: "Jira", next: "question8" },
            { id: 13, text: "Figma", next: "question8" },
            { id: 14, text: "Slack", next: "question8" },
            { id: 15, text: "Notion", next: "question8" },
            { id: 16, text: "Salesforce", next: "question8" },
            { id: 17, text: "Dropbox", next: "question8" },
            { id: 18, text: "Excel & CSV", next: "question8" }
        ],
        text: "Bring your work over with just a few clicks!"
    },
    {
        id: "question8",
        question: "Which features are you interested in trying?",
        required: false,
        multiple: true,
        options: [
            { id: 1, text: "Forms", next: "question9" },
            { id: 2, text: "Goals & OKRs", next: "question9" },
            { id: 3, text: "Workload", next: "question9" },
            { id: 4, text: "Whiteboards", next: "question9" },
            { id: 5, text: "Automations", next: "question9" },
            { id: 6, text: "AI", next: "question9" },
            { id: 7, text: "Boards & Kanban", next: "question9" },
            { id: 8, text: "Dashboards", next: "question9" },
            { id: 9, text: "Calendar", next: "question9" },
            { id: 10, text: "Chat", next: "question9" },
            { id: 11, text: "Docs & Wikis", next: "question9" },
            { id: 12, text: "Gantt Charts", next: "question9" },
            { id: 13, text: "Scheduling", next: "question9" },
            { id: 14, text: "Time Tracking", next: "question9" },
            { id: 15, text: "CRM", next: "question9" },
            { id: 16, text: "Sprints", next: "question9" },
            { id: 17, text: "Tasks & Projects", next: "question9" },
            { id: 18, text: "Clips", next: "question9" }
        ],
        text: "Don't worry, you'll have access to all of these in your Workspace."
    },
    {
        id: "question9",
        question: "Lastly, what would do you like to name your Workspace?",
        required: false,
        type: "input",
        next: null,
        text: "Try the name of your company or organization."
    },
];

let currentQuestionId = "question1";
let selectedOptions = [];
let inputValue = "";
const history = [];
const answersDiv = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const backBtn = document.getElementById("back-btn");
const inputWrapper = document.getElementById("input-wrapper");
const inputField = document.getElementById("user-input");
const maxOptions = Math.max(...questionsArray.map(q => q.options?.length || 0));
const buttons = [];
let answersHistory = {};
let answers = {};
let hasStarted = false;

function setupInputListener() {
    const newInputField = inputField.cloneNode(true);
    inputField.parentNode.replaceChild(newInputField, inputField);

    newInputField.addEventListener("input", () => {
        inputValue = newInputField.value.trim();
        updateNextButtonState();
    });

    return newInputField;
}

let activeInputField = setupInputListener();

function createButtons() {
    for (let i = 0; i < maxOptions; i++) {
        let btn = document.createElement("button");
        btn.style.display = "none";
        answersDiv.appendChild(btn);

        btn.addEventListener("click", function () {
            handleOptionClick(i);
        });
        buttons.push(btn);
    }
}

function handleOptionClick(optionIndex) {
    if (currentQuestion.multiple) {
        buttons[optionIndex].classList.toggle("clicked");
        const option = currentQuestion.options[optionIndex];
        if (buttons[optionIndex].classList.contains("clicked")) {
            selectedOptions.push(option);
        } else {
            selectedOptions = selectedOptions.filter(o => o.id !== option.id);
        }
    } else {
        buttons.forEach(b => b.classList.remove("clicked"));
        buttons[optionIndex].classList.add("clicked");
        selectedOptions = [currentQuestion.options[optionIndex]];
    }

    answersHistory[currentQuestionId] = [...selectedOptions];

    const needsInput = shouldShowInput();

    if (needsInput) {
        showInputField();
    } else {
        hideInputField();
    }

    updateNextButtonState();

    if (!currentQuestion.multiple && currentQuestion.type !== "input" && !needsInput) {
        hasStarted = true;
        setTimeout(() => {
            handleNextNavigation();
        }, 100);
    }
}

function shouldShowInput() {
    return selectedOptions.some(option => {
        return option.text && option.text.toLowerCase() === "other";
    });
}

function showInputField() {
    inputWrapper.style.display = "block";
    activeInputField.value = inputValue;
    activeInputField.focus();
}

function hideInputField() {
    inputWrapper.style.display = "none";
    inputValue = "";
    activeInputField.value = "";
}

function getQuestion(id) {
    return questionsArray.find(q => q.id === id);
}

let currentQuestion = getQuestion(currentQuestionId);
answersHistory[currentQuestionId] = [...selectedOptions];

function addQuestion() {
    document.getElementById("question-text").textContent = currentQuestion.question;
    document.querySelector("#question-section span").textContent = currentQuestion.text;

    restorePreviousAnswers();

    if (currentQuestion.id === "question1" && !hasStarted) {
        nextBtn.style.display = "none";
        backBtn.style.display = "none";
    } else {
        nextBtn.style.display = "inline-block";
        backBtn.style.display = "inline-block";
    }

    if (currentQuestion.type === "input") {
        answersDiv.style.display = "none";
        showInputField();
    } else {
        answersDiv.style.display = "block";
        hideInputField();

        buttons.forEach((btn, i) => {
            if (currentQuestion.options && currentQuestion.options[i]) {
                btn.textContent = currentQuestion.options[i].text;
                btn.style.display = "inline-block";
                btn.classList.remove("clicked");

                if (selectedOptions.some(option => option.id === currentQuestion.options[i].id)) {
                    btn.classList.add("clicked");
                }
            } else {
                btn.style.display = "none";
            }
        });

        if (shouldShowInput()) {
            showInputField();
        }
    }

    backBtn.disabled = history.length === 0;
    updateNextButtonState();
}

function handleNextNavigation() {
    saveCurrentAnswers();

    let nextId = null;

    if (currentQuestion.type === "input") {
        nextId = currentQuestion.next;
    } else {
        if (selectedOptions.length === 0) {
            if (currentQuestion.required === false) {
                nextId = currentQuestion.next;
            } else {
                return;
            }
        } else {
            nextId = selectedOptions[0].next;
        }
    }

    if (!nextId && currentQuestion.id === "question7") {
        nextId = "question8";
    }

    if (nextId) {
        history.push(currentQuestion.id);
        currentQuestionId = nextId;
        currentQuestion = getQuestion(nextId);
        addQuestion();
        updateProgress();
    } else {
        history.push(currentQuestion.id);
        document.getElementById("question-text").textContent = "✅ Sorğu bitdi!";
        buttons.forEach(btn => btn.style.display = "none");
        hideInputField();
        nextBtn.disabled = true;

        let div = document.querySelector("main section:last-child .line div");
        div.style.width = "100%";
    }
}

nextBtn.addEventListener("click", handleNextNavigation);

backBtn.addEventListener("click", function () {
    if (history.length > 0) {
        saveCurrentAnswers();
        const prevId = history.pop();
        currentQuestionId = prevId;
        currentQuestion = getQuestion(prevId);
        addQuestion();
        updateProgress();
    }
});

function updateProgress() {
    let div = document.querySelector("main section:last-child .line div");
    let answered = history.length + 1;
    let total = getTotalQuestions();
    let percent = (answered / total) * 100;
    div.style.width = percent + "%";
}

function getTotalQuestions() {
    let total = 9;
    let answeredSupport = history.includes("question2") && selectedOptions[0]?.text === "Support";
    if (answeredSupport) {
        total -= 1;
    }
    return total;
}

function updateNextButtonState() {
    if (currentQuestion.type === "input") {
        if (currentQuestion.required === false) {
            nextBtn.textContent = inputValue ? "Next ➡" : "Skip ➡";
            nextBtn.disabled = false;
        } else {
            nextBtn.textContent = "Next ➡";
            nextBtn.disabled = inputValue.trim() === "";
        }
    } else {
        const needsInput = shouldShowInput();

        if (currentQuestion.required === false) {
            nextBtn.textContent = "Skip ➡";
            nextBtn.disabled = false;
        } else {
            nextBtn.textContent = "Next ➡";

            if (selectedOptions.length > 0) {
                if (needsInput) {
                    nextBtn.disabled = inputValue.trim() === "";
                } else {
                    nextBtn.disabled = false;
                }
            } else {
                nextBtn.disabled = true;
            }
        }
    }
}

function restorePreviousAnswers() {
    if (answersHistory[currentQuestionId]) {
        selectedOptions = [...answersHistory[currentQuestionId]];
    } else {
        selectedOptions = [];
    }

    if (answers[currentQuestionId]) {
        inputValue = answers[currentQuestionId];
    } else {
        inputValue = "";
    }
}

function saveCurrentAnswers() {
    if (currentQuestion.type === "input") {
        if (inputValue.trim() !== "") {
            answers[currentQuestionId] = inputValue;
        }
    } else {
        if (selectedOptions.length > 0) {
            answersHistory[currentQuestionId] = [...selectedOptions];
        }

        if (shouldShowInput() && inputValue.trim() !== "") {
            answers[currentQuestionId] = inputValue;
        }
    }
}

createButtons();
addQuestion();