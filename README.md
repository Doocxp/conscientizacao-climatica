# Conscientizacao Climatica

Dashboard interativa em TypeScript para educacao e conscientizacao climatica aplicada a startups e pequenas empresas.

O projeto combina dados climaticos em tempo real, diagnostico de praticas sustentaveis, trilha educativa e plano de acao personalizado. Ele foi desenvolvido como proposta de extensao universitaria alinhada aos Objetivos de Desenvolvimento Sustentavel:

- ODS 4: Educacao de qualidade
- ODS 13: Acao contra a mudanca global do clima

## Objetivo

Promover a conscientizacao climatica e apoiar empresas/startups na adocao de praticas sustentaveis por meio de uma ferramenta digital acessivel, educativa e orientada a dados.

## Funcionalidades

- Painel climatico em tempo real com dados da API Open-Meteo.
- Indicadores de temperatura, umidade, vento, precipitacao e qualidade do ar.
- Diagnostico sustentavel com pontuacao da maturidade ambiental da startup.
- Plano de acao gerado com base nas respostas do diagnostico.
- Trilha educativa com conteudos curtos sobre clima, ODS e praticas empresariais sustentaveis.
- Interface responsiva para uso em apresentacoes, oficinas e testes com participantes.

## Publico-alvo

Startups, pequenas empresas e equipes interessadas em iniciar ou fortalecer praticas sustentaveis no ambiente corporativo.

O piloto foi estruturado para atender diretamente 10 participantes em atividades de teste, capacitacao e coleta de feedback.

## Tecnologias

- TypeScript
- Vite
- HTML5
- CSS3
- Open-Meteo Weather API
- Open-Meteo Air Quality API

## Como executar

Instale as dependencias:

```bash
npm install
```

Execute o ambiente de desenvolvimento:

```bash
npm run dev
```

Gere uma versao de producao:

```bash
npm run build
```

Valide a tipagem TypeScript:

```bash
npm run typecheck
```

## Estrutura

```text
.
├── docs/
│   ├── projeto-extensao.md
│   ├── questionario-diagnostico.md
│   └── roteiro-capacitacao.md
├── src/
│   ├── main.ts
│   └── styles.css
├── index.html
├── package.json
└── tsconfig.json
```

## Resultados esperados

- Aumento da compreensao dos participantes sobre dados climaticos e impactos ambientais.
- Identificacao de oportunidades simples de melhoria dentro das startups.
- Criacao de planos de acao sustentaveis e adaptados a realidade de cada equipe.
- Fortalecimento da formacao cidada, academica e profissional por meio da tecnologia aplicada a desafios sociais.

## Status

Versao inicial do projeto criada para apresentacao academica e evolucao em ambiente real de extensao.
