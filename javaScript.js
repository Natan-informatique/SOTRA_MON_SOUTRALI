function checkCardValidity() {
    let numero = document.getElementById('cardNumber').value;
    let result = document.getElementById('cardStatus');
    let card = cardsDB.find(c => c.numero === numero);
    if(card) {
        result.innerHTML = `
            Nom: ${card.nom}<br>
            Type: ${card.type}<br>
            Statut: ${card.statut}<br>
            Émise le: ${card.dateEmission}<br>
            Expire le: ${card.dateExpiration}
        `;
    } else {
        result.innerHTML = 'Carte introuvable';
    }
}