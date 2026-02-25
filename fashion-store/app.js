console.log('TESTE: app.js carregou!');

const API_BASE = `https://api.escuelajs.co/api/v1/`;

async function paginaInicial(){
    
    const resposta = await fetch(API_BASE + 'products')
    
    const produtos = await resposta.json();
    
    const tresProdutos = produtos.slice(0,3);
    
    const gridDestaques = document.getElementById('featured-list');
    
    let cardsHTML = '';
    
    for(let i=0; i < tresProdutos.length; i++){
        const produto = tresProdutos[i];
        
        cardsHTML = cardsHTML + `
        <article class="card">
          <div class="card-img-wrapper">
            <img src="./img/no-photo.jpg" alt="${produto.title}" class="card-img">
          </div>
          <div class="card-content">
            <span class="card-category">${produto.category?.name || 'Produto'}</span>
            <h3 class="card-title">${produto.title}</h3>
            <div class="card-footer">
              <span class="card-price">R$ ${produto.price}</span>
              <a href="#" class="btn-primary btn-small">Ver Detalhes</a>
            </div>
          </div>
        </article>
        `;
    }
    
    gridDestaques.innerHTML = cardsHTML;
}

paginaInicial();

// ==================== PÁGINA DE CATÁLOGO (menu.html) ====================


async function paginaCatalogo() {

    const gridProdutos = document.getElementById('products-list');
    const selectCategorias = document.getElementById('category-filter');

    if(!gridProdutos || !selectCategorias){
        return
    }

    const respostaProdutos = await fetch(API_BASE + 'products');
    const todosProdutos = await respostaProdutos.json();
    

    let cardsHTML = '';
    for (let i = 0; i < todosProdutos.length; i++){
        const produto = todosProdutos[i];
        
        cardsHTML = cardsHTML + `
        <article class="card">
          <div class="card-img-wrapper">
            <img src="./img/no-photo.jpg" alt="${produto.title}" class="card-img">
          </div>
          <div class="card-content">
            <span class="card-category">${produto.category?.name || 'Produto'}</span>
            <h3 class="card-title">${produto.title}</h3>
            <div class="card-footer">
              <span class="card-price">${produto.price}</span>
              <a href="details.html?id=${produto.id}" class="btn-primary btn-small">Ver Detalhes</a>
            </div>
          </div>
        </article>
        `;
    }
    gridProdutos.innerHTML = cardsHTML;

    const respostaCategoria = await fetch (API_BASE + 'categories');
    const categorias = await respostaCategoria.json();
}

  if (window.location.pathname.includes('index.html')) {
    paginaInicial();
} else if (window.location.pathname.includes('menu.html')) {
    paginaCatalogo();
}