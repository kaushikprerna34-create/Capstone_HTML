
const quizQuestions = [
    {
        question: "Which language is used for web development?",
        answer: "javascript"
    },
    {
        question: "Which keyword is used to declare a variable?",
        answer: "let"
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        answer: "//"
    },
    {
        question: "Which method converts text to lowercase?",
        answer: "tolowercase"
    },
    {
        question: "Which loop is used to repeat code a fixed number of times?",
        answer: "for"
    }
];

function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {

        let userAnswer = prompt(quizQuestions[i].question);

        userAnswer = (userAnswer || "").toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {
            score++;
            alert("Correct Answer!");
        } else {
            alert("Wrong Answer! Correct answer is: " +
                quizQuestions[i].answer);
        }
    }

    alert("Quiz Completed!\nYour Final Score: " +
        score + " out of " + quizQuestions.length);
}

runQuiz();
