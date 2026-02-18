
// Quiz Questions
const questions = [
    {
        q: "HTML ka full form kya hai?",
        options: ["Hyper Text Markup Language", "High Tech Multi Language", "Home Tool Markup Language", "None"],
        answer: 0
    },
    {
        q: "CSS ka use kisliye hota hai?",
        options: ["Styling", "Programming", "Database", "Browser"],
        answer: 0
    },
    {
        q: "JavaScript mainly kahan use hota hai?",
        options: ["Styling", "Backend", "Frontend Interactivity", "Hosting"],
        answer: 2
    },
    {
        q: "SQL ka use kisliye hota hai?",
        options: ["Animation", "Database", "Design", "Photoshop"],
        answer: 1
    },
    {
        q: "Which tag is used for bold text?",
        options: ["<a>", "<b>", "<p>", "<strong>"],
        answer: 1
    }
];

let index = 0;
let score = 0;

// Load question
if (document.getElementById("questionText")) loadQuestion();

function loadQuestion(){
    let q = questions[index];
    document.getElementById("questionText").innerText = q.q;

    let optionsHTML = "";
    q.options.forEach((opt,i)=>{
        optionsHTML += `<div class='option' onclick='checkAnswer(${i}, this)'>${opt}</div>`;
    });

    document.getElementById("optionsBox").innerHTML = optionsHTML;
}

function checkAnswer(selected, element){
    let correct = questions[index].answer;

    if(selected === correct){
        element.classList.add("correct");
        score++;
    } else {
        element.classList.add("wrong");
    }

    let all = document.querySelectorAll(".option");
    all.forEach(opt => opt.style.pointerEvents = "none");
}

function nextQuestion(){
    index++;
    if(index >= questions.length){
        localStorage.setItem("score", score);
        location.href = "result.html";
    } else {
        loadQuestion();
    }
}

// Result Page
if(document.getElementById("scoreText")){
    let s = localStorage.getItem("score");
    document.getElementById("scoreText").innerText = "Your Score: " + s + "/" + questions.length;
}
