<template>
    <div class="container-upa">

        <h4 class="text-center azul-primario fs-20">
            Veja aqui os tempos de espera de atendimento nas unidades de urgência e emergência da cidade do Rio de
            Janeiro. Caso você
            esteja em situação de risco de vida (como ataque cardíaco ou uma crise epiléptica), priorize a unidade mais
            próxima.
        </h4>

        <h4 class="empty-warning mt-3" v-if="erroAjax">
            {{ erroAjax }}
        </h4>

        <div class="map-upas-container mt-3" v-if="upas && !itemSelecionado">
            <div id="map"></div>

            <div class="container-side-map">
                <div class="lista-upas mb-3">
                    <div v-for="(item, index) in upas" :key="index" class="d-flex mb-1">
                        <i class="bi bi-circle-fill upa-verde me-2"
                            v-if="verificaCor(item.tempoAtendimento, item.dataHoraAtualizacao) == 'verde'"></i>

                        <i class="bi bi-square-fill upa-laranja me-2"
                            v-if="verificaCor(item.tempoAtendimento, item.dataHoraAtualizacao) == 'laranja'"></i>

                        <i class="bi bi-triangle-fill upa-vermelho me-2"
                            v-if="verificaCor(item.tempoAtendimento, item.dataHoraAtualizacao) == 'vermelho'"></i>

                        <i class="bi bi-x-lg upa-cinza me-2"
                            v-if="verificaCor(item.tempoAtendimento, item.dataHoraAtualizacao) == 'cinza'"></i>

                        <div class="titulo-upa hover-opacity cursor-pointer" @click="itemSelecionado = item">{{
                            item.unidade }}</div>
                    </div>
                </div>

                <div class="legenda-lista-upas">
                    <h5>Tempo médio para atendimento</h5>

                    <div class="mb-1">
                        <i class="bi bi-circle-fill upa-verde me-2"></i>
                        <span>Abaixo de 30 min.</span>
                    </div>

                    <div class="mb-1">
                        <i class="bi bi-square-fill upa-laranja me-2"></i>
                        <span>De 30 min. a 1 h.</span>
                    </div>

                    <div class="mb-1">
                        <i class="bi bi-triangle-fill upa-vermelho me-2"></i>
                        <span>Acima de 1 h.</span>
                    </div>
                    <div class="mb-1">
                        <i class="bi bi-x-lg me-2"></i>
                        <span>Tempo médio indisponível</span>
                    </div>
                </div>
            </div>
        </div>



    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from '@/axios/axios-api'
import { useBaseStore } from "@/stores/base";

import "leaflet/dist/leaflet.css"
import * as L from 'leaflet';

const baseStore = useBaseStore();

const erroAjax = ref(null)
const itemSelecionado = ref(null)

const upas = ref(null)
// const upas = ref([
//     {
//         "cnes": "6716938",
//         "unidade": "SMS COORD DE EMERGENCIA REGIONAL CER BARRA - AP 40",
//         "logradouro": "AVENIDA AYRTON SENNA",
//         "numero": "2000",
//         "complemento": "",
//         "bairro": "BARRA DA TIJUCA",
//         "latitude": "-22.9942096006",
//         "longitude": "-43.3648069378",
//         "tempoAtendimento": "00:41:21",
//         "dataHoraAtualizacao": "2024-06-24 15:38:58"
//     }
// ])

const initialMap = ref(null);

onMounted(() => {
    // listaUpas()
    montaMapa();
    // remonta()
});

const remonta = () => {
    initialMap.value = null
    itemSelecionado.value = null
    setTimeout(() => {
        montaMapa()
    }, 500);
    setTimeout(() => {
        popula()
    }, 1000);
}

const montaMapa = () => {
    const tile1 = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
    const tile2 = 'https://tiles.stadiamaps.com/tiles/osm_bright/{z}/{x}/{y}{r}.png'

    initialMap.value = L.map('map').setView([-22.913904, -43.375411], 11);
    L.tileLayer(tile1, {
        maxZoom: 19,
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(initialMap.value);

    getLocation()
}

function popula() {
    upas.value.forEach(i => {

        let icon = L.icon({
            iconUrl: `https://web2.smsrio.org/publico/img/minhasaude/pin-${verificaCor(i.tempoAtendimento, i.dataHoraAtualizacao)}-30x40.png`,
            iconAnchor: [13, 40],
            popupAnchor: [0, -40],
        });

        L.marker([i.latitude, i.longitude], { icon: icon }).addTo(initialMap.value)
            .bindPopup(i.unidade)
    });
}

const verificaCor = (horario, dataAtualizacao) => {
    let h = horario.split(':')
    let hora = parseInt(h[0])
    let min = parseInt(h[1])

    if (verifica24h(dataAtualizacao)) return 'cinza'

    if (hora > 0) return 'vermelho'
    else if (min >= 30) return 'laranja'
    else return 'verde'
}

const verifica24h = (item) => {
    let data = new Date(item.slice(0, 10) + 'T00:00');
    data.setHours(item.slice(11, 13), item.slice(14, 16))

    let agora = new Date().getTime()
    let diferenca = agora - data.getTime()

    let horas = (diferenca / (1000 * 60 * 60)).toFixed(0);

    if (horas > 24) {
        return true
    } else {
        return false
    }
}

const listaUpas = async () => {
    baseStore.loading = true
    let config = {
        headers: {
            Authorization: "Bearer " + baseStore.token_jwt
        },
    };
    try {
        const resp = await axios.get('api/portalpaciente/listarUPATempoMedio', config)
        if (resp.data.status) {
            upas.value = resp.data.dados
        }

        setTimeout(() => {
            montaMapa()
        }, 200);

        setTimeout(() => {
            popula()
        }, 600);

        baseStore.loading = false
    } catch (e) {
        console.log(e.message)
        baseStore.loading = false
    }
}

function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;

                let icon = L.icon({
                    iconUrl: `https://web2.smsrio.org/publico/img/minhasaude/localizacao.png`,
                    iconSize: [10, 10],
                    iconAnchor: [6, 10],
                    // popupAnchor: [0, -40],
                });

                L.marker([lat, lng], { icon: icon }).addTo(initialMap.value)


            },
            // Error callback function
            (error) => {
                // Handle errors, e.g. user denied location sharing permissions
                console.error("Error getting user location:", error);
            }
        )
    } else {
        x.innerHTML = "Geolocation is not supported by this browser.";
    }
}
</script>

<style>
.container-upa {
    width: 1220px;
    max-width: 98%;
    min-height: 100px;
    margin: 0 auto;
    padding: 26px 20px 20px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.map-upas-container {
    display: flex;
    flex-direction: row;
    height: 400px;
    width: 100%;
}

#map {
    height: 400px;
    width: 65%;
    margin-right: 20px
}

.container-side-map {
    display: flex;
    flex-direction: column;
    flex: 1;
}

.lista-upas {
    background-color: #ebebeb69;
    box-shadow: 2px 2px 6px #b1adad;
    flex: 1;
    padding: 14px;
    overflow-y: auto;
}

.legenda-lista-upas {
    height: 120px;
    padding: 0 14px;
    color: grey;
    font-size: 12px
}

.legenda-lista-upas h5 {
    font-size: 14px;

    font-weight: 500;
    margin-bottom: 6px;
}

.fs-20 {
    font-size: 20px;
}

.leaflet-attribution-flag {
    display: none !important;
}

.upa-verde {
    color: green;
}

.upa-laranja {
    color: orange;
}

.upa-vermelho {
    color: red;
}

.upa-cinza {
    color: grey;
}

.titulo-upa {
    font-weight: 500;
    color: #656363;
}

.leaflet-popup-content-wrapper {
    background: #044272 !important;
    color: #FFF !important;
    font-family: 'Roboto' !important;
}

.leaflet-popup-tip {
    background: #044272 !important;
}

.leaflet-popup-close-button {
    color: #FFF !important;
}

@media (max-width: 700px) {
    .map-upas-container {
        display: flex;
        flex-direction: column;
        height: 100vh;
        width: 100%;
    }

    #map {
        height: 400px;
        width: 100%;
        margin: 0 0 20px 0;
    }
}
</style>