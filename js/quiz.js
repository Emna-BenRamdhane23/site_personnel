// Numéro (value) de la bonne réponse pour chaque question
var bonnes = [0, 1, 2, 0, 1, 2, 0, 1, 2, 0];

// Texte de la bonne réponse, affiché dans la correction
var textes = [
    "HyperText Markup Language",
    "&lt;h1&gt;",
    "alt",
    "&lt;nav&gt;",
    "Cascading Style Sheets",
    "color",
    "border-radius",
    "HTTP",
    "JavaScript",
    "&lt;link rel='stylesheet' href='style.css'&gt;"
];

function corriger() {
    var note = 0;
    var liste = "<ul class='correction'>";

    // on passe en revue les 10 questions
    for (var i = 0; i < bonnes.length; i++) {
        var numero = i + 1;
        var boutons = document.getElementsByName("q" + numero);
        var choix = -1;   // -1 = aucune réponse

        // on cherche le bouton radio coché
        for (var j = 0; j < boutons.length; j++) {
            if (boutons[j].checked) {
                choix = boutons[j].value;
            }
        }

        if (choix == bonnes[i]) {
            note = note + 1;
            liste = liste + "<li class='juste'>Question " + numero + " : juste</li>";
        } else if (choix == -1) {
            liste = liste + "<li class='faux'>Question " + numero + " : pas de réponse. Bonne réponse : " + textes[i] + "</li>";
        } else {
            liste = liste + "<li class='faux'>Question " + numero + " : faux. Bonne réponse : " + textes[i] + "</li>";
        }
    }

    liste = liste + "</ul>";

    // affichage de la note et de la correction
    document.getElementById("resultat").innerHTML =
        "<h3>Ta note : " + note + " / " + bonnes.length + "</h3>" + liste;
}