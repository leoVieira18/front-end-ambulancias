<template>
  <div class="row my-4 p-2">
    <div :class="{ 'table-responsive': true, 'table-hover': true }">
      <table class="table table-vaga-zero">
        <thead>
          <tr>
            <th scope="col" class="text-center">Empresa</th>
            <th scope="col" class="text-center">Tipo de Ambulância</th>
            <th scope="col" class="text-center">Frota</th>
            <th scope="col" class="text-center">Telefone Frota</th>
            <th scope="col" class="text-center">Ambulância disponível</th>
            <th scope="col" class="text-center">Base</th>
            <th scope="col" class="text-center">Turno</th>
            <th scope="col" class="text-center" style="width: 15%">
              Vincular Motorista
            </th>
            <th scope="col" class="text-center">Equipe</th>
            <th scope="col" class="text-center">Ações</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="(item, index) in dados.Lista.content" :key="index">
            <td class="text-center" style="width: 5%">
              {{ item.empresa }}
            </td>
            <td class="text-center" style="width: 8%">
              {{ item.tipo }}

              <!-- Fazer para permissão master -->
              <i
                v-if="baseStore.usuario.pamb == '9'"
                class="bi bi-pencil-square"
                @click="openModal(item.id)"
                title="Editar"
                style="margin-left: 10px"
              ></i>
            </td>
            <td class="text-center">{{ item.frota }}</td>

            <td
              class="text-center"
              v-if="
                item.equipe && item.equipe.profissional && isNotEditing(index)
              "
              style="width: 9%"
            >
              {{ item.equipe.telefone }}
            </td>
            <td
              class="text-center"
              style="width: 9%"
              v-else-if="!isNotEditing(index) && item.ativo"
            >
              <input
                type="text"
                v-model="telefoneFrota"
                :disabled="isNotEditing(index)"
                class="form-control"
                :class="
                  vForm.telefoneFrota.$error
                    ? 'form-control is-invalid'
                    : 'form-control'
                "
                v-maska
                data-maska="(##) #####-####"
              />
            </td>
            <td class="text-center" style="width: 9%" v-else>-</td>
            <td class="text-center" style="width: 5%">
              <div class="form-check form-switch">
                <input
                  class="form-check-input"
                  style="cursor: pointer"
                  type="checkbox"
                  :value="item.ativo"
                  @change="item.ativo = !item.ativo"
                  :id="'check_' + index"
                  :checked="item.ativo"
                  :disabled="isNotEditing(index)"
                />
                <label
                  class="form-check-label"
                  style="cursor: pointer"
                  :disabled="isNotEditing(index)"
                  :for="'check_' + index"
                  >{{ item.ativo ? "Sim" : "Não" }}</label
                >
              </div>
            </td>
            <td
              class="text-center"
              v-if="item.equipe && item.equipe.base && isNotEditing(index)"
            >
              {{ item.equipe.base.sigla }}
            </td>
            <td
              class="text-center"
              v-else-if="!isNotEditing(index) && item.ativo"
            >
              <select
                class="form-select"
                :class="
                  vForm.idBaseSelecionado.$error
                    ? 'form-select is-invalid'
                    : 'form-select'
                "
                name="base"
                id="base"
                :disabled="isNotEditing(index)"
                v-model="idBaseSelecionado"
              >
                <option value="0" disabled>Selecione a Base</option>
                <option
                  v-for="option in selects.base.content"
                  :key="option.id"
                  :value="option.id"
                >
                  {{ option.sigla }}
                </option>
              </select>
            </td>
            <td class="text-center" v-else>
              <select
                class="form-select"
                name="base"
                id="base"
                disabled
              ></select>
            </td>
            <td
              v-if="
                item.equipe && item.equipe.profissional && isNotEditing(index)
              "
              class="text-center"
              style="width: 5%"
            >
              <select
                class="form-select"
                name="turno"
                id="turno"
                v-model="item.equipe.turno"
                :disabled="isNotEditing(index)"
              >
                <option value="0" disabled hidden>Select Turno</option>
                <option value="1">12h</option>
                <option value="2">24h</option>
              </select>
            </td>
            <td
              v-else-if="!isNotEditing(index) && item.ativo"
              class="text-center"
              style="width: 5%"
            >
              <select
                v-model="idTurnoSelecionado"
                class="form-select"
                :class="
                  vForm.idTurnoSelecionado.$error
                    ? 'form-select is-invalid'
                    : 'form-select'
                "
                name="turno"
                id="turno"
              >
                <option value="0" disabled>Selecione o Turno</option>
                <option value="1">12h</option>
                <option value="2">24h</option>
              </select>
            </td>
            <td v-else class="text-center" style="width: 5%">
              <select
                class="form-select"
                name="turno"
                id="turno"
                disabled
              ></select>
            </td>
            <td
              class="text-center"
              v-if="
                item.equipe && item.equipe.profissional && isNotEditing(index)
              "
            >
              {{
                (item.equipe &&
                  item.equipe.profissional &&
                  item.equipe.profissional.find((e) => e.idOpcaoCargo == 1)
                    ?.nome) ||
                "-"
              }}
            </td>
            <td
              v-else-if="!isNotEditing(index) && item.ativo"
              class="text-center"
            >
              <multiselect
                v-model="motoristaSelecionado"
                :options="dadosProfissional.Lista.content.motorista"
                placeholder="Selecione o motorista"
                label="nome"
                track-by="nome"
                :showLabels="false"
              >
              </multiselect>
              <div
                v-if="vForm.motoristaSelecionado.$error"
                class="text-danger mt-2"
              >
                Selecione um motorista.
              </div>
            </td>
            <td v-else class="text-center">
              <select class="form-select" disabled></select>
            </td>
            <td
              v-if="
                item.equipe && item.equipe.profissional && isNotEditing(index)
              "
            >
              <div
                class="text-center"
                v-for="profissional in filteredProfissionais(
                  item.equipe.profissional
                )"
                :key="profissional.id"
              >
                <strong>{{ profissional.cargo }}</strong> -
                {{ profissional.nome }}
              </div>
            </td>

            <td
              v-else-if="!isNotEditing(index) && item.ativo"
              class="text-center"
            >
              <template v-if="item.idTipoAmbulancia == 1">
                <multiselect
                  v-model="tecnicoSelecionado"
                  :options="dadosProfissional.Lista.content.tecnico"
                  placeholder="Selecione o técnico(a)"
                  label="nome"
                  track-by="nome"
                  :showLabels="false"
                >
                </multiselect>
                <div
                  v-if="vForm.tecnicoSelecionado.$error"
                  class="text-danger mt-2"
                >
                  Selecione um técnico.
                </div>
              </template>
              <template
                v-else-if="
                  item.idTipoAmbulancia == 2 || item.idTipoAmbulancia == 3
                "
              >
                <multiselect
                  v-model="enfermeiroSelecionado"
                  :options="dadosProfissional.Lista.content.enfermeiro"
                  placeholder="Selecione o enfermeiro(a)"
                  label="nome"
                  track-by="nome"
                  :showLabels="false"
                >
                </multiselect>
                <div
                  v-if="vForm.enfermeiroSelecionado.$error"
                  class="text-danger mt-2"
                >
                  Selecione um enfermeiro.
                </div>
                <multiselect
                  v-model="medicoSelecionado"
                  :options="dadosProfissional.Lista.content.medico"
                  placeholder="Selecione o médico(a)"
                  label="nome"
                  track-by="nome"
                  :showLabels="false"
                >
                </multiselect>
                <div
                  v-if="vForm.medicoSelecionado.$error"
                  class="text-danger mt-2"
                >
                  Selecione um medico.
                </div>
              </template>
              <template v-else-if="item.idTipoAmbulancia == 4">
                <select class="form-select" v-model="enfermeiroSelecionado">
                  <option value="0" disabled>Enfermeiro (a)</option>
                  <option
                    v-for="(option, i) in dadosProfissional.Lista.content
                      .enfermeiro"
                    :value="option.id"
                    :key="i"
                  >
                    {{ option.nome }}
                  </option>
                </select>
              </template>
            </td>

            <td v-else class="text-center">
              <select class="form-select" disabled></select>
            </td>

            <td v-if="!isEditing" class="text-center">
              <i
                class="bi bi-pencil-square"
                title="Editar"
                @click="toggleEditing(index)"
              ></i>
            </td>
            <td
              v-else-if="!isNotEditing(index)"
              class="text-center"
              style="width: 5%"
            >
              <div class="icon-container">
                <i
                  class="bi bi-check2-square"
                  title="Salvar"
                  @click="editarEquipe(item.id)"
                ></i>
                <i
                  class="bi bi-x"
                  title="Cancelar Edição"
                  @click="cancelEditing(index)"
                ></i>
              </div>
            </td>
            <td v-else class="text-center" style="width: 5%"></td>
          </tr>
        </tbody>
      </table>
    </div>

    <vue-modality
      class="tpAmb"
      ref="tipoAmbulancia"
      title="Novo tipo de Ambulância"
      centered
      width="28%"
      ok-title="Salvar"
      hide-cancel
      @ok="changeAmbulanceType()"
    >
      <div class="text-center">
        <div
          v-for="option in selects.TipoAmbulancia"
          :key="option.id"
          class="form-check form-check-inline"
        >
          <input
            class="form-check-input"
            type="radio"
            name="tpAmbulaNew"
            :value="option.id"
            v-model="tipoAmbulanciaSelecionada"
          />
          <label class="form-check-label">{{ option.tipo }}</label>
        </div>
      </div>
    </vue-modality>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import axios from "@/axios/axios-api";
import Multiselect from "vue-multiselect";
import "vue-multiselect/dist/vue-multiselect.min.css";
import { vMaska } from "maska";
import { useVuelidate } from "@vuelidate/core";
import { required, minLength, requiredIf } from "@vuelidate/validators";

import { useBaseStore } from "@/stores/base";
import { useCadastroAmbulanciaStore } from "@/stores/cadastroAmbulancia";
import { useCadastroProfissionalStore } from "@/stores/cadastroProfissional";

const cadastroAmbulanciaStore = useCadastroAmbulanciaStore();
const cadastroProfissionalStore = useCadastroProfissionalStore();
const baseStore = useBaseStore();

const dadosProfissional = computed(() => cadastroProfissionalStore.selects);
const dados = computed(() => cadastroAmbulanciaStore.selects);
const selects = computed(() => baseStore.selects);

onMounted(() => {
  // cadastroAmbulanciaStore.getLista("Lista");
  cadastroProfissionalStore.getLista("Lista");
});

const editableIndices = ref([]);
const tipoAmbulancia = ref(null);
const isEditing = ref(false);
const tipoAmbulanciaSelecionada = ref(null);
const itemSelecionado = ref(null);
const idBaseSelecionado = ref(null);
const idTurnoSelecionado = ref(null);
const telefoneFrota = ref(null);
const motoristaSelecionado = ref(null);
const tecnicoSelecionado = ref(null);
const enfermeiroSelecionado = ref(null);
const medicoSelecionado = ref(null);

const isNotEditing = (index) => !editableIndices.value.includes(index);

const toggleEditing = (index) => {
  const idx = editableIndices.value.indexOf(index);
  isEditing.value = true;
  if (idx !== -1) {
    editableIndices.value.splice(idx, 1);
  } else {
    editableIndices.value.push(index);
  }
};

const cancelEditing = (index) => {
  isEditing.value = false;
  idBaseSelecionado.value = null;
  idTurnoSelecionado.value = null;
  telefoneFrota.value = null;
  motoristaSelecionado.value = null;
  tecnicoSelecionado.value = null;
  enfermeiroSelecionado.value = null;
  medicoSelecionado.value = null;
  editableIndices.value.splice(editableIndices.value.indexOf(index), 1);
  cadastroAmbulanciaStore.getLista("Lista");
};

const filteredProfissionais = computed(
  () => (profissionais) => profissionais.filter((e) => e.idOpcaoCargo != 1)
);

// const openModal = (id) => {
//   if (dados.value && dados.value.Lista) {
//     itemSelecionado.value = null;
//     const item = dados.value.Lista.content.find((item) => item.id === id);
//     if (item) {
//       itemSelecionado.value = item;
//       tipoAmbulancia.value.open();
//     } else {
//       console.error(`Item with id ${id} not found`);
//     }
//   } else {
//     console.error("dados or dados.Lista is undefined");
//   }
// };

const openModal = (id) => {
  if (dados.value && dados.value.Lista) {
    itemSelecionado.value = null;
    const item = dados.value.Lista.content.find((item) => item.id === id);

    if (item) {
      itemSelecionado.value = item;
      tipoAmbulanciaSelecionada.value = itemSelecionado.value.idTipoAmbulancia;

      tipoAmbulancia.value.open();
    } else {
      console.error(`Item with id ${id} not found`);
    }
  } else {
    console.error("dados or dados.Lista is undefined");
  }
};

const form = {
  telefoneFrota,
  idBaseSelecionado,
  idTurnoSelecionado,
  motoristaSelecionado,
  tecnicoSelecionado,
  enfermeiroSelecionado,
  medicoSelecionado,
};

const rules = {
  telefoneFrota: { required, minLength: minLength(15) },
  idBaseSelecionado: { required },
  idTurnoSelecionado: { required },
  motoristaSelecionado: { required },
  tecnicoSelecionado: { required },
  enfermeiroSelecionado: { requiredIf: requiredIf(enfermeiroSelecionado) },
  medicoSelecionado: { requiredIf: requiredIf(medicoSelecionado) },
};

const vForm = useVuelidate(rules, form);

const changeAmbulanceType = async () => {
  baseStore.loading = true;
  baseStore.error = null;
  const config = {
    headers: {
      Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
    },
  };

  const dados = {
    id: itemSelecionado.value.id,
    idTipoAmbulancia: tipoAmbulanciaSelecionada.value,
  };

  try {
    const resp = await axios.post(
      "cadambulancia/editAmbulancia",
      dados,
      config
    );
    baseStore.loading = false;
    if (resp.data.success) {
      closeModalAlterarAmbulancia();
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

const editarEquipe = async (id) => {
  vForm.value.$touch();
  itemSelecionado.value = dados.value.Lista.content.find(
    (item) => item.id === id
  );

  if (itemSelecionado.value.ativo) {
    if (vForm.value.$invalid) {
      return;
    }
  }

  // Caso Léo mude o back
  // if (itemSelecionado.value.ativo === 0) {
  //   cancelEditing();
  //   baseStore.error = {
  //     status: false,
  //     msg: "Equipe já se encontra desabilitada!",
  //   };
  //   return;
  // }

  baseStore.loading = true;
  baseStore.error = null;

  const config = {
    headers: {
      Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
    },
  };

  if (!dados.value || !dados.value.Lista) {
    console.error("dados or dados.Lista is undefined");
    baseStore.loading = false;
    return;
  }

  itemSelecionado.value = dados.value.Lista.content.find(
    (item) => item.id === id
  );
  if (!itemSelecionado.value) {
    console.error(`Item with id ${id} not found`);
    baseStore.loading = false;
    return;
  }

  let data;

  if (itemSelecionado.value.ativo) {
    const profissionais = [];

    if (motoristaSelecionado.value?.id) {
      profissionais.push({ idProfissional: motoristaSelecionado.value.id });
    }

    if (tecnicoSelecionado.value?.id) {
      profissionais.push({ idProfissional: tecnicoSelecionado.value.id });
    }

    if (enfermeiroSelecionado.value?.id) {
      profissionais.push({ idProfissional: enfermeiroSelecionado.value.id });
    }

    if (medicoSelecionado.value?.id) {
      profissionais.push({ idProfissional: medicoSelecionado.value.id });
    }

    data = {
      flAtiva: 1,
      idAmbulancia: itemSelecionado.value.id,
      idBase: idBaseSelecionado.value,
      turno: idTurnoSelecionado.value,
      telefone: telefoneFrota.value,
      profissionais: profissionais,
    };
  } else {
    data = {
      id: itemSelecionado.value.id,
      flAtiva: 0,
    };
  }

  try {
    let resp;

    if (itemSelecionado.value.ativo) {
      resp = await axios.post("equipe/setEquipe", data, config);
    } else if (itemSelecionado.value.ativo === 0) {
      cancelEditing();
      baseStore.error = {
        status: false,
        msg: "Equipe já se encontra desabilitada!",
      };
      return;
    } else {
      resp = await axios.post("equipe/updateEquipe", data, config);
    }

    baseStore.loading = false;

    if (resp.data.success) {
      cancelEditing();
      baseStore.error = {
        status: true,
        msg: "Equipe Editada com sucesso!",
      };
    } else {
      baseStore.error = {
        status: false,
        msg: resp.data.content,
      };
    }
  } catch (e) {
    baseStore.loading = false;
    baseStore.error = {
      status: false,
      msg: `Ocorreu um erro ao realizar a edição (${e.message})`,
    };
  }
  vForm.value.$reset();
};

const closeModalAlterarAmbulancia = () => {
  cadastroAmbulanciaStore.getLista("Lista");
  tipoAmbulancia.value.hide();
};
</script>

<style>
.icon-container {
  display: flex;
  gap: 19px;
}

.bi {
  cursor: pointer;
}

.bi-pencil-square {
  font-size: 23px;
}

.bi-check2-square {
  font-size: 23px;
}

.bi-x {
  color: red;
  font-size: 27px;
  transform: scale(1.5);
}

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

.table-vaga-zero thead th {
  border: 0 !important;
  background-color: #013a80;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  color: #fff;
  font-weight: 500;
  padding: 6px !important;
}

.table-vaga-zero tbody td {
  border: 0 !important;
  --bs-table-bg: #f2f1f3;
  color: #000;
  font-weight: 400;
  padding: 6px !important;
}
</style>