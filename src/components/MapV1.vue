<template>
    <div class="conteudo-maior">
        <div class="controls">
            <input type="text" v-model="startCoordinates" placeholder="Enter start lat,lng (e.g., -22.908, -43.189)" />
            <input type="text" v-model="endCoordinates" placeholder="Enter end lat,lng (e.g., -22.906, -43.180)" />
            <button @click="traceRoute">Trace Route</button>
        </div>
        <div id="map" style="height: 400px; width: 100%; margin-top: 10px;"></div>
    </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { Loader } from "@googlemaps/js-api-loader";

// Your Google Maps API key
const apiKey = "AIzaSyCvorPE3NyHNAbgpZpuWfAN28VuD5fTeCA";

// Reactive variables for coordinates
const startCoordinates = ref("");
const endCoordinates = ref("");
let map;
let directionsService;
let directionsRenderer;

onMounted(() => {
    const mapDiv = document.getElementById("map");

    // Load the Google Maps API
    const loader = new Loader({
        apiKey: apiKey,
        version: "weekly",
    });

    loader.load().then(() => {
        // Initialize the map
        map = new google.maps.Map(mapDiv, {
            center: { lat: -22.9080817, lng: -43.1897734 },
            zoom: 10,
        });

        // Initialize the Directions service and renderer
        directionsService = new google.maps.DirectionsService();
        directionsRenderer = new google.maps.DirectionsRenderer({
            map: map,
        });
    });
});

// Function to trace the route between start and end coordinates
const traceRoute = () => {
    if (!startCoordinates.value || !endCoordinates.value) {
        alert("Please enter both start and end coordinates.");
        return;
    }

    // Parse the coordinates
    const [startLat, startLng] = startCoordinates.value.split(",").map(Number);
    const [endLat, endLng] = endCoordinates.value.split(",").map(Number);

    // Validate coordinates
    if (isNaN(startLat) || isNaN(startLng) || isNaN(endLat) || isNaN(endLng)) {
        alert("Please enter valid latitude and longitude.");
        return;
    }

    // Create request object for directions API
    const request = {
        origin: { lat: startLat, lng: startLng },
        destination: { lat: endLat, lng: endLng },
        travelMode: google.maps.TravelMode.DRIVING, // You can change this to WALKING, BICYCLING, etc.
    };

    // Request the route
    directionsService.route(request, (result, status) => {
        if (status === google.maps.DirectionsStatus.OK) {
            // Render the route on the map
            directionsRenderer.setDirections(result);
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
</style>