<template>

  <div class="col-md-3 ms-auto">
    <div class="input-group mt-2 mb-3">
      <input type="text" v-model="searchQuery" class="form-control" placeholder="Filtro" />
      <span class="input-group-text" id="basic-addon2"><i class="bi bi-search"></i></span>
    </div>
  </div>

  <template v-if="!baseStore.loading">

    <div class="my-4 p-2" :class="{ 'table-responsive': true, 'table-hover': true }">
      <table class="table table-lista-profissional">
        <thead>
          <tr>
            <th style="width: 45%" scope="col" class="text-center">Nome</th>
            <th scope="col" class="text-center">CPF</th>
            <th scope="col" class="text-center">COREN</th>
            <th style="width: 15%" scope="col" class="text-center">
              Telefone Celular
            </th>
            <th style="width: 15%" scope="col" class="text-center">Cargo</th>
            <th style="width: 8%" scope="col" class="text-center">Ações</th>
          </tr>
        </thead>

        <tbody v-if="
          dados &&
          dados.ListaProfissionais &&
          dados.ListaProfissionais.content &&
          dados.ListaProfissionais.content.tecnico &&
          filteredTecnicos != 0
        ">
          <tr v-for="(item, index) in filteredTecnicos " :key="index">
            <td class="text-center">{{ item.nome }}</td>
            <td class="text-center">{{ item.cpfProfissional }}</td>
            <td class="text-center">
              {{ item.conselho }}
            </td>
            <td class="text-center">{{ item.telefone }}</td>
            <td class="text-center">{{ item.cargo }}</td>
            <td class="text-center">
              <div class="icon-container">
                <i class="bi bi-pencil-square" @click="openModalEditar(item.id)"></i>

                <i class="bi bi-x" @click="openModalDesativar(item.id)"> </i>
              </div>
            </td>
          </tr>
        </tbody>
        <tbody v-else>
          <tr>
            <td colspan="6" class="text-center">Nenhum profissional localizado</td>
          </tr>
        </tbody>
      </table>

      <table class="table table-lista-profissional">
        <thead>
          <tr>
            <th style="width: 45%" scope="col" class="text-center">Nome</th>
            <th scope="col" class="text-center">CPF</th>
            <th scope="col" class="text-center">CRM</th>
            <th style="width: 15%" scope="col" class="text-center">
              Telefone Celular
            </th>
            <th style="width: 15%" scope="col" class="text-center">Cargo</th>
            <th style="width: 8%" scope="col" class="text-center">Ações</th>
          </tr>
        </thead>

        <tbody v-if="
          dados &&
          dados.ListaProfissionais &&
          dados.ListaProfissionais.content &&
          dados.ListaProfissionais.content.medico &&
          filteredMedicos != 0
        ">
          <tr v-for="(item, index) in filteredMedicos" :key="index">
            <td class="text-center">{{ item.nome }}</td>
            <td class="text-center">{{ item.cpfProfissional }}</td>
            <td class="text-center">
              {{ item.conselho }}
            </td>
            <td class="text-center">{{ item.telefone }}</td>
            <td class="text-center">{{ item.cargo }}</td>
            <td class="text-center">
              <div class="icon-container">
                <i class="bi bi-pencil-square" @click="openModalEditar(item.id)"></i>

                <i class="bi bi-x" @click="openModalDesativar(item.id)"> </i>
              </div>
            </td>
          </tr>
        </tbody>
        <tbody v-else>
          <tr>
            <td colspan="6" class="text-center">Nenhum profissional localizado</td>
          </tr>
        </tbody>
      </table>

      <table class="table table-lista-profissional">
        <thead>
          <tr>
            <th style="width: 45%" scope="col" class="text-center">Nome</th>
            <th scope="col" class="text-center">CPF</th>
            <th scope="col" class="text-center">COREN</th>
            <th style="width: 15%" scope="col" class="text-center">
              Telefone Celular
            </th>
            <th style="width: 15%" scope="col" class="text-center">Cargo</th>
            <th style="width: 8%" scope="col" class="text-center">Ações</th>
          </tr>
        </thead>

        <tbody v-if="
          dados &&
          dados.ListaProfissionais &&
          dados.ListaProfissionais.content &&
          dados.ListaProfissionais.content.enfermeiro &&
          filteredEnfermeiros != 0
        ">
          <tr v-for="(item, index) in filteredEnfermeiros" :key="index">
            <td class="text-center">{{ item.nome }}</td>
            <td class="text-center">{{ item.cpfProfissional }}</td>
            <td class="text-center">
              {{ item.conselho }}
            </td>
            <td class="text-center">{{ item.telefone }}</td>
            <td class="text-center">{{ item.cargo }}</td>
            <td class="text-center">
              <div class="icon-container">
                <i class="bi bi-pencil-square" @click="openModalEditar(item.id)"></i>

                <i class="bi bi-x" @click="openModalDesativar(item.id)"> </i>
              </div>
            </td>
          </tr>
        </tbody>
        <tbody v-else>
          <tr>
            <td colspan="6" class="text-center">Nenhum profissional localizado</td>
          </tr>
        </tbody>
      </table>

      <table class="table table-lista-profissional">
        <thead>
          <tr>
            <th style="width: 45%" scope="col" class="text-center">Nome</th>
            <th scope="col" class="text-center">CPF</th>
            <th scope="col" class="text-center">CNH</th>
            <th style="width: 15%" scope="col" class="text-center">
              Telefone Celular
            </th>
            <th style="width: 15%" scope="col" class="text-center">Cargo</th>
            <th style="width: 8%" scope="col" class="text-center">Ações</th>
          </tr>
        </thead>

        <tbody v-if="
          dados &&
          dados.ListaProfissionais &&
          dados.ListaProfissionais.content &&
          dados.ListaProfissionais.content.motorista &&
          filteredMotoristas != 0
        ">
          <tr v-for="(item, index) in filteredMotoristas" :key="index">
            <td class="text-center">{{ item.nome }}</td>
            <td class="text-center">{{ item.cpfProfissional }}</td>
            <td class="text-center">
              {{ item.conselho }}
            </td>
            <td class="text-center">{{ item.telefone }}</td>
            <td class="text-center">{{ item.cargo }}</td>
            <td class="text-center">
              <div class="icon-container">
                <i class="bi bi-pencil-square" @click="openModalEditar(item.id)"></i>

                <i class="bi bi-x" @click="openModalDesativar(item.id)"> </i>
              </div>
            </td>
          </tr>
        </tbody>
        <tbody v-else>
          <tr>
            <td colspan="6" class="text-center">Nenhum profissional localizado</td>
          </tr>
        </tbody>
      </table>
    </div>
  </template>
  <vue-modality class="editar" ref="editar" title="" centered width="25%" hide-footer no-close-on-backdrop>
    <EditarProfissisonal :item="itemSelecionado" @close="closeModalEditar" />
  </vue-modality>

  <vue-modality class="" ref="desativar" title="" centered @ok="enviar()" @cancel="desativar.hide()"
    no-close-on-backdrop ok-title="Sim" cancel-title="Não">
    <div class="text-center mb-3">
      <span>Tem certeza que deseja desativar este profissional?</span>
    </div>
    <div class="text-center">
      <i class="bi bi-exclamation-triangle"></i>
    </div>
  </vue-modality>

</template>

<script setup>
import { ref, onMounted, computed, watch } from "vue";
import { useCadastroProfissionalStore } from "@/stores/cadastroProfissional";
import EditarProfissisonal from "./modais/EditarProfissional.vue";
import { useBaseStore } from "@/stores/base";
import axios from "@/axios/axios-api";

onMounted(() => {
  cadastroProfissionalStore.getLista("ListaProfissionais");
});

const baseStore = useBaseStore();

const cadastroProfissionalStore = useCadastroProfissionalStore();

const dados = computed(() => cadastroProfissionalStore.selects);
const editar = ref(null);
const desativar = ref(null);

const itemSelecionado = ref(null);
const searchQuery = ref('');
const debouncedQuery = ref('')

watch(searchQuery, (newQuery) => {
  const timeout = setTimeout(() => {
    debouncedQuery.value = newQuery
  }, 300)

  return () => clearTimeout(timeout)
})

const filterBySearchQuery = (list) => {
  const query = debouncedQuery.value.toLowerCase()

  return list.filter(item =>
    item.nome.toLowerCase().includes(query) ||
    item.cpfProfissional.toLowerCase().includes(query) ||
    item.conselho.toLowerCase().includes(query) ||
    item.telefone.toLowerCase().includes(query) ||
    item.cargo.toLowerCase().includes(query)
  )
}

const filteredMotoristas = computed(() => {
  if (
    dados.value &&
    dados.value.ListaProfissionais &&
    dados.value.ListaProfissionais.content &&
    dados.value.ListaProfissionais.content.motorista
  ) {
    return filterBySearchQuery(dados.value.ListaProfissionais.content.motorista)
  }
  return []
})

const filteredTecnicos = computed(() => {
  if (
    dados.value &&
    dados.value.ListaProfissionais &&
    dados.value.ListaProfissionais.content &&
    dados.value.ListaProfissionais.content.tecnico
  ) {
    return filterBySearchQuery(dados.value.ListaProfissionais.content.tecnico)
  }
  return []
})

const filteredEnfermeiros = computed(() => {
  if (
    dados.value &&
    dados.value.ListaProfissionais &&
    dados.value.ListaProfissionais.content &&
    dados.value.ListaProfissionais.content.enfermeiro
  ) {
    return filterBySearchQuery(dados.value.ListaProfissionais.content.enfermeiro)
  }
  return []
})

const filteredMedicos = computed(() => {
  if (
    dados.value &&
    dados.value.ListaProfissionais &&
    dados.value.ListaProfissionais.content &&
    dados.value.ListaProfissionais.content.medico
  ) {
    return filterBySearchQuery(dados.value.ListaProfissionais.content.medico)
  }
  return []
})



const openModalEditar = (id) => {
  if (dados.value && dados.value.ListaProfissionais && dados.value.ListaProfissionais.content) {
    itemSelecionado.value = null;
    let item = null;

    for (const arrayKey in dados.value.ListaProfissionais.content) {
      const array = dados.value.ListaProfissionais.content[arrayKey];


      item = array.find((item) => item.id === id);
      console.log(item);
      if (item) break;
    }
    if (item) {
      itemSelecionado.value = { ...item };
      editar.value.open();
    } else {
      console.error(`Item with id ${id} not found`);
    }
  } else {
    console.error("dados, dados.ListaProfissionais, or dados.ListaProfissionais.content is undefined");
  }
};

const openModalDesativar = (id) => {
  if (dados.value && dados.value.ListaProfissionais && dados.value.ListaProfissionais.content) {
    itemSelecionado.value = null;
    let item = null;

    for (const arrayKey in dados.value.ListaProfissionais.content) {
      const array = dados.value.ListaProfissionais.content[arrayKey];

      item = array.find((item) => item.id === id);
      if (item) break;
    }
    if (item) {
      itemSelecionado.value = { ...item };
      desativar.value.open();
    } else {
      console.error(`Item with id ${id} not found`);
    }
  } else {
    console.error("dados, dados.ListaProfissionais, or dados.ListaProfissionais.content is undefined");
  }
};

const enviar = async (id) => {
  baseStore.loading = true;
  baseStore.error = null;
  const config = {
    headers: {
      Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
    },
  };

  const dados = {
    id: itemSelecionado.value.id,
    ativo: (itemSelecionado.value.ativo = 0),
  };

  try {
    const resp = await axios.post("equipe/editProfissional", dados, config);
    baseStore.loading = false;
    if (resp.data.success) {
      closeModalDesativar();
      baseStore.error = {
        status: true,
        msg: `Profissional Editado com sucesso!`,
      };
    } else {
      baseStore.error = { status: false, msg: resp.data.content };
    }
  } catch (e) {
    baseStore.loading = false;
    baseStore.error = {
      status: false,
      msg: `Ocorreu um erro ao realizar a edição (${e.message})`,
    };
  }
};

const closeModalEditar = () => {
  cadastroProfissionalStore.getLista("ListaProfissionais");
  editar.value.hide();
};

const closeModalDesativar = () => {
  cadastroProfissionalStore.getLista("ListaProfissionais");
  desativar.value.hide();
};
</script>

<style>
.table-lista-profissional {
  border-collapse: separate;
  border-spacing: 4px;
}

.table-lista-profissional th,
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

.table-lista-profissional thead th {
  border: 0 !important;
  background-color: #013a80;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  color: #fff;
  font-weight: 500;
  padding: 6px !important;
  /* cursor: default; */
}

.table-lista-profissional tbody td {
  border: 0 !important;
  --bs-table-bg: #f2f1f3;
  color: #000;
  font-weight: 400;
  padding: 6px !important;
}

.icon-container {
  display: flex;
  gap: 22px;
}

.bi {
  cursor: pointer;
}

.bi-pencil-square {
  font-size: 27px;
}

.bi-exclamation-triangle {
  color: #013a80;
  font-size: 47px;
}

.bi-x {
  color: red;
  font-size: 27px;
  transform: scale(1.5);
}
</style>