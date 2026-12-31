# Ecoleta Web

Interface web para cadastrar pontos de coleta de resíduos recicláveis.

![Ecoleta](.github/capa.svg)

## Funcionalidades

- Cadastro de ponto de coleta com foto por arrastar e soltar
- Escolha da localização no mapa
- Estados e cidades carregados da API do IBGE

## Tecnologias

React · TypeScript · React Router · Leaflet · Axios

## Como executar

Inicie antes a [API](https://github.com/phprograming/ecoleta-backend).

```bash
git clone https://github.com/phprograming/ecoleta-frontend.git
cd ecoleta-frontend
npm install
npm start
```

Use `REACT_APP_API_URL` se a API não estiver em `http://localhost:3333`.

O projeto usa `react-scripts` 3. Em Node.js 17 ou superior, defina `NODE_OPTIONS=--openssl-legacy-provider`.

## Sobre

Projeto de estudo feito a partir da Next Level Week 1 da Rocketseat.

Desenvolvido por **Paulo Henrique Barbosa Santos** · [LinkedIn](https://www.linkedin.com/in/paulo-henrique-barbosa/) · [GitHub](https://github.com/phprograming)
