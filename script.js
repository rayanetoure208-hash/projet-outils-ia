
const bouton = document.getElementById("bouton");

bouton.addEventListener("click", async function() {

    // 1. Récupérer la ville
    const ville = document.getElementById("ville").value;

    if (ville === "") {
        alert("Entre une ville !");
        return;
    }

    try {

        // 2. Rechercher les coordonnées de la ville
        const urlVille = "https://geocoding-api.open-meteo.com/v1/search?name="
            + encodeURIComponent(ville)
            + "&count=1&language=fr&format=json";

        const reponseVille = await fetch(urlVille);
        const donneesVille = await reponseVille.json();

        // Vérifier si la ville existe
        if (!donneesVille.results) {
            alert("Ville introuvable !");
            return;
        }

        // Récupérer latitude et longitude
        const latitude = donneesVille.results[0].latitude;
        const longitude = donneesVille.results[0].longitude;
        const nomVille = donneesVille.results[0].name;

        // 3. Construire l'adresse de l'API météo
        const urlMeteo = "https://api.open-meteo.com/v1/forecast?latitude="
            + latitude
            + "&longitude="
            + longitude
            + "&current=temperature_2m,wind_speed_10m,precipitation"
            + "&hourly=precipitation_probability"
            + "&timezone=auto";

        // 4. Demander les données météo
        const reponseMeteo = await fetch(urlMeteo);
        const meteo = await reponseMeteo.json();

        // 5. Récupérer les informations
        const temperature = meteo.current.temperature_2m;
        const vent = meteo.current.wind_speed_10m;

        // Trouver la probabilité de pluie à l'heure actuelle
        let indexHeure = meteo.hourly.time.indexOf(meteo.current.time);

        if (indexHeure === -1) {
            indexHeure = 0;
        }

        const pluie = meteo.hourly.precipitation_probability[indexHeure];

        // 6. Afficher les informations sur le site
        document.getElementById("temperature").textContent =
            "Température à " + nomVille + " : " + temperature + " °C";

        document.getElementById("vent").textContent =
            "Vent : " + vent + " km/h";

        document.getElementById("pluie").textContent =
            "Risque de pluie : " + pluie + " %";

        // 7. Donner un conseil pour le vélo
        if (pluie < 30 && vent < 25 && temperature > 5) {

            document.getElementById("conseil").textContent =
                "✅ Oui, en selle !";

        } else {

            document.getElementById("conseil").textContent =
                "❌ Pas aujourd'hui !";

        }

    } catch (erreur) {

        alert("Impossible de récupérer la météo.");
        console.log(erreur);

    }

});
