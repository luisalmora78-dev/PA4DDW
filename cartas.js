const cartas = [
  {
    nombre: "Charizard VSTAR",
    codigo: "174/172",
    expansion: "brilliant-stars",
    rareza: "secret",
    psa: "10",
    imagen: "https://images.pokemontcg.io/swsh9/174.png"
  },
  {
    nombre: "Pikachu Full Art",
    codigo: "160/185",
    expansion: "vivid-voltage",
    rareza: "ultra",
    psa: "9",
    imagen: "https://images.pokemontcg.io/swsh4/160.png"
  },
  {
    nombre: "Kyogre",
    codigo: "016/159",
    expansion: "crown-zenith",
    rareza: "rare",
    psa: "10",
    imagen: "https://images.pokemontcg.io/swsh12pt5/16.png"
  },
  {
    nombre: "Umbreon VMAX",
    codigo: "215/203",
    expansion: "evolving-skies",
    rareza: "secret",
    psa: "10",
    imagen: "https://images.pokemontcg.io/swsh7/215.png"
  },
  {
    nombre: "Gengar VMAX",
    codigo: "271/264",
    expansion: "fusion-strike",
    rareza: "secret",
    psa: "9",
    imagen: "https://images.pokemontcg.io/swsh8/271.png"
  },
  {
    nombre: "Palkia VSTAR",
    codigo: "208/189",
    expansion: "astral-radiance",
    rareza: "secret",
    psa: "10",
    imagen: "https://images.pokemontcg.io/swsh10/208.png"
  },
  {
    nombre: "Lumineon V",
    codigo: "156/172",
    expansion: "brilliant-stars",
    rareza: "ultra",
    psa: "8",
    imagen: "https://images.pokemontcg.io/swsh9/156.png"
  },
  {
    nombre: "Ice Rider Calyrex VMAX",
    codigo: "203/198",
    expansion: "chilling-reign",
    rareza: "secret",
    psa: "10",
    imagen: "https://images.pokemontcg.io/swsh6/203.png"
  },
  {
    nombre: "Rayquaza VMAX",
    codigo: "218/203",
    expansion: "evolving-skies",
    rareza: "secret",
    psa: "10",
    imagen: "https://images.pokemontcg.io/swsh7/218.png"
  },
  {
    nombre: "Scizor VMAX",
    codigo: "193/189",
    expansion: "darkness-ablaze",
    rareza: "ultra",
    psa: "9",
    imagen: "https://images.pokemontcg.io/swsh3/193.png"
  },
  {
    nombre: "Tyranitar V",
    codigo: "155/163",
    expansion: "battle-styles",
    rareza: "ultra",
    psa: "8",
    imagen: "https://images.pokemontcg.io/swsh5/155.png"
  },
  {
    nombre: "Charizard Holo",
    codigo: "025/185",
    expansion: "vivid-voltage",
    rareza: "rare",
    psa: "10",
    imagen: "https://images.pokemontcg.io/swsh4/25.png"
  }
];

function cargarCartas(lista) {
  const grid = document.getElementById("resultados");
  grid.innerHTML = "";

  lista.forEach(c => {
    grid.innerHTML += `
      <div class="card-item"
           data-exp="${c.expansion}"
           data-rareza="${c.rareza}"
           data-psa="${c.psa}">
        <img src="${c.imagen}">
        <h4>${c.nombre}</h4>
        <p class="card-code">${c.codigo} – ${c.expansion.replace("-", " ")}</p>
      </div>
    `;
  });
}

cargarCartas(cartas);

function aplicarFiltros() {
  const exp = document.getElementById("filtroExp").value;
  const rareza = document.getElementById("filtroRareza").value;
  const psa = document.getElementById("filtroPSA").value;
  const texto = document.getElementById("searchInput").value.toLowerCase();

  const filtradas = cartas.filter(c => {
    return (
      (exp === "" || c.expansion === exp) &&
      (rareza === "" || c.rareza === rareza) &&
      (psa === "" || c.psa === psa) &&
      (texto === "" ||
        c.nombre.toLowerCase().includes(texto) ||
        c.codigo.includes(texto))
    );
  });

  cargarCartas(filtradas);
}

document.getElementById("btnAplicar").onclick = aplicarFiltros;
document.getElementById("btnBuscar").onclick = aplicarFiltros;
