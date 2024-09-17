<template>
  <div
    class="my-4 p-2"
    :class="{ 'table-responsive': true, 'table-hover': true }"
  >
    <table class="table table-vaga-zero">
      <thead>
        <tr>
          <th scope="col" class="text-center">Empresa</th>
          <th scope="col" class="text-center">Base</th>
          <th scope="col" class="text-center">Turno</th>
          <th scope="col" class="text-center">Motorista</th>
          <th style="width: 15%" scope="col" class="text-center">Equipe</th>
          <th style="width: 15%" scope="col" class="text-center">Frota</th>
          <th scope="col" class="text-center">Telefone Frota</th>
          <th scope="col" class="text-center">Tipo de Ambulância</th>
          <th scope="col" class="text-center">Status da Ambulância</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(item, index) in dados.Lista.content" :key="index">
          <td class="text-center">{{ item.empresa }}</td>
          <td class="text-center" v-if="item.equipe && item.equipe.base">
            {{ item.equipe.base.sigla }}
          </td>
          <td class="text-center" v-else>-</td>
          <td class="text-center" v-if="item.equipe && item.equipe.turno == 1">
            12h
          </td>
          <td
            class="text-center"
            v-else-if="item.equipe && item.equipe.turno == 2"
          >
            24h
          </td>
          <td class="text-center" v-else>-</td>
          <td
            class="text-center"
            v-if="item.equipe && item.equipe.profissional"
          >
            {{
              (item.equipe &&
                item.equipe.profissional &&
                item.equipe.profissional.find((e) => e.idOpcaoCargo == 1)
                  ?.nome) ||
              "-"
            }}
          </td>
          <td class="text-center" v-else>-</td>
          <td>
            <div v-if="item.equipe">
              <div
                class="text-center"
                v-for="profissional in filteredProfissionais(
                  item.equipe.profissional
                )"
                :key="profissional.id"
              >
                <!-- {{ item.equipe.profissional.filter(e => e.idOpcaoCargo != 1)[0].nome }} -->
                {{ profissional.nome }} - {{ profissional.cargo }}
              </div>
            </div>
          </td>
          <td class="text-center">{{ item.frota }}</td>
          <td class="text-center" v-if="item.equipe && item.equipe.telefone">
            {{ formatPhoneNumber(item.equipe.telefone) }}
          </td>
          <td class="text-center" v-else>-</td>
          <td class="text-center">{{ item.tipo }}</td>
          <td class="text-center">
            {{ item.ativo == 0 ? "INDISPONIVEL" : "DISPONIVEL" }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { onMounted, computed } from "vue";

import { useCadastroAmbulanciaStore } from "@/stores/cadastroAmbulancia";

const cadastroAmbulanciaStore = useCadastroAmbulanciaStore();

const dados = computed(() => cadastroAmbulanciaStore.selects);

const filteredProfissionais = computed(
  () => (profissionais) => profissionais.filter((e) => e.idOpcaoCargo != 1)
);

const formatPhoneNumber = (phoneNumber) => {
  return phoneNumber
    .replace(/\D/g, "")
    .replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
};

onMounted(() => {
  cadastroAmbulanciaStore.getLista("Lista");
});
</script>

<style>
.table-vaga-zero {
  border-collapse: separate;
  border-spacing: 4px;
}

.table-vaga-zero th,
td {
  padding: 0.75rem;
  vertical-align: middle;
  border-top: 0 !important;
  border-collapse: separate;
  border-spacing: 4px;
  /* cursor: pointer; */
}

.bg-transparent {
  background-color: transparent !important;
}

.table-vaga-zero thead th {
  border: 0 !important;
  background-color: #013a80;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  color: #fff;
  font-weight: 500;
  padding: 6px !important;
  /* cursor: default; */
}

.table-vaga-zero tbody td {
  border: 0 !important;
  --bs-table-bg: #f2f1f3;
  color: #000;
  font-weight: 400;
  padding: 6px !important;
}
</style>