
const form = document.getElementById("upitnik"); // Finds the questionnaire form 

form.addEventListener("submit", function(event) { 
   
    event.preventDefault(); // Prevents the page from reloading after you press to submit the answer


    const odgovori = []; // Create an empty array in which answers will be stored.


    for (let i = 1; i <= 14; i++) { // Repeats the process 14 times because the questionnaire has 14 questions.

        const selected = document.querySelector(
            `input[name="p${i}"]:checked`
        );
        // Finds the selected radio button for each question.

        odgovori.push(Number(selected.value));
        // Converts the selected answer into a number and adds it to the array.
    }


    // Calculate the score for AUTORITATIVNOST (questions 1–6).

    let autoritativnost = 0;

    for (let i = 0; i < 6; i++) {
        autoritativnost = autoritativnost + odgovori[i];
    }


    // Calculates the score for PERMISIVNOST (questions 7–10).

    let permisivnost = 0;

    for (let i = 6; i < 10; i++) {
        permisivnost = permisivnost + odgovori[i];
    }


    // Calculates the score for AUTORITARNOST (questions 11–14).

    let autoritarnost = 0;

    for (let i = 10; i < 14; i++) {
        autoritarnost = autoritarnost + odgovori[i];
    }


    // Displays all three results on the website.

    document.getElementById("rezultat").innerHTML =
        "<h2>Vaši rezultati:</h2>" +

        "<p><b>Autoritativnost:</b> " + autoritativnost + " / 36</p>" +

        "<p><b>Permisivnost:</b> " + permisivnost + " / 24</p>" +

        "<p><b>Autoritarnost:</b> " + autoritarnost + " / 24</p>";

});
