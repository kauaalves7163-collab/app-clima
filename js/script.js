const botaoBuscar = document.getElementById('buscar-btn');
const inputCidade = document.getElementById('cidade-input');
const divResultado = document.getElementById('resultado');

async function buscarClima() {
    const cidade = inputCidade.value.trim();

    if (cidade === "") {
        divResultado.innerHTML = "<p style='color: #dc3545; font-weight: 500;'>Por favor, digite uma cidade.</p>";
        return;
    }

    divResultado.innerHTML = `
        <div style="padding: 20px;">
            <i class="fa-solid fa-circle-notch fa-spin fa-2x" style="color: #2a5298;"></i>
            <p style="margin-top: 10px; color: #666;">Buscando dados...</p>
        </div>
    `;

    try {
        // 1. Geocodificação (Cidade -> Coordenadas)
        const urlGeo = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidade)}&count=1&language=pt&format=json`;
        const respostaGeo = await fetch(urlGeo);
        const dadosGeo = await respostaGeo.json();

        if (!dadosGeo.results || dadosGeo.results.length === 0) {
            divResultado.innerHTML = "<p style='color: #dc3545; font-weight: 500;'><i class='fa-solid fa-triangle-exclamation'></i> Cidade não encontrada.</p>";
            return;
        }

        const { latitude, longitude, name, country } = dadosGeo.results[0];

        // 2. Busca do Clima com Sensação Térmica, Umidade e Vento
        const urlClima = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m&timezone=auto`;
        const respostaClima = await fetch(urlClima);
        const dadosClima = await respostaClima.json();

        // Extraindo os dados da nova estrutura da API
        const climaAtual = dadosClima.current;
        const temp = Math.round(climaAtual.temperature_2m);
        const sensacao = Math.round(climaAtual.apparent_temperature);
        const umidade = climaAtual.relative_humidity_2m;
        const vento = Math.round(climaAtual.wind_speed_10m);

        // 3. Renderização do Layout Super Visual
        divResultado.innerHTML = `
            <h3 class="cidade-titulo">${name}, ${country}</h3>
            <div class="temp-principal">${temp}°C</div>
            
            <div class="detalhes-grid">
                <div class="info-box">
                    <i class="fa-solid fa-temperature-three-quarters"></i>
                    <p>Sensação</p>
                    <span>${sensacao}°C</span>
                </div>
                <div class="info-box">
                    <i class="fa-solid fa-droplet"></i>
                    <p>Umidade</p>
                    <span>${umidade}%</span>
                </div>
                <div class="info-box">
                    <i class="fa-solid fa-wind"></i>
                    <p>Vento</p>
                    <span>${vento} km/h</span>
                </div>
                <div class="info-box">
                    <i class="fa-solid fa-location-dot"></i>
                    <p>Localização</p>
                    <span style="font-size: 0.85rem;">${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°</span>
                </div>
            </div>
        `;

    } catch (erro) {
        console.error(erro);
        divResultado.innerHTML = "<p style='color: #dc3545; font-weight: 500;'><i class='fa-solid fa-circle-xmark'></i> Erro ao conectar com o serviço.</p>";
    }
}

botaoBuscar.addEventListener('click', buscarClima);
inputCidade.addEventListener('keypress', (e) => { if (e.key === 'Enter') buscarClima(); });