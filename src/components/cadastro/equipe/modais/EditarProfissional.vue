<template>
    <div>
        <div>
            <Titulo nome="Editar Profissional" />
        </div>

        <div class="form-row">
            <label for="nome" class="form-label">Nome</label>
            <input type="text" class="form-control mb-3" v-model="item.nome" name="nome" id="nome">
        </div>
        <div>
            <label for="cpf" class="form-label">CPF</label>
            <input type="text" class="form-control mb-3" v-model="item.cpfProfissional" name="cpf" id="cpf">
        </div>
        <div>
            <label for="telefone" class="form-label">Telefone</label>
            <input type="text" class="form-control mb-3" v-model="item.telefone" name="telefone" id="telefone">
        </div>
        <div>
            <label for="tipo" class="form-label">Cargo</label>
            <select name="tipo" class="form-select mb-3" id="tipo" v-model="item.idOpcaoCargo">
                <option value="1">Médico(a)</option>
                <option value="2">Enfermeiro(a)</option>
                <option value="3">Técnico(a) de Enfermagem</option>
                <option value="4">Motorista</option>
            </select>
        </div>
        <div>
            <label for="conselho" class="form-label">
                <span v-if="item.idOpcaoCargo == 1">CRM</span>
                <span v-else-if="item.idOpcaoCargo == 4">CNH</span>
                <span v-else>COREN</span>
            </label>
            <input type="text" class="form-control mb-3" v-model="item.conselho" name="conselho" id="conselho">
        </div>
        <div>
            <button class="btn btn-primary float-end" @click="enviar()">
                Editar
                <i class="bi bi-send"></i>
            </button>
        </div>
    </div>
</template>

<script setup>
import Titulo from "../../../layout/Titulo.vue";
const props = defineProps(["item"]);
import { useBaseStore } from "@/stores/base";
import axios from "@/axios/axios-api";

const baseStore = useBaseStore();
const emit = defineEmits(["close"]);

const enviar = async () => {
    baseStore.loading = true;
    baseStore.error = null;
    const config = {
        headers: {
            Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
        },
    };
    const dados = {
        id: props.item.id,
        nome: props.item.nome,
        cpfProfissional: props.item.cpfProfissional,
        telefone: props.item.telefone,
        idOpcaoCargo: props.item.idOpcaoCargo,
        ativo: props.item.ativo,
        conselho: props.item.conselho
    };
    try {
        const resp = await axios.post("equipe/editProfissional", dados, config);
        baseStore.loading = false;
        if (resp.data.success) {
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
    // Melhorar o fechamento da modal
    emit("close");
};

</script>

<style></style>