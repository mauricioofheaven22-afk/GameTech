const posts = [
  {
    titulo: "Melhores Teclados Gamer de 2026",
    categoria: "teclados",
    data: "02/02/2026",
    descricao: "Os teclados mecânicos com melhor custo-benefício para gamers.",
  },
  {
    titulo: "Headsets Gamer: Guia Completo",
    categoria: "headsets",
    data: "28/01/2026",
    descricao: "Veja o que realmente importa na hora de escolher seu headset.",
  },
  {
    titulo: "Top 5 Celulares Gamer em 2026",
    categoria: "celulares",
    data: "01/02/2026",
    descricao: "Smartphones que rodam jogos pesados no ultra sem travar.",
  },
  {
    titulo: "RTX 5090: tudo sobre o lançamento",
    categoria: "lancamentos",
    data: "30/01/2026",
    descricao: "A nova geração de placas de vídeo promete FPS absurdo.",
  }
];

const container = document.getElementById("postsContainer");

function renderPosts(lista) {
  container.innerHTML = "";

  lista.forEach(post => {
    let produtosHTML = "";

    if (post.afiliados) {
      produtosHTML = `
        <div class="afiliados">
          <h3>🔥 Produtos recomendados</h3>
          ${post.afiliados.map(prod => `
            <div class="produto">
              <span>${prod.nome}</span>
              <strong>${prod.preco}</strong>
              <a href="${prod.link}" target="_blank" rel="nofollow noopener">
                Comprar no Mercado Livre
              </a>
            </div>
          `).join("")}
        </div>
      `;
    }

    container.innerHTML += `
      <article class="post">
        <h2>${post.titulo}</h2>
        <p class="meta">${post.categoria.toUpperCase()} • ${post.data}</p>
        <p>${post.descricao}</p>
        ${produtosHTML}
      </article>
    `;
  });
}

renderPosts(posts);

// Busca
document.getElementById("searchInput").addEventListener("input", (e) => {
  const termo = e.target.value.toLowerCase();

  const filtrados = posts.filter(post =>
    post.titulo.toLowerCase().includes(termo) ||
    post.descricao.toLowerCase().includes(termo)
  );

  renderPosts(filtrados);
});

// Filtro por categoria
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    const categoria = link.dataset.category;

    if (categoria === "todos") {
      renderPosts(posts);
    } else {
      renderPosts(posts.filter(p => p.categoria === categoria));
    }
  });
});

