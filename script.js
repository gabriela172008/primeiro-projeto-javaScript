let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

function adicionarProduto(nome, preco) {

    let produto = {
        nome: nome,
        preco: preco
    };

    carrinho.push(produto);

    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    console.log(carrinho);
}

function atualizarCarrinho() {

    let lista = document.getElementById("lista-carrinho");

    let total = document.getElementById("total");

    if (!lista || !total) {
        return;
    }

    lista.innerHTML = "";

    let soma = 0;

    carrinho.forEach((produto, index) => {

       lista.innerHTML += `
    <li class="item-carrinho">

        <span>
            ${produto.nome} - R$ ${produto.preco}
        </span>

        <button onclick="removerProduto(${index})">
            -
        </button>

    </li>
`;

        soma += produto.preco;
    });

    total.innerHTML = `Total: R$ ${soma}`;
}

atualizarCarrinho();
function removerProduto(index){

    carrinho.splice(index, 1);

    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    atualizarCarrinho();
}