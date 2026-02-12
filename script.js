// Батырма басқанда хабарлама шығару
document.getElementById("btn").onclick = function () {
    alert("Бізбен байланысу үшін төменге өтіңіз!");
};

// Форма жіберу
document.getElementById("form").addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Хабарлама сәтті жіберілді!");
});