const pokemon = "chikorita";
fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
  .then(response => {
    if (!response.ok) {
      throw new Error('Pokémon não encontrado');
    }
    resultPokemon = response.json();
    return resultPokemon;
  })
  .then(data => {
    const nome = data.name;
    const imgFrontal = data.sprites?.front_default;
    const imgTraseira = data.sprites?.back_default;
    const audio = data.cries?.latest;
    const altura = data.height;
    const peso = data.weight;
    const tipos = (data.types || []).map(tipo => tipo.type.name).join(", ");

    console.log('Nome:', nome);
    console.log('Frontal:', imgFrontal);
    console.log('Traseira:', imgTraseira);
    console.log('Áudio:', audio);
    console.log('Altura:', altura);
    console.log('Peso:', peso);
    console.log('Tipos:', tipos);

    const resultado = document.getElementById('resultado');

    const template = `
      <h2>${nome}</h2>
      <p>Altura: ${altura}</p>
      <p>Peso: ${peso}</p>
      <p>Tipos: ${tipos}</p>
      ${imgFrontal ? `<img src="${imgFrontal}" alt="${nome} frontal">` : ''}
      ${imgTraseira ? `<img src="${imgTraseira}" alt="${nome} traseira">` : ''}
      ${audio ? `<audio controls src="${audio}">Seu navegador não suporta áudio.</audio>` : ''}
    `;

    if (resultado) {
      resultado.innerHTML = template;
    } else {
      console.warn('Elemento #resultado não encontrado');
    }

  } )
  .catch(error => {
    console.log('Fetch error:', error);
  });