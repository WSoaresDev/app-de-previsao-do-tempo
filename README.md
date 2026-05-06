# 🌦️ Nimbus — Dynamic Weather App

<div align="center">

![Nimbus Banner](https://images.unsplash.com/photo-1504608524841-42584120d238?w=900&q=80&fit=crop)

**Uma experiência climática imersiva com design Glassmorphism e dados em tempo real.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![OpenWeatherMap](https://img.shields.io/badge/API-OpenWeatherMap-EB6E4B?style=flat)](https://openweathermap.org/api)

</div>

---

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Tecnologias](#-tecnologias)
- [Estrutura de Arquivos](#-estrutura-de-arquivos)
- [Como Rodar](#-como-rodar)
- [Obtendo a API Key](#-obtendo-a-api-key)
- [Temas Dinâmicos](#-temas-dinâmicos)
- [Segurança e API Key](#-segurança-e-api-key)

---

## 🌍 Sobre o Projeto

O **Nimbus** é um aplicativo de clima full front-end, construído com HTML5, CSS3 moderno e JavaScript Vanilla (ES6+), sem nenhum framework externo. O objetivo é oferecer dados climáticos precisos em tempo real com uma experiência visual verdadeiramente imersiva — o fundo, as cores e os efeitos animados mudam dinamicamente conforme a condição climática da cidade buscada.

---

## ✅ Funcionalidades

- [x] **Geolocalização automática** — detecta sua cidade ao abrir o app
- [x] **Busca por cidade** — qualquer cidade do mundo
- [x] **Temperatura atual** em °C (com máxima e mínima do dia)
- [x] **Sensação térmica** (feels like)
- [x] **Umidade relativa do ar**
- [x] **Velocidade do vento** (convertida para km/h)
- [x] **Pressão atmosférica** (hPa)
- [x] **Visibilidade** (km)
- [x] **Horários de nascer e pôr do sol**
- [x] **Previsão para os próximos 5 dias**
- [x] **Ícone oficial** da OpenWeatherMap API
- [x] **Temas dinâmicos** — background e cores mudam com o clima
- [x] **Partículas animadas** — chuva, neve, raios, estrelas
- [x] **Design Glassmorphism** com Dark Mode
- [x] **Responsivo** — mobile, tablet e desktop
- [x] **Gerenciamento de API Key** via modal integrado + localStorage
- [x] **Tratamento de erros** — chave inválida, cidade não encontrada, limites de API
- [x] **Micro-interações** — hover, transições suaves, animações de entrada

---

## 🛠️ Tecnologias

| Tecnologia | Uso |
|---|---|
| **HTML5** | Estrutura semântica do app |
| **CSS3 Moderno** | Glassmorphism, animações, custom properties |
| **JavaScript ES6+** | Lógica, módulos IIFE, async/await |
| **OpenWeatherMap API** | Dados climáticos em tempo real |
| **Google Fonts** | Poppins + Montserrat |

---

## 📂 Estrutura de Arquivos

```
app-de-previsao-do-tempo/
│
├── index.html                  # Página principal
├── .env.example                # Template do arquivo de variáveis de ambiente
├── .gitignore
├── README.md
│
└── assets/
    ├── css/
    │   └── style.css           # Estilos completos (design system + temas)
    │
    └── js/
        ├── config.js           # Gerenciamento da API Key
        ├── weather.js          # Serviço da OpenWeatherMap API
        ├── ui.js               # Renderização, temas e partículas
        └── app.js              # Controller principal
```

---

## 🚀 Como Rodar

### Opção 1 — Live Server (VS Code) ⭐ Recomendado

1. **Instale a extensão** [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) no VS Code.

2. **Clone ou baixe** o projeto:
   ```bash
   git clone https://github.com/seu-usuario/nimbus-weather-app.git
   cd nimbus-weather-app
   ```

3. **Abra o projeto** no VS Code:
   ```bash
   code .
   ```

4. **Clique com o botão direito** em `index.html` → **"Open with Live Server"**

5. **Na primeira abertura**, o app mostrará um modal pedindo sua API Key da OpenWeatherMap. Cole-a lá e clique em **Salvar e Continuar**.

---

### Opção 2 — Embutir a chave diretamente (uso pessoal)

Se você prefere não digitar a chave pelo modal, crie um arquivo `assets/js/env.js`:

```js
// assets/js/env.js
// ⚠️ Adicione este arquivo ao .gitignore antes de commitá-lo!
window.WEATHER_API_KEY = 'SUA_CHAVE_AQUI';
```

E adicione a tag no `index.html`, **antes** dos outros scripts:

```html
<script src="assets/js/env.js"></script>
<script src="assets/js/config.js"></script>
<!-- ... demais scripts ... -->
```

---

### Opção 3 — Servidor local com Python

```bash
# Python 3
python -m http.server 8080

# Acesse: http://localhost:8080
```

---

### Opção 4 — Deploy estático (Netlify, Vercel, GitHub Pages)

Suba o projeto para qualquer hospedagem estática. A API Key pode ser inserida pelo modal na primeira visita (fica salva no `localStorage` do browser do usuário).

> **Dica Netlify/Vercel com SSR:** Para ocultar a chave em produção, crie uma serverless function que proxy as requisições para a OpenWeatherMap. Consulte a documentação da sua plataforma.

---

## 🔑 Obtendo a API Key

### Passo a passo

1. Acesse **[openweathermap.org](https://home.openweathermap.org/users/sign_up)** e crie uma conta gratuita.

2. Após o login, clique no seu nome de usuário (canto superior direito) → **"My API Keys"**.

3. Na seção **"API Keys"**, você verá uma chave padrão já gerada (`Default`). Copie-a.

4. *(Opcional)* Crie uma nova chave clicando em **"Generate"** e dando um nome (ex: `nimbus-app`).

5. **⚠️ Aguarde até 2 horas** após criar a conta para a chave ficar ativa.

### Endpoints utilizados

| Endpoint | Descrição |
|---|---|
| `/data/2.5/weather` | Clima atual |
| `/data/2.5/forecast` | Previsão 5 dias (intervalos de 3h) |

### Plano Free

O plano gratuito inclui:
- ✅ 1.000 chamadas/dia
- ✅ Dados atuais + previsão 5 dias
- ✅ Sem cartão de crédito

---

## 🎨 Temas Dinâmicos

O app detecta o campo `weather[0].main` retornado pela API e aplica um tema visual completo:

| `weather.main` | Tema | Efeito de Partículas |
|---|---|---|
| `Clear` | Azul/dourado profundo | ✨ Estrelas piscando |
| `Clouds` | Azul acinzentado | 💨 Partículas flutuantes |
| `Rain` | Azul escuro | 🌧️ Chuva animada (120 gotas) |
| `Drizzle` | Azul escuro (suave) | 🌦️ Garoa (60 gotas) |
| `Thunderstorm` | Roxo/preto | ⛈️ Chuva intensa + relâmpagos |
| `Snow` | Azul gélido | ❄️ Flocos de neve |
| `Mist/Fog/Haze` | Cinza escuro | 🌫️ Névoa flutuante |
| `Smoke/Dust/Sand/Ash` | Cinza muito escuro | 🌫️ Partículas de poeira |
| `Squall/Tornado` | Cinza tempestuoso | 🌫️ Névoa densa |

---

## 🔒 Segurança e API Key

### ⚠️ Limitação do Front-End puro

Em uma aplicação 100% front-end (HTML/CSS/JS sem backend), **é impossível ocultar completamente uma API Key** — qualquer chave inserida no código-fonte ou no `localStorage` pode ser vista por qualquer pessoa que inspecionar o browser.

### Estratégias por contexto

| Contexto | Estratégia recomendada |
|---|---|
| **Uso pessoal / local** | Salvar no `localStorage` (modal) ou `window.WEATHER_API_KEY` |
| **Projeto de portfólio** | Usar chave com domínio restrito nas configs da OWM |
| **Produção real** | Criar um **backend proxy** (Node.js, Netlify Function, Vercel Edge) |

### Backend Proxy (recomendado para produção)

Exemplo com Netlify Functions (`netlify/functions/weather.js`):

```js
const fetch = require('node-fetch');

exports.handler = async (event) => {
  const { city } = event.queryStringParameters;
  const API_KEY = process.env.WEATHER_API_KEY; // variável de ambiente do servidor

  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&lang=pt_br&appid=${API_KEY}`
  );
  const data = await res.json();

  return { statusCode: 200, body: JSON.stringify(data) };
};
```

Assim, a chave fica **somente no servidor** e o front-end chama `/api/weather?city=...`.

---

## 📸 Preview

```
┌─────────────────────────────────────────┐
│ ◎ Nimbus              [📍 Minha localização] │
│                                          │
│ [🔍 Buscar cidade...        ] [Buscar]   │
│                                          │
│ ┌──────────────────────────────────────┐ │
│ │ Rio de Janeiro           🌤           │ │
│ │ Brasil · segunda-feira, 5 de maio    │ │
│ │                                      │ │
│ │  28°C                               │ │
│ │  ↓ 22°  ↑ 31°                       │ │
│ │  Parcialmente nublado  Sensação: 32° │ │
│ │ ──────────────────────────────────── │ │
│ │ 💧 78%  💨 14km/h  🌡 1013hPa ...   │ │
│ │ ──────────────────────────────────── │ │
│ │ Previsão 5 dias                      │ │
│ │ Ter  Qua  Qui  Sex  Sáb              │ │
│ │ 29°  27°  25°  28°  30°             │ │
│ └──────────────────────────────────────┘ │
└──────────────────────────────────────────┘
```

---

## 👨‍💻 Autor

Desenvolvido por Wendel Soares como projeto de portfólio Full Stack Front-End.

---

## 📄 Licença

MIT License — sinta-se livre para usar, modificar e distribuir.
