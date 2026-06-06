document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // Exercice 1.1
    // =========================

    const titre = document.getElementById("titre-principal");
    console.log(titre);

    const tousLesP = document.getElementsByTagName("p");
    console.log(tousLesP);

    const paras = document.getElementsByClassName("para");
    console.log(paras);

    const introuvable = document.getElementById("zone-inexistante");
    console.log(introuvable);

    // =========================
    // Exercice 1.2
    // =========================

    console.log(document.querySelector(".etiquette"));
    console.log(document.querySelector("#bloc"));
    console.log(document.querySelectorAll("#bloc p"));
    console.log(document.querySelector(".para.emphase"));

    // =========================
    // Exercice 1.3
    // =========================

    const bloc = document.querySelector("#bloc");

    console.log(bloc.childNodes);
    console.log(bloc.children);

    const paraB = bloc.children[2];

    console.log(paraB.nextElementSibling);
    console.log(paraB.previousElementSibling);

    console.log(bloc.parentElement);

    // =========================
    // Exercice 2.1
    // =========================

    titre.textContent = "TP DOM - En cours";

    document.querySelector(".para").textContent =
        "Paragraphe A - modifie";

    document.querySelector(".etiquette").innerHTML =
        "<strong>Bloc modifie</strong>";

    // =========================
    // Exercice 2.2
    // =========================

    bloc.style.backgroundColor = "#e8f4fc";

    titre.style.color = "#1a237e";

    Array.from(paras).forEach(function (p) {
        p.style.fontSize = "18px";
    });

    // =========================
    // Exercice 2.3
    // =========================

    const emphase = document.querySelector(".emphase");

    emphase.classList.add("surligne");

    console.log(
        document.querySelector(".para")
            .classList.contains("surligne")
    );

    // =========================
    // Exercice 3.1
    // =========================

    const nouveauP = document.createElement("p");

    nouveauP.textContent =
        "Paragraphe ajoute dynamiquement";

    nouveauP.classList.add("para");

    document.getElementById("zone-ajout")
        .appendChild(nouveauP);

    // =========================
    // Exercice 3.4
    // =========================

    function genererListe(items) {

        const ul = document.createElement("ul");

        items.forEach(function (item) {

            const li =
                document.createElement("li");

            li.textContent = item;

            ul.appendChild(li);

        });

        document.getElementById("zone-ajout")
            .appendChild(ul);
    }

    genererListe([
        "Element 1",
        "Element 2",
        "Element 3",
        "Element 4"
    ]);

    // =========================
    // Exercice 4.1 + 4.2
    // =========================

    let compteur = 0;

    const btnAction =
        document.getElementById("btn-action");

    btnAction.addEventListener("click", function () {

        compteur++;

        titre.textContent = "Bouton clique !";

        btnAction.textContent =
            "Clique " + compteur + " fois";

    });

    // =========================
    // Exercice 2.4
    // =========================

    document.getElementById("btn-cacher")
        .addEventListener("click", function () {

            bloc.style.display = "none";

        });

    document.getElementById("btn-afficher")
        .addEventListener("click", function () {

            bloc.style.display = "block";

        });

    // =========================
    // Exercice 4.4
    // =========================

    document.getElementById("btn-ajouter")
        .addEventListener("click", function () {

            const texte =
                document.getElementById("champ-texte")
                    .value.trim();

            if (texte === "") {

                console.log("Champ vide !");
                return;
            }

            const li =
                document.createElement("li");

            li.textContent = texte;

            document.getElementById("ma-liste")
                .appendChild(li);

            document.getElementById("champ-texte")
                .value = "";

        });

});