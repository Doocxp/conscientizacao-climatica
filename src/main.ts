import "./styles.css";

type City = {
  name: string;
  state: string;
  latitude: number;
  longitude: number;
};

type ClimateSnapshot = {
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  precipitation: number;
  windSpeed: number;
  airQualityIndex: number;
  pm25: number;
  updatedAt: string;
  source: "api" | "sample";
};

type DiagnosticQuestion = {
  id: string;
  label: string;
  area: string;
};

type Action = {
  title: string;
  description: string;
  impact: "Alto" | "Medio" | "Inicial";
};

const cities: City[] = [
  { name: "Sao Paulo", state: "SP", latitude: -23.5505, longitude: -46.6333 },
  { name: "Rio de Janeiro", state: "RJ", latitude: -22.9068, longitude: -43.1729 },
  { name: "Curitiba", state: "PR", latitude: -25.4284, longitude: -49.2733 },
  { name: "Recife", state: "PE", latitude: -8.0476, longitude: -34.877 },
  { name: "Brasilia", state: "DF", latitude: -15.7939, longitude: -47.8828 }
];

const questions: DiagnosticQuestion[] = [
  {
    id: "energy",
    area: "Energia",
    label: "A startup acompanha ou revisa o consumo de energia eletrica?"
  },
  {
    id: "waste",
    area: "Residuos",
    label: "Existe separacao de residuos reciclaveis e descarte adequado?"
  },
  {
    id: "mobility",
    area: "Mobilidade",
    label: "A equipe incentiva transporte coletivo, bicicleta, carona ou trabalho remoto?"
  },
  {
    id: "paper",
    area: "Processos",
    label: "Os processos internos evitam impressoes e priorizam documentos digitais?"
  },
  {
    id: "culture",
    area: "Cultura",
    label: "A equipe recebe orientacoes periodicas sobre sustentabilidade e clima?"
  }
];

const educationCards = [
  {
    title: "Dados climaticos como ferramenta de decisao",
    text: "Temperatura, chuva, vento e qualidade do ar ajudam empresas a antecipar riscos, adaptar rotinas e proteger pessoas."
  },
  {
    title: "ODS no ambiente empresarial",
    text: "Os ODS 4 e 13 conectam educacao, inovacao e responsabilidade climatica em acoes praticas de baixo custo."
  },
  {
    title: "Mitigacao e adaptacao",
    text: "Mitigar significa reduzir impactos. Adaptar significa preparar processos e pessoas para eventos climaticos mais frequentes."
  }
];

const sampleClimate: ClimateSnapshot = {
  temperature: 24,
  apparentTemperature: 25,
  humidity: 68,
  precipitation: 0,
  windSpeed: 12,
  airQualityIndex: 42,
  pm25: 9,
  updatedAt: new Date().toISOString(),
  source: "sample"
};

const state = {
  selectedCity: cities[0],
  climate: sampleClimate,
  diagnostic: Object.fromEntries(questions.map((question) => [question.id, 1])) as Record<string, number>
};

const root = document.querySelector<HTMLDivElement>("#app");

if (!root) {
  throw new Error("Elemento principal nao encontrado.");
}

const app = root;

function qualityLabel(index: number): string {
  if (index <= 20) return "Muito boa";
  if (index <= 40) return "Boa";
  if (index <= 60) return "Moderada";
  if (index <= 80) return "Ruim";
  return "Critica";
}

function scoreLabel(score: number): string {
  if (score >= 76) return "Maturidade avancada";
  if (score >= 51) return "Maturidade intermediaria";
  if (score >= 26) return "Maturidade inicial";
  return "Ponto de partida";
}

function scoreTone(score: number): string {
  if (score >= 76) return "strong";
  if (score >= 51) return "good";
  if (score >= 26) return "attention";
  return "risk";
}

function calculateScore(): number {
  const total = Object.values(state.diagnostic).reduce((sum, value) => sum + value, 0);
  const max = questions.length * 3;
  return Math.round((total / max) * 100);
}

function buildActions(): Action[] {
  const values = state.diagnostic;
  const actions: Action[] = [];

  if (values.energy < 2) {
    actions.push({
      title: "Mapear consumo de energia",
      description: "Criar uma rotina mensal para registrar consumo, identificar horarios criticos e reduzir desperdicios.",
      impact: "Alto"
    });
  }

  if (values.waste < 2) {
    actions.push({
      title: "Implantar separacao de residuos",
      description: "Definir pontos de coleta e orientar a equipe sobre reciclaveis, organicos e descarte especial.",
      impact: "Medio"
    });
  }

  if (values.mobility < 2) {
    actions.push({
      title: "Criar politica de mobilidade consciente",
      description: "Estimular caronas, home office parcial e reunioes remotas para reduzir deslocamentos desnecessarios.",
      impact: "Alto"
    });
  }

  if (values.paper < 2) {
    actions.push({
      title: "Digitalizar fluxos internos",
      description: "Substituir formularios impressos por documentos compartilhados e assinaturas digitais quando possivel.",
      impact: "Inicial"
    });
  }

  if (values.culture < 2) {
    actions.push({
      title: "Realizar microcapacitacoes",
      description: "Promover encontros curtos para explicar dados climaticos, ODS e boas praticas aplicaveis a rotina.",
      impact: "Medio"
    });
  }

  if (actions.length === 0) {
    actions.push({
      title: "Evoluir para metas mensuraveis",
      description: "Definir metas trimestrais de reducao de consumo, residuos e emissao indireta, acompanhando os resultados.",
      impact: "Alto"
    });
  }

  return actions.slice(0, 4);
}

async function fetchClimate(city: City): Promise<ClimateSnapshot> {
  const forecastUrl = new URL("https://api.open-meteo.com/v1/forecast");
  forecastUrl.search = new URLSearchParams({
    latitude: city.latitude.toString(),
    longitude: city.longitude.toString(),
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,wind_speed_10m",
    timezone: "auto"
  }).toString();

  const airUrl = new URL("https://air-quality-api.open-meteo.com/v1/air-quality");
  airUrl.search = new URLSearchParams({
    latitude: city.latitude.toString(),
    longitude: city.longitude.toString(),
    current: "pm2_5,european_aqi",
    timezone: "auto"
  }).toString();

  const [forecastResponse, airResponse] = await Promise.all([fetch(forecastUrl), fetch(airUrl)]);

  if (!forecastResponse.ok || !airResponse.ok) {
    throw new Error("Nao foi possivel carregar os dados climaticos.");
  }

  const forecast = (await forecastResponse.json()) as {
    current: {
      temperature_2m: number;
      apparent_temperature: number;
      relative_humidity_2m: number;
      precipitation: number;
      wind_speed_10m: number;
      time: string;
    };
  };

  const air = (await airResponse.json()) as {
    current: {
      european_aqi: number;
      pm2_5: number;
    };
  };

  return {
    temperature: Math.round(forecast.current.temperature_2m),
    apparentTemperature: Math.round(forecast.current.apparent_temperature),
    humidity: Math.round(forecast.current.relative_humidity_2m),
    precipitation: forecast.current.precipitation,
    windSpeed: Math.round(forecast.current.wind_speed_10m),
    airQualityIndex: Math.round(air.current.european_aqi),
    pm25: Math.round(air.current.pm2_5),
    updatedAt: forecast.current.time,
    source: "api"
  };
}

function metricCard(label: string, value: string, helper: string): string {
  return `
    <article class="metric-card">
      <span>${label}</span>
      <strong>${value}</strong>
      <small>${helper}</small>
    </article>
  `;
}

function render(): void {
  const score = calculateScore();
  const actions = buildActions();
  const updatedAt = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short"
  }).format(new Date(state.climate.updatedAt));

  app.innerHTML = `
    <div class="shell">
      <aside class="sidebar">
        <div>
          <p class="eyebrow">Projeto de extensao</p>
          <h1>EcoStart Climate</h1>
          <p class="lead">Dashboard de conscientizacao climatica para startups.</p>
        </div>

        <label class="field">
          <span>Regiao monitorada</span>
          <select id="city-select">
            ${cities
              .map(
                (city) => `
                  <option value="${city.name}" ${city.name === state.selectedCity.name ? "selected" : ""}>
                    ${city.name} - ${city.state}
                  </option>
                `
              )
              .join("")}
          </select>
        </label>

        <div class="ods-list" aria-label="Objetivos de desenvolvimento sustentavel">
          <span>ODS 4</span>
          <span>ODS 13</span>
        </div>

        <div class="pilot-box">
          <strong>10</strong>
          <span>participantes no piloto com startups</span>
        </div>
      </aside>

      <main class="dashboard">
        <section class="hero-panel">
          <div>
            <p class="eyebrow">Painel em tempo real</p>
            <h2>${state.selectedCity.name}</h2>
            <p>Atualizado em ${updatedAt} · Fonte: ${state.climate.source === "api" ? "Open-Meteo" : "amostra local"}</p>
          </div>
          <div class="temperature">${state.climate.temperature}<span>°C</span></div>
        </section>

        <section class="metric-grid" aria-label="Indicadores climaticos">
          ${metricCard("Sensacao termica", `${state.climate.apparentTemperature}°C`, "Conforto percebido")}
          ${metricCard("Umidade", `${state.climate.humidity}%`, "Condicao atmosferica")}
          ${metricCard("Precipitacao", `${state.climate.precipitation} mm`, "Chuva no periodo")}
          ${metricCard("Vento", `${state.climate.windSpeed} km/h`, "Velocidade media")}
        </section>

        <section class="content-grid">
          <article class="panel air-panel">
            <div class="panel-heading">
              <div>
                <p class="eyebrow">Qualidade do ar</p>
                <h3>${qualityLabel(state.climate.airQualityIndex)}</h3>
              </div>
              <strong>${state.climate.airQualityIndex}</strong>
            </div>
            <div class="progress-track">
              <span style="width: ${Math.min(state.climate.airQualityIndex, 100)}%"></span>
            </div>
            <p>Material particulado fino: ${state.climate.pm25} µg/m³. O indicador ajuda a orientar cuidados em dias de maior risco.</p>
          </article>

          <article class="panel score-panel ${scoreTone(score)}">
            <p class="eyebrow">Diagnostico sustentavel</p>
            <div class="score-ring" style="--score-angle: ${score * 3.6}deg" aria-label="Pontuacao sustentavel">
              <strong>${score}</strong>
              <span>/100</span>
            </div>
            <h3>${scoreLabel(score)}</h3>
            <p>Resultado calculado a partir das praticas declaradas pela startup.</p>
          </article>
        </section>

        <section class="panel diagnostic-panel">
          <div class="panel-heading">
            <div>
              <p class="eyebrow">Autoavaliacao</p>
              <h3>Praticas sustentaveis da startup</h3>
            </div>
          </div>
          <form id="diagnostic-form" class="question-list">
            ${questions
              .map(
                (question) => `
                  <label class="question-item">
                    <span>
                      <small>${question.area}</small>
                      ${question.label}
                    </span>
                    <select name="${question.id}">
                      <option value="0" ${state.diagnostic[question.id] === 0 ? "selected" : ""}>Nao aplicado</option>
                      <option value="1" ${state.diagnostic[question.id] === 1 ? "selected" : ""}>Inicial</option>
                      <option value="2" ${state.diagnostic[question.id] === 2 ? "selected" : ""}>Em evolucao</option>
                      <option value="3" ${state.diagnostic[question.id] === 3 ? "selected" : ""}>Consolidado</option>
                    </select>
                  </label>
                `
              )
              .join("")}
          </form>
        </section>

        <section class="content-grid">
          <article class="panel">
            <p class="eyebrow">Plano de acao</p>
            <h3>Recomendacoes prioritarias</h3>
            <div class="action-list">
              ${actions
                .map(
                  (action) => `
                    <div class="action-item">
                      <span>${action.impact}</span>
                      <strong>${action.title}</strong>
                      <p>${action.description}</p>
                    </div>
                  `
                )
                .join("")}
            </div>
          </article>

          <article class="panel">
            <p class="eyebrow">Trilha educativa</p>
            <h3>Conteudos para capacitacao</h3>
            <div class="education-list">
              ${educationCards
                .map(
                  (card) => `
                    <div>
                      <strong>${card.title}</strong>
                      <p>${card.text}</p>
                    </div>
                  `
                )
                .join("")}
            </div>
          </article>
        </section>
      </main>
    </div>
  `;

  bindEvents();
}

function bindEvents(): void {
  const citySelect = document.querySelector<HTMLSelectElement>("#city-select");
  const diagnosticForm = document.querySelector<HTMLFormElement>("#diagnostic-form");

  citySelect?.addEventListener("change", async (event) => {
    const value = (event.target as HTMLSelectElement).value;
    const nextCity = cities.find((city) => city.name === value);

    if (!nextCity) return;

    state.selectedCity = nextCity;
    state.climate = { ...sampleClimate, updatedAt: new Date().toISOString() };
    render();

    try {
      state.climate = await fetchClimate(nextCity);
      render();
    } catch {
      state.climate = { ...sampleClimate, updatedAt: new Date().toISOString(), source: "sample" };
      render();
    }
  });

  diagnosticForm?.addEventListener("change", (event) => {
    const field = event.target as HTMLSelectElement;
    state.diagnostic[field.name] = Number(field.value);
    render();
  });
}

async function boot(): Promise<void> {
  render();

  try {
    state.climate = await fetchClimate(state.selectedCity);
  } catch {
    state.climate = { ...sampleClimate, updatedAt: new Date().toISOString(), source: "sample" };
  }

  render();
}

void boot();
