const cardContainer = document.getElementById("card-container");
const grid = document.getElementById("grid");

const typeColors = {
  dragon: "#1410d6ff",
  fighting: "#ee5c30ff",
  grass: "#55f955ff",
  ice: "#5ed1eeff",
  water: "#087cf0ff",
  ghost: "#9872d4ff",
  ground: "#db7b3aff",
  flying: "#aebdfdff",
  steel: "#9eb7baff",
  fire: "#ff4422ff",
  bug: "#aabb22ff",
  normal: "#aaaa99ff",
  psychic: "#ff5599ff",
  electric: "#ffcc33ff",
  fairy: "#ee99eeff",
  poison: "#aa5599ff",
  rock: "#bbaa66ff",
  dark: "#775544ff",
};

async function fetchAndCreateCard(pokemon) {
  try {
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${pokemon}`
    );
    if (!response.ok) throw new Error("Pokémon não encontrado");
    const data = await response.json();
    createCardHTML(data);
  } catch (error) {
    console.error(error);
  }
}

function createCardHTML(data) {
  const name = data.name;
  const id = data.id.toString().padStart(3, "0");
  const imgUrl =
    data.sprites.other["official-artwork"].front_default ||
    data.sprites.front_default;

  const altura = data.height / 10;
  const peso = data.weight / 10;

  const abilities = data.abilities
    .map((a) => a.ability.name)
    .slice(0, 2)
    .join(", ");

  const stats = {};
  data.stats.forEach((s) => {
    stats[s.stat.name] = s.base_stat;
  });

  const atk = stats["attack"] || 0;
  const def = stats["defense"] || 0;

  const mainType = data.types[0].type.name;
  const color = typeColors[mainType] || "#777";

  const typesHtml = data.types
    .map((t) => {
      const tName = t.type.name;
      const tColor = typeColors[tName] || "#777";

      return `<span class="type-badge" data-color="${tColor}">${tName}</span>`;
    })
    .join("");

  const card = document.createElement("div");
  card.classList.add("pokemon-card");


  card.style.setProperty("--main-color", color);

  card.innerHTML = `
        <div class="card-header">
            <img src="${imgUrl}" alt="${name}" class="poke-image">
        </div>

        <div class="card-body">
            <span class="poke-id">#${id}</span>
            <h2 class="poke-name">${name}</h2>

            <div class="types">${typesHtml}</div>

            <div class="info-row">
                <div class="info-box">
                    <h4>Altura</h4>
                    <p>${altura} m</p>
                </div>
                <div class="info-box">
                    <h4>Peso</h4>
                    <p>${peso} kg</p>
                </div>
            </div>

            <div class="abilities">
                <strong>Habilidades:</strong> ${abilities}
            </div>

            <div class="stats-wrapper">
                <div class="stat-line">
                    <span class="stat-label">ATK</span>
                    <span class="stat-value">${atk}</span>
                    <div class="progress-bg">
                        <div class="progress-fill" data-value="${atk}"></div>
                    </div>
                </div>

                <div class="stat-line">
                    <span class="stat-label">DEF</span>
                    <span class="stat-value">${def}</span>
                    <div class="progress-bg">
                        <div class="progress-fill" data-value="${def}"></div>
                    </div>
                </div>
            </div>
        </div>
    `;

  grid.appendChild(card);

 
  card.querySelectorAll(".type-badge").forEach((badge) => {
    badge.style.backgroundColor = badge.getAttribute("data-color");
  });

 
  card.querySelectorAll(".progress-fill").forEach((bar) => {
    const value = bar.getAttribute("data-value");
    bar.style.width = `${Math.min(value / 2, 100)}%`;
  });
}

(async function init() {
  await fetchAndCreateCard("bulbasaur");
  await fetchAndCreateCard("Ivysaur");
  await fetchAndCreateCard("Venusaur");
  await fetchAndCreateCard("Decidueye");
  await fetchAndCreateCard("Torterra");
  await fetchAndCreateCard("Rillaboom");
  await fetchAndCreateCard("Meowscarada");
  await fetchAndCreateCard("Sceptile");
  await fetchAndCreateCard("Leafeon");
  await fetchAndCreateCard("Ogerpon");
  await fetchAndCreateCard("Celebi");
  await fetchAndCreateCard("Tsareena");
})();
