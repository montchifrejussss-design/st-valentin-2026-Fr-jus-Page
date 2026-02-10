/**
 * Logique du Test de Fidélité - St Valentin
 * Développé par : Fréjus MONTCHI
 */

function calculerAmour() {
    // Récupération des éléments du DOM
    const nom1 = document.getElementById('userName').value.trim();
    const nom2 = document.getElementById('partnerName').value.trim();
    const resultatDiv = document.getElementById('resultat');

    // Vérification : les champs ne doivent pas être vides
    if (nom1 === "" || nom2 === "") {
        resultatDiv.innerHTML = "<p style='color: #D72638; font-weight: bold;'>⚠️ Veuillez entrer les deux noms !</p>";
        return;
    }

    // Affichage d'un message d'attente
    resultatDiv.innerHTML = "<p>Analyse de compatibilité en cours...</p>";

    // Simulation d'un calcul (Délai de 1.5 seconde pour le suspense)
    setTimeout(() => {
        // Algorithme basé sur la longueur des noms pour avoir un score stable
        const baseScore = (nom1.length + nom2.length) * 5;
        const pourcentageFinal = 65 + (baseScore % 36); // Score entre 65% et 100%

        // Message personnalisé selon le score
        let commentaire = "";
        if (pourcentageFinal > 90) {
            commentaire = "L'amour pur ! ❤️";
        } else if (pourcentageFinal > 75) {
            commentaire = "Une très forte connexion ! ✨";
        } else {
            commentaire = "Un beau duo à cultiver ! Rose 🌹";
        }

        // Affichage du résultat final
        resultatDiv.innerHTML = `
            <div style="animation: fadeIn 0.8s ease-in-out;">
                <h3 style="font-size: 2.5rem; margin: 10px 0;">${pourcentageFinal}%</h3>
                <p style="font-style: italic;">${commentaire}</p>
            </div>
        `;
    }, 1500);
}