# 🌤️ ClimaApp

Um aplicativo web moderno, simples e responsivo para consulta de dados meteorológicos em tempo real, utilizando HTML5, CSS3 modernos e JavaScript assíncrono (Fetch API).

---

## 🚀 Funcionalidades

- **Busca Global:** Encontre o clima de qualquer cidade do mundo.
- **Geocodificação Integrada:** Converte dinamicamente o nome da cidade em coordenadas geográficas.
- **Painel Visual Avançado:** Exibe dados essenciais além da temperatura comum:
  - 🌡️ Temperatura atual
  - 🔥 Sensação Térmica
  - 💧 Umidade Relativa do Ar
  - 💨 Velocidade do Vento
- **Interface Responsiva & Moderna:** Layout limpo com efeitos de vidro (*blur/glassmorphism*) e gradientes adaptáveis.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estruturação semântica da aplicação.
- **CSS3:** Estilização moderna utilizando Grid, Flexbox e transições suaves.
- **JavaScript (ES6+):** Lógica de consumo de API usando `async/await` e manipulação do DOM.
- **API Open-Meteo:** Provedor gratuito e sem chaves de dados meteorológicos e geocodificação.
- **Font Awesome:** Ícones vetoriais para enriquecimento visual.

---

## 📂 Estrutura do Projeto

```text
├── index.html          # Página principal e estrutura do app
├── css/
│   └── style.css       # Estilização completa e responsiva
└── js/
    └── script.js       # Consumo da API e renderização dos dados