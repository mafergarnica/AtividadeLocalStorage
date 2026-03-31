const nomeUsuarioInput = document.getElementById('usuario');
const senhaUsuarioInput = document.getElementById('password');
const btnEntrar = document.getElementById('login-btn');

const loginSection = document.getElementById('login-section');
const appSection = document.getElementById('app-section');

const tituloBemVindo = document.getElementById('user-welcome');
const btnSair = document.getElementById('logout-btn');
const lista = document.getElementById('carrinho');
const nomeProduto = document.getElementById('nome');
const precoProduto = document.getElementById('preco');
const btnAdicionar = document.getElementById('add-product');


let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];


const atualizarLogin = () => {
    const usuario = localStorage.getItem('user');

    if(usuario){
        loginSection.classList.add('hidden');
        appSection.classList.remove('hidden');
        tituloBemVindo.innerHTML = `Bem vindo, ${usuario}`;
        atualizarLista();
    } else {
        loginSection.classList.remove('hidden');
        appSection.classList.add('hidden');
    }
};

btnEntrar.addEventListener('click', () => {
    const usuario = nomeUsuarioInput.value;
    const senha = senhaUsuarioInput.value;

    if(usuario && senha){
        localStorage.setItem('user', usuario);
        atualizarLogin();
    }
});

btnSair.addEventListener('click', () => {
    localStorage.removeItem('user');
    atualizarLogin();
});

function atualizarLista(){
    lista.innerHTML = '';

    carrinho.forEach((produto, index) => {

        const li = document.createElement('li');

        li.innerHTML = `🛒 ${produto.nome} - R$ ${produto.preco}`;

        const btnRemover = document.createElement('button');
        btnRemover.innerHTML = '❌';

        btnRemover.addEventListener('click', () => {
            carrinho.splice(index, 1);
            localStorage.setItem('carrinho', JSON.stringify(carrinho));
            atualizarLista();
        });

        li.appendChild(btnRemover);
        lista.appendChild(li);
    });
}


btnAdicionar.addEventListener('click', () => {
    const nome = nomeProduto.value;
    const preco = precoProduto.value;

    if(nome && preco){
        carrinho.push({
            nome: nome,
            preco: preco
        });

        localStorage.setItem('carrinho', JSON.stringify(carrinho));

        nomeProduto.value = '';
        precoProduto.value = '';

        atualizarLista();
    }
});

window.addEventListener('storage', (event) => {

    if(event.key === 'user'){
        atualizarLogin();
    }

    if(event.key === 'carrinho'){
        carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
        atualizarLista();
    }

});


atualizarLogin();