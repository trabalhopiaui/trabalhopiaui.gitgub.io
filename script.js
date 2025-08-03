// Cria o mapa
var map = L.map('map').setView([-5.0892, -42.8019], 6); // Coordenadas de Teresina

// Adiciona camada do OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: 'Map data © OpenStreetMap contributors'
}).addTo(map);

// Lista de locais com coordenadas
var locais = [
    {nome: "Teresina (Capital)", coord: [-5.0892, -42.8019]},
    {nome: "Parque Nacional da Serra da Capivara", coord: [-8.8446, -42.5585]},
    {nome: "Delta do Parnaíba", coord: [-2.748, -41.846]},
    {nome: "Praia de Barra Grande", coord: [-2.929, -41.403]}
];

// Adiciona marcadores no mapa
locais.forEach(local => {
    L.marker(local.coord).addTo(map)
        .bindPopup(`<b>${local.nome}</b>`);
});
