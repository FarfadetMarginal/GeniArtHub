

async function chargerProduit() {
    let url = window.location.href;
    let url2 = url.slice(41);
    console.log(url2);
    console.log(`http://localhost:3000/api/products/${url2}`)

    try {
		const req = await fetch(
	`http://localhost:3000/api/products/${url2}`)
		if (!req.ok) {
			throw new Error(`Erreur HTTP : ${req.status}`)
		}
		
		const datas = await req.json()

    const product = document.querySelector('.detailoeuvre')

    console.log(datas.declinaisons)
    let options = "";
    datas.declinaisons.forEach((declinaison, n) => {
        options += `<option value="${n}">
                        ${declinaison.taille} - ${declinaison.prix}€
                    </option>`;
    });
    
        const article = `
             <article>
            <figure>
                <img src="${datas.image}" alt="${datas.titre}">
            </figure>
            <div>
                <h1>${datas.titre}</h1>
                <p>${datas.description.substring(0,244)}</p>
                <div class="price">
                    <p>Acheter pour</p>
                    <span class="showprice">${datas.declinaisons[0].prix} €</span>
                </div>
                <div class="declinaison">
                    <input type="number" name="quantity" id="quantity" placeholder="1" value="1" minlength="1">
                    <select name="format" id="format">
                        ${options}
                    </select>
                </div>
                <a class="button-buy" href="#">Buy ${datas.shorttitle}</a>
            </div>
        </article>

        <aside>
            <h2>Description de l’oeuvre :  ${datas.titre}</h2>
        </aside>`

        product.insertAdjacentHTML('beforeend', article);
        
        let format = document.querySelector('#format')
        let leprix = document.querySelector('.showprice');
        let qte = document.querySelector('#quantity')
        format.addEventListener('change', function() {
            let qty = qte.value;
            let ind = format.value;
            console.log(ind)
            let bonprix = datas.declinaisons[ind].prix * qty;
            leprix.textContent = bonprix + "€";
            
        })
        qte.addEventListener('change', function() {
        let qty = qte.value;
        let ind = format.value;
        console.log(qty)
        let bonprix = datas.declinaisons[ind].prix * qty;
        leprix.textContent = bonprix + "€";
        
        })


        let panier = []

        let buttonbuy = document.querySelector('.button-buy')
        buttonbuy.addEventListener('click', function() {
        let ind = format.value;       
        let qty = qte.value;           
        let articlePanier = {
            image: datas.image,
            titre: datas.titre,
            taille: datas.declinaisons[ind].taille,
            prix: datas.declinaisons[ind].prix,
            qte: qty,
            del: "jsp"
        };
        panier.push(articlePanier);

        console.log("uhbjn")
        console.log(panier)
        localStorage.setItem("panier", JSON.stringify(panier))
})

console.log(panier)

    } catch (e) {
		console.error("une erreur s'est produite :", e)
	}

}

chargerProduit()
