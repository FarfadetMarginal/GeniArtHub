const panierData = JSON.parse(localStorage.getItem("panier"));
console.log(panierData);


const secpanier = document.querySelector('#secpanier')

panierData.forEach((truc) =>{
let machin = `<article>
                <img src="${truc.image}" alt="${truc.titre}">
                <p>${truc.titre}</p>
                <p>format : ${truc.taille}</p>
                <p>prix unitaire : ${truc.prix} €</p>
                <p>quantité : ${truc.qte}</p>
                <a class="del" href="#">supprimer du panier</a>
            </article>`    
secpanier.insertAdjacentHTML('beforeend', machin);
})

