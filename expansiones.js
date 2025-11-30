const productos = [
  {
    nombre: "Booster Box — Obsidian Flames",
    tipo: "box",
    expansion: "obsidian-flames",
    precio: 520,
    imagen: "https://images.pokemontcg.io/sv3/pack.png"
  },
  {
    nombre: "Booster Pack — Obsidian Flames",
    tipo: "booster",
    expansion: "obsidian-flames",
    precio: 20,
    imagen: "https://images.pokemontcg.io/sv3/packart_1.png"
  },
  {
    nombre: "Booster Bundle — Obsidian Flames",
    tipo: "bundle",
    expansion: "obsidian-flames",
    precio: 105,
    imagen: "https://images.pokemontcg.io/sv3/packart_2.png"
  },

  {
    nombre: "Booster Box — Scarlet & Violet",
    tipo: "box",
    expansion: "scarlet-violet",
    precio: 480,
    imagen: "https://images.pokemontcg.io/sv1/pack.png"
  },
  {
    nombre: "Booster Pack — Scarlet & Violet",
    tipo: "booster",
    expansion: "scarlet-violet",
    precio: 18,
    imagen: "https://images.pokemontcg.io/sv1/packart_1.png"
  },
  {
    nombre: "Booster Bundle — Scarlet & Violet",
    tipo: "bundle",
    expansion: "scarlet-violet",
    precio: 98,
    imagen: "https://images.pokemontcg.io/sv1/packart_2.png"
  },

  {
    nombre: "Booster Box — Paldea Evolved",
    tipo: "box",
    expansion: "paldea-evolved",
    precio: 500,
    imagen: "https://images.pokemontcg.io/sv2/pack.png"
  },
  {
    nombre: "Booster Pack — Paldea Evolved",
    tipo: "booster",
    expansion: "paldea-evolved",
    precio: 20,
    imagen: "https://images.pokemontcg.io/sv2/packart_1.png"
  },
  {
    nombre: "Booster Bundle — Paldea Evolved",
    tipo: "bundle",
    expansion: "paldea-evolved",
    precio: 110,
    imagen: "https://images.pokemontcg.io/sv2/packart_2.png"
  },

  {
    nombre: "Booster Box — Twilight Masquerade",
    tipo: "box",
    expansion: "twilight-masquerade",
    precio: 550,
    imagen: "https://images.pokemontcg.io/sv6/pack.png"
  },
  {
    nombre: "Booster Pack — Twilight Masquerade",
    tipo: "booster",
    expansion: "twilight-masquerade",
    precio: 22,
    imagen: "https://images.pokemontcg.io/sv6/packart_1.png"
  },
  {
    nombre: "Booster Bundle — Twilight Masquerade",
    tipo: "bundle",
    expansion: "twilight-masquerade",
    precio: 115,
    imagen: "https://images.pokemontcg.io/sv6/packart_2.png"
  }
];


function mostrarProductos(lista) {
  const cont = document.getElementById("productos");
  cont.innerHTML = "";

  if (lista.length === 0) {
    cont.innerHTML = `<p id="no-resultados">No se encontraron productos.</p>`;
    return;
  }

  lista.forEach(p => {
    cont.innerHTML += `
      <div class="product-card">
        <img src="${p.imagen}" alt="${p.nombre}">
        <h3>${p.nombre}</h3>
        <p>S/ ${p.precio}</p>
      </div>
    `;
  });
}

mostrarProductos(productos);


function filtrar() {
  const fTipo = document.getElementById("tipo").value;
  const fExp = document.getElementById("expansion").value;
  const fPrecio = document.getElementById("precio").value.trim();

  const filtrados = productos.filter(p => {
    return (
      (fTipo === "" || p.tipo === fTipo) &&
      (fExp === "" || p.expansion === fExp) &&
      (fPrecio === "" || p.precio <= parseFloat(fPrecio))
    );
  });

  mostrarProductos(filtrados);
}

document.getElementById("aplicarBtn").onclick = filtrar;

