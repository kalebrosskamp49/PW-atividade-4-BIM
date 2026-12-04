let pesquisa = document.getElementById('input').value;
const divCatalogo = document.getElementById('catalogo');
const catalogoProdutos = [
    ['Notebook Dell', 'Notebook Dell i7 14" 500GB SSD 16RAM', 'Notebook', 'R$7889.59', 'Dell.png'],
    ['Notebook Lenovo', 'Notebook Lenovo i5 15" 250GB SSD 16RAM', 'Notebook', 'R$5780.55', 'Lenovo.png'],
    ['Impressora Multifuncional Espon EcoTank', 'Impressora Multifuncional Epson EcoTank L8180', 'Impressora', 'R$2459.79', 'Impressora.png'],
    ['Iphone 17 Pro Max', 'Iphone 17 Pro Max 256GB Laranja, 6,9" 5G', 'Celular', 'R$9879.79', 'Iphone.png'],
    ['Attack Shark X68 Pro HE', 'Teclado Mecânico Gamer Sem Fio, Magnetic Switch (Hall Effect), Black Contour Line', 'Teclado', 'R$349.99', 'Teclado.png'],
    ['Ar Condicionado Portátil KABUM', 'smart 100, 12000 BTUs, Frio, Wi-Fi, 127V, Branco', 'Ar Condicionado Portátil', 'R$1999.99', 'ArCondicionado.png'],
    ['Monitor Gamer Curvo ASUS TUF 34', ' 250Hz, 0.5ms, FreeSync Premium, Som Integrado, Preto', 'Monitor', 'R$1999.99', 'Monitor.png']
];
function carrinho(){
   location.href = "carrinho.html"
}
function pesquisar(){
    let pesquisa = document.getElementById('input').value;

    if(pesquisa.trim() == ""){
        window.alert("Você deve digitar algo.");
    } else {
        let achou = catalogoProdutos.filter((produto) => combina(produto, pesquisa));
        if(achou.length > 0){
            localStorage.setItem('pesquisa', pesquisa);
            location.href = "search.html";
        } else {
            window.alert("Nenhum produto encontrado.");
        }
    }
}
function combina(produto, pesquisa){
    let texto = (produto[0] + " " + produto[1] + " " + produto[2]).toLowerCase();
    let palavras = pesquisa.toLowerCase().trim().split(" ");
    return palavras.filter((palavra) => !texto.includes(palavra)).length === 0;
}
catalogoProdutos.forEach((produto) => {
    const divCard = document.createElement('div');
    divCard.classList.add('card', 'border', 'border-dark-subtle', 'shadow-lg', 'col-12', 'col-md-5', 'col-xl-3');

    const cardMain = document.createElement('div');
    cardMain.classList.add('card-body');

    const cardFoot = document.createElement('div');
    cardFoot.classList.add('card-footer', 'bg-white', 'd-flex', 'justify-content-between', 'align-items-center');

    const name = document.createElement('h3');
    name.classList.add('card-title', 'fs-5', 'fw-bold');
    name.innerHTML = produto[0]

    const img = document.createElement('img');
    img.classList.add('img-fluid', 'd-block', 'mx-auto', 'object-fit-contain', 'my-3');
    img.height = 180;
    img.src = produto[4]

    const preco = document.createElement('p');
    preco.classList.add('fs-4', 'fw-bold', 'text-success', 'font-monospace', 'mb-0');
    preco.innerHTML = produto[3]

    const categoria = document.createElement('span');
    categoria.classList.add('badge', 'rounded-pill', 'bg-dark-subtle', 'text-black');
    categoria.innerHTML = produto[2]

    const espec = document.createElement('p');
    espec.classList.add('card-text', 'small');
    espec.innerHTML = produto[1]

    const but = document.createElement('button');
    but.classList.add('btn', 'btn-light', 'border', 'border-dark');
    but.textContent = "🛒"
    let namebut = produto[0]
    but.onclick = function () {
        let carrinho = localStorage.getItem("carrinho");
        if (carrinho == null) {
            localStorage.setItem("carrinho", produto[0]);
        } else {
            carrinho = carrinho + "," + produto[0];
            localStorage.setItem("carrinho", carrinho);
        }
    }
    divCatalogo.append(divCard);
    divCard.append(cardMain);
    cardMain.append(categoria);
    cardMain.append(img);
    cardMain.append(name);
    cardMain.append(espec);
    divCard.append(cardFoot)
    cardFoot.append(preco);
    cardFoot.append(but);
})
