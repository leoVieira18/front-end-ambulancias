<template>
    <!-- <div class="conteudo-maior-extra"> -->
    <!-- <div> -->
    <div class="controls">
        <!-- <input type="text" v-model="startCoordinates" placeholder="Enter start lat,lng (e.g., -22.908, -43.189)" />
            <input type="text" v-model="endCoordinates" placeholder="Enter end lat,lng (e.g., -22.906, -43.180)" /> -->
        <!-- <button @click="traceRoute">Traçar Rota</button> -->
    </div>

    <div v-if="routeDetails">
        <!-- <p><strong>A:</strong> {{ item.unidade_solicitante.NOME_FANTA }} </p>
        <p><strong>B:</strong> {{ dados.NOME_FANTA }} </p> -->
        <p><strong>Distância:</strong> {{ routeDetails.distance }} km</p>
        <p><strong>Tempo Estimado de Chegada:</strong> {{ routeDetails.estimatedArrival }}</p>
    </div>

    <div id="map" style="height: 240px; width: 100%; margin-top: 10px;"></div>
    <!-- </div> -->
</template>

<script setup>
import { onMounted, ref, watch } from "vue";
import { Loader } from "@googlemaps/js-api-loader";

// Sua chave da API do Google Maps
const apiKey = "AIzaSyCvorPE3NyHNAbgpZpuWfAN28VuD5fTeCA";

// Variáveis reativas para coordenadas
const startCoordinates = ref("");
const endCoordinates = ref("");
let map;
let directionsService;
let directionsRenderer;

// Variáveis para armazenar detalhes da rota
const routeDetails = ref(null);

const { item, dados } = defineProps({
    dados: [String, Object],
    item: Object
});

onMounted(() => {
    setTimeout(() => {
        traceRoute();
    }, 500);

    const mapDiv = document.getElementById("map");

    // Carregar a API do Google Maps
    const loader = new Loader({
        apiKey: apiKey,
        version: "weekly",
    });

    loader.load().then(() => {
        // Inicializar o mapa
        const lat = Number(item.unidade_solicitante.LAT);
        const lng = Number(item.unidade_solicitante.LNG);

        map = new google.maps.Map(mapDiv, {
            center: { lat: lat, lng: lng },
            zoom: 18,
            disableDefaultUI: true,
            zoomControl: true
        });



        // Inicializar o serviço e renderizador de direções
        directionsService = new google.maps.DirectionsService();
        directionsRenderer = new google.maps.DirectionsRenderer({
            map: map,
        });
    });
});

// Função para traçar a rota entre as coordenadas de início e fim
const traceRoute = () => {

    startCoordinates.value = (item.unidade_solicitante.LAT + "," + item.unidade_solicitante.LNG)
    endCoordinates.value = (dados.LAT + "," + dados.LNG)

    // Parse as coordenadas
    const [startLat, startLng] = startCoordinates.value.split(",").map(Number);
    const [endLat, endLng] = endCoordinates.value.split(",").map(Number);

    // Validar coordenadas
    if (isNaN(startLat) || isNaN(startLng) || isNaN(endLat) || isNaN(endLng)) {
        alert("Please enter valid latitude and longitude.");
        return;
    }

    // Criar o objeto de requisição para a API de direções
    const request = {
        origin: { lat: startLat, lng: startLng },
        destination: { lat: endLat, lng: endLng },
        travelMode: google.maps.TravelMode.DRIVING, // Pode ser WALKING, BICYCLING, etc.
        drivingOptions: {
            departureTime: new Date(),  // Considerar o tráfego atual
            trafficModel: google.maps.TrafficModel.BEST_GUESS, // Pode ser 'BEST_GUESS', 'PESSIMISTIC', 'OPTIMISTIC'
        },
    };

    // Solicitar a rota
    directionsService.route(request, (result, status) => {
        if (status === google.maps.DirectionsStatus.OK) {
            // Renderizar a rota no mapa
            directionsRenderer.setDirections(result);

            // Extrair os detalhes da rota
            const route = result.routes[0].legs[0];

            // Calcular distância em km
            const distance = (route.distance.value / 1000).toFixed(2); // Convertido para km

            // Calcular horário estimado de chegada
            const duration = route.duration.value; // Tempo em segundos
            const estimatedArrival = new Date(Date.now() + duration * 1000).toLocaleTimeString();

            // Atualizar o estado com os detalhes da rota
            routeDetails.value = {
                distance: distance,
                estimatedArrival: estimatedArrival,
            };
        } else {
            alert("Directions request failed due to " + status);
        }
    });
};
</script>

<style scoped>
.controls {
    display: flex;
    gap: 10px;
    margin-bottom: 10px;
}

input {
    flex: 1;
    padding: 8px;
    font-size: 14px;
}

button {
    padding: 8px 16px;
    font-size: 14px;
    background-color: #4caf50;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}

button:hover {
    background-color: #45a049;
}

p {
    font-size: 16px;
    margin: 5px 0;
}
</style>
