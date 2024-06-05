<template>
  <div class="my-4 p-2" :class="{ 'table-responsive': true, 'table-hover': true }">
    <table class="table table-vaga-zero">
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
        dados.ListaProfissionais.content.tecnico
      ">
        <tr v-for="(item, index) in dados.ListaProfissionais.content.tecnico" :key="index">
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
    </table>

    <table class="table table-vaga-zero">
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
        dados.ListaProfissionais.content.medico
      ">
        <tr v-for="(item, index) in dados.ListaProfissionais.content.medico" :key="index">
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
    </table>

    <table class="table table-vaga-zero">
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
        dados.ListaProfissionais.content.enfermeiro
      ">
        <tr v-for="(item, index) in dados.ListaProfissionais.content.enfermeiro" :key="index">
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
    </table>

    <table class="table table-vaga-zero">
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
        dados.ListaProfissionais.content.motorista
      ">
        <tr v-for="(item, index) in dados.ListaProfissionais.content.motorista" :key="index">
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
    </table>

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
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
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