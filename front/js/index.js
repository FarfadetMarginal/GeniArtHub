async function chargerUtilisateur() {
	try {
		const req = await fetch(
	'http://localhost:3000/api/products/')
		if (!req.ok) {
			throw new Error(`Erreur HTTP : ${req.status}`)
		}
		
		const datas = await req.json()

    const products = document.querySelector('.products')
    datas.forEach(el => {
        const article = `
             <article>
                <img src="${el.image}" alt=${el.titre}>
                <a href="product.html#${el._id}">Buy ${el.shorttitle}</a>
            </article>`

        products.insertAdjacentHTML('beforeend', article);

    })
    } catch (e) {
		console.error("une erreur s'est produite :", e)
	}

}

chargerUtilisateur()


