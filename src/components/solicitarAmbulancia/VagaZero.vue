<template>
  <div id="start">
    <div class="box-branco sombra borda">
      <h4 class="mb-3"><strong>Dados da Solicitante</strong></h4>
      <div class="row align-items-end">
        <div class="col-sm-3 mb-3">
          <label class="form-label">AP Solicitante: </label>
        </div>
        <div class="col-sm-2 mb-3">
          <input
            v-if="baseStore.usuarioGestao"
            type="text"
            class="form-control"
            v-maska
            data-maska="#.#"
            v-model="apUnidadeSelecionada"
            disabled
          />
          <input
            v-else
            type="text"
            class="form-control"
            v-maska
            data-maska="#.#"
            :value="baseStore.usuario.ap"
            disabled
          />
        </div>
        <div class="col-sm-1 mb-3">
          <label class="form-label">CNES</label>
        </div>
        <div class="col-sm-3 mb-3">
          <input
            v-if="baseStore.usuarioGestao"
            type="text"
            class="form-control"
            v-model="store.solicitacao.cnesSolicitante"
            disabled
          />
          <input
            v-else
            type="text"
            class="form-control"
            :value="baseStore.usuario.cnes"
            disabled
          />
        </div>
      </div>

      <div class="row align-items-end">
        <div class="col-sm-3 mb-3">
          <label class="form-label">Unidade Solicitante</label>
        </div>

        <div class="col-sm-9 mb-3">
          <vue3-basic-autocomplete
            v-if="baseStore.usuarioGestao"
            v-model="store.solicitacao.unidadeSelecionada"
            :options="selects.Unidades"
            trackby="NOME_FANTA"
            none-find="sem resultados"
            :input-class="
              vForm.solicitacao.unidadeSelecionada.$error
                ? 'form-control is-invalid'
                : 'form-control'
            "
            :minlength="3"
            clear-btn
            list-max-height="190"
          />
          <input
            v-else
            type="text"
            class="form-control"
            :value="baseStore.usuario.unidade"
            disabled
          />
        </div>
      </div>

      <div class="row align-items-end">
        <div class="col-sm-3 mb-3">
          <label class="form-label">Data da Solicitação: </label>
        </div>
        <div class="col-sm-3 mb-3">
          <input
            v-if="baseStore.usuarioGestao"
            type="date"
            class="form-control"
            :min="ontem"
            :max="hoje"
            v-model="dataSolicitacao"
            onkeydown="return false"
          />
          <input
            v-else
            type="date"
            class="form-control"
            :min="ontem"
            :max="hoje"
            v-model="dataSolicitacao"
            onkeydown="return false"
            disabled
          />
        </div>
        <div class="col-sm-3 mb-3">
          <label class="form-label">Hora da Solicitação: </label>
        </div>
        <div class="col-sm-3 mb-3">
          <input
            v-if="baseStore.usuarioGestao"
            type="time"
            class="form-control"
            v-model="horaSolicitacao"
            :class="
              vForm.horaSolicitacao.$error
                ? 'form-control is-invalid'
                : 'form-control'
            "
          />
          <input
            v-else
            type="time"
            class="form-control"
            v-model="horaSolicitacao"
            :class="
              vForm.horaSolicitacao.$error
                ? 'form-control is-invalid'
                : 'form-control'
            "
            disabled
          />
        </div>
      </div>

      <div class="row text-end"></div>
      <div class="row align-items-end">
        <div class="col-sm-3 mb-3">
          <label class="form-label">Telefone: </label>
        </div>
        <div class="col-sm-3 mb-3">
          <input
            type="text"
            class="form-control"
            v-maska
            data-maska="####-####"
            :value="telefoneUnidadeSelecionada"
            disabled
          />
        </div>
        <div class="col-sm-6 mb-3 text-end">
          <span v-if="vForm.horaSolicitacao.$error" style="color: red">
            A hora inserida não pode ser maior que 10 minutos.
          </span>
        </div>
      </div>
    </div>

    <div class="box-branco sombra borda">
      <h4 class="mb-3"><strong>Dados do Paciente</strong></h4>

      <div class="row align-items-end mb-3">
        <div class="col-sm-4">
          <label class="form-label">CPF do Paciente: </label>
          <div class="input-group">
            <input
              type="text"
              v-model="store.paciente.cpfPaciente"
              v-maska
              data-maska="###.###.###-##"
              :class="
                vForm.paciente.cpfPaciente.$error
                  ? 'form-control is-invalid'
                  : 'form-control'
              "
              :disabled="cpf == 0"
            />
            <div class="input-group-append">
              <button
                type="button"
                class="btn btn-primary"
                @click="store.consultarCadweb"
                :disabled="store.paciente.cpfPaciente.length < 14"
              >
                <i class="bi bi-search"></i> Buscar
              </button>
            </div>
          </div>
          <div v-if="store.paciente.cpfPaciente.length < 14 && cpf == 1">
            <span
              ><strong
                ><small style="color: #dc3545">Complete o CPF</small></strong
              ></span
            >
          </div>
        </div>
        <div class="col-sm-3">
          <div>
            <label class="form-label">Possui CPF?</label>
          </div>
          <div class="mr-3 form-check form-check-inline">
            <input
              class="form-check-input"
              type="radio"
              name="cpf"
              id="inlineRadio1"
              value="1"
              @click="limparDadosPaciente"
              v-model="cpf"
            />
            <label class="form-check-label" for="inlineRadio1">Sim</label>
          </div>
          <div class="form-check form-check-inline">
            <input
              class="form-check-input"
              type="radio"
              name="cpf"
              id="inlineRadio2"
              value="0"
              @click="limparDadosPaciente"
              v-model="cpf"
            />
            <label class="form-check-label" for="inlineRadio2">Não</label>
          </div>
        </div>
        <div v-if="cpf == 0" class="col-sm-5">
          <label class="form-label">Justifique o não preenchimento </label>
          <input
            type="text"
            :class="
              vForm.paciente.justificativa.$error
                ? 'form-control is-invalid'
                : 'form-control'
            "
            v-model="store.paciente.justificativa"
            :disabled="cpf == 1"
          />
        </div>
      </div>

      <div class="row align-items-end mb-3">
        <div class="col-sm-12">
          <label for="nome" id="labelNome" class="form-label"
            >Nome do Paciente:</label
          >
          <input
            type="text"
            id="nome"
            v-model="store.paciente.nome"
            :class="
              vForm.paciente.nome.$error
                ? 'form-control is-invalid'
                : 'form-control'
            "
            :disabled="cpf == 1"
            v-uppercase
          />
        </div>
      </div>

      <div class="row align-items-end mb-3">
        <div class="col-sm-3">
          <label class="form-label">Sexo</label>
          <select
            v-model="store.paciente.sexo"
            :class="
              vForm.paciente.sexo.$error
                ? 'form-select is-invalid'
                : 'form-select'
            "
            :disabled="cpf == 1"
          >
            <option disabled>Selecione</option>
            <option value="1">Masculino</option>
            <option value="2">Feminino</option>
          </select>
        </div>

        <div class="col-sm-1">
          <label class="form-label">Idade: </label>
          <input
            type="text"
            class="form-control"
            v-model="store.paciente.idade"
            :class="
              vForm.paciente.idade.$error
                ? 'form-control is-invalid'
                : 'form-control'
            "
            :disabled="
              cpf == 1 ||
              (store.paciente.idade == 0 && store.paciente.idade != '')
            "
            v-maska
            data-maska="##"
          />
        </div>
        <div class="col-sm-1">
          <span>anos</span>
        </div>
        <div class="form-check col-sm-4">
          <input
            class="form-check-input"
            type="checkbox"
            v-model="menorUmAno"
            value="1"
            id="menorUmAno"
            :disabled="cpf == 1"
          />
          <label class="form-check-label" for="menorUmAno">
            Paciente menor de 1 ano?
          </label>
        </div>

        <div v-if="menorUmAno == 1" class="col">
          <input
            type="text"
            class="form-control"
            style="width: 70px"
            v-model="store.paciente.iddMeses"
            v-maska
            data-maska="##"
            :class="
              vForm.paciente.iddMeses.$error
                ? 'form-control is-invalid'
                : 'form-control'
            "
            :disabled="cpf == 1"
          />
        </div>
        <div v-if="menorUmAno == 1" class="col">
          <span>meses</span>
        </div>
      </div>
    </div>

    <div class="box-branco sombra borda">
      <h4 class="mb-3"><strong>Dados Clínicos</strong></h4>

      <div class="row align-items-end mb-3">
        <div class="col-sm-4">
          <label class="form-label">Classificação de Risco</label>
          <select
            v-model="store.solicitacao.classificacaoRisco"
            :class="
              vForm.solicitacao.classificacaoRisco.$error
                ? 'form-select is-invalid'
                : 'form-select'
            "
          >
            <option disabled value="">Selecione</option>
            <option value="EMERGÊNCIA">EMERGÊNCIA</option>
            <option value="URGÊNCIA">URGÊNCIA</option>
          </select>
        </div>

        <div class="col-sm-4">
          <label class="form-label">Tipo de Ambulância</label>
          <select
            v-model="store.solicitacao.idTipoAmbulanciaSolicitacao"
            :class="
              vForm.solicitacao.idTipoAmbulanciaSolicitacao.$error
                ? 'form-select is-invalid'
                : 'form-select'
            "
            :disabled="!store.paciente.sexo || !store.paciente.idade"
          >
            <option disabled value="">Selecione</option>
            <option
              v-for="(option, index) in tipoAmbulanciaFiltrado"
              :value="option.id"
              :key="index"
            >
              {{ option.tipo }}
            </option>
          </select>
        </div>

        <div class="col-sm-4">
          <label class="form-label">Tipo de Urgência</label>
          <select
            class="form-select"
            v-model="store.solicitacao.idOpcaoTipoUrgencia"
            :class="
              vForm.solicitacao.idOpcaoTipoUrgencia.$error
                ? 'form-select is-invalid'
                : 'form-select'
            "
            :disabled="!store.paciente.sexo || !store.paciente.idade"
          >
            <option
              v-if="!store.solicitacao.idOpcaoTipoUrgencia"
              disabled
              value=""
            >
              Selecione
            </option>
            <option
              v-for="(option, index) in tipoUrgenciaFiltrado"
              :value="option.id"
              :key="index"
            >
              {{ option.descricao }}
            </option>
          </select>
        </div>
      </div>

      <div
        v-if="store.solicitacao.idTipoAmbulanciaSolicitacao == '4'"
        class="row align-items-end mb-3"
      >
        <div class="col-sm-12">
          <label class="form-label">Unidade de Referência: </label>
          <input
            type="text"
            class="form-control"
            v-model="store.solicitacao.unidadeCegonhaCarioca"
            :class="
              vForm.solicitacao.unidadeCegonhaCarioca.$error
                ? 'form-control is-invalid'
                : 'form-control'
            "
            :disabled="store.solicitacao.unidadeCegonhaCariocaCheckbox"
          />
        </div>
      </div>

      <div
        v-if="store.solicitacao.idTipoAmbulanciaSolicitacao == '4'"
        class="row align-items-end mb-3"
      >
        <div
          class="form-check col-sm-6"
          style="padding-left: 2.5rem !important"
        >
          <input
            class="form-check-input"
            type="checkbox"
            v-model="store.solicitacao.unidadeCegonhaCariocaCheckbox"
            value="true"
            id="cegonhaCarioca"
          />
          <label class="form-check-label" for="cegonhaCarioca">
            Não é cadastrada no Cegonha Carioca
          </label>
        </div>
      </div>
      <div
        v-if="store.solicitacao.idOpcaoTipoUrgencia == '14'"
        class="row align-items-end mb-3"
      >
        <div class="col-sm-4">
          <label class="form-label">Idade Gestacional</label>
          <select
            name="iddGestacao"
            class="form-select"
            v-model="store.solicitacao.idOpcaoIdadeGestacional"
            :class="
              vForm.solicitacao.idOpcaoIdadeGestacional.$error
                ? 'form-select is-invalid'
                : 'form-select'
            "
          >
            <option value="" disabled>Selecione</option>
            <option value="1">&lt; 20 semanas</option>
            <option value="2">Entre 20 e 35 semanas</option>
            <option value="3">&gt; 35 semanas</option>
          </select>
        </div>
      </div>
      <div class="row align-items-end mb-3">
        <div class="col-sm-4">
          <div>
            <label class="form-label">Há médico em sua unidade?</label>
          </div>
          <div class="mr-3 form-check form-check-inline">
            <input
              class="form-check-input"
              type="radio"
              name="medicoUnidade"
              :value="1"
              v-model="medicoUnidade"
            />
            <label class="form-check-label" for="perguntaMedico1">Sim</label>
          </div>
          <div class="form-check form-check-inline">
            <input
              class="form-check-input"
              type="radio"
              name="medicoUnidade"
              :value="0"
              v-model="medicoUnidade"
            />
            <label class="form-check-label" for="perguntaMedico2">Não</label>
          </div>

          <div v-if="medicoUnidade === null">
            <small style="color: #dc3545"> Selecione uma opção </small>
          </div>
        </div>

        <div class="col-sm-4">
          <label class="form-label">Profissional Solicitante</label>
          <select
            class="form-select"
            v-model="store.solicitacao.idOpcaoProfSolicitacao"
            :class="
              vForm.solicitacao.idOpcaoProfSolicitacao.$error
                ? 'form-select is-invalid'
                : 'form-select'
            "
          >
            <template v-if="medicoUnidade == 1">
              <option selected disabled>Selecione</option>
              <option value="1">Médico</option>
            </template>
            <template v-else-if="medicoUnidade == 0">
              <option selected disabled>Selecione</option>
              <option value="2">Dentista</option>
              <option value="3">Enfermeiro</option>
            </template>
          </select>
        </div>
        <div class="col-sm-4">
          <label class="form-label">Número do Conselho do Profissional</label>
          <input
            class="form-control"
            v-model="store.solicitacao.conselhoProfissional"
            :class="
              vForm.solicitacao.conselhoProfissional.$error
                ? 'form-control is-invalid'
                : 'form-control'
            "
            type="text"
            name="numero_conselho"
          />
        </div>
      </div>
      <div class="row align-items-end mb-3">
        <div class="col-sm-8">
          <label class="form-label">Nome do Profissional</label>
          <input
            class="form-control"
            v-model="store.solicitacao.nomeProfissional"
            :class="
              vForm.solicitacao.nomeProfissional.$error
                ? 'form-control is-invalid'
                : 'form-control'
            "
            type="text"
            name="nome_profissional"
            v-uppercase
          />
        </div>
        <div class="col-sm-4">
          <label class="form-label">Telefone do Profissional</label>
          <input
            class="form-control"
            v-model="store.solicitacao.telefoneProfissional"
            :class="
              vForm.solicitacao.telefoneProfissional.$error
                ? 'form-control is-invalid'
                : 'form-control'
            "
            v-maska
            data-maska="['(##) #####-####', '(##) ####-####']"
          />
        </div>
      </div>

      <div class="row align-items-end mb-3">
        <div class="col-sm-12">
          <label class="form-label">CID / Diagnóstico</label>
          <vue3-basic-autocomplete
            v-model="store.solicitacao.cid10"
            :options="selects.Cid"
            trackby="cid"
            none-find="sem resultados"
            :input-class="
              vForm.solicitacao.cid10.$error
                ? 'form-control is-invalid'
                : 'form-control'
            "
            :minlength="3"
            clear-btn
            list-max-height="190"
          />
        </div>
      </div>

      <div class="row align-items-end mb-3">
        <div class="col-sm-3">
          <label for="pa">PA:</label>
          <div class="input-group mb-3">
            <input
              type="text"
              class="form-control"
              id="pa"
              v-model="store.solicitacao.pa"
              :class="
                vForm.solicitacao.pa.$error
                  ? 'form-control is-invalid'
                  : 'form-control'
              "
              v-maska
              data-maska="###/###"
            />
            <div class="input-group-append">
              <span class="input-group-text">mmHg</span>
            </div>
          </div>
        </div>
        <div class="col-sm-2">
          <label for="fc">FC:</label>
          <div class="input-group mb-3">
            <input
              type="text"
              class="form-control"
              id="fc"
              v-maska
              data-maska="###"
              v-model="store.solicitacao.fc"
              :class="
                vForm.solicitacao.fc.$error
                  ? 'form-control is-invalid'
                  : 'form-control'
              "
            />
            <div class="input-group-append">
              <span class="input-group-text">bpm</span>
            </div>
          </div>
        </div>
        <div class="col-sm-2">
          <label for="fr">FR:</label>
          <div class="input-group mb-3">
            <input
              type="text"
              class="form-control"
              id="fr"
              v-maska
              data-maska="##"
              v-model="store.solicitacao.fr"
              :class="
                vForm.solicitacao.fr.$error
                  ? 'form-control is-invalid'
                  : 'form-control'
              "
            />
            <div class="input-group-append">
              <span class="input-group-text">Irpm</span>
            </div>
          </div>
        </div>
        <div class="col-sm-2">
          <label for="temperatura">Temp:</label>
          <div class="input-group mb-3">
            <input
              type="text"
              class="form-control"
              id="temperatura"
              v-maska
              data-maska="##,#"
              v-model="store.solicitacao.temp"
              :class="
                vForm.solicitacao.temp.$error
                  ? 'form-control is-invalid'
                  : 'form-control'
              "
            />
            <div class="input-group-append">
              <span class="input-group-text">ºC</span>
            </div>
          </div>
        </div>
        <div class="col-sm-2">
          <label for="peso">Peso:</label>
          <div class="input-group mb-3">
            <input
              type="text"
              class="form-control"
              id="peso"
              v-maska
              data-maska="['##,#', '###,#']"
              v-model="store.solicitacao.peso"
              :class="
                vForm.solicitacao.peso.$error
                  ? 'form-control is-invalid'
                  : 'form-control'
              "
            />
            <div class="input-group-append">
              <span class="input-group-text" id="peso">Kg</span>
            </div>
          </div>
        </div>
      </div>

      <div class="row align-items-end mb-3">
        <div class="col-sm-3">
          <label for="pa">Resposta Ocular</label>
          <div class="mb-3">
            <select
              class="form-select"
              v-model="store.glasgow[2].idGlasgow"
              :class="
                vForm.glasgow.ocular.$error
                  ? 'form-select is-invalid'
                  : 'form-select'
              "
            >
              <option disabled value="">Selecione</option>
              <option
                v-for="(option, index) in selects.Glasgow.ocular"
                :value="option.valor"
                :key="index"
              >
                {{ option.descricao }}
              </option>
            </select>
          </div>
        </div>

        <div class="col-sm-3">
          <label for="pa">Resposta Verbal</label>
          <div class="mb-3">
            <select
              class="form-select"
              v-model="store.glasgow[1].idGlasgow"
              :class="
                vForm.glasgow.verbal.$error
                  ? 'form-select is-invalid'
                  : 'form-select'
              "
            >
              <option disabled value="">Selecione</option>
              <option
                v-for="(option, index) in selects.Glasgow.verbal"
                :value="option.valor"
                :key="index"
              >
                {{ option.descricao }}
              </option>
            </select>
          </div>
        </div>
        <div class="col-sm-3">
          <label for="pa">Resposta Motora</label>
          <div class="mb-3">
            <select
              class="form-select"
              v-model="store.glasgow[0].idGlasgow"
              :class="
                vForm.glasgow.motora.$error
                  ? 'form-select is-invalid'
                  : 'form-select'
              "
            >
              <option disabled value="">Selecione</option>
              <option
                v-for="(option, index) in selects.Glasgow.motora"
                :value="option.valor"
                :key="index"
              >
                {{ option.descricao }}
              </option>
            </select>
          </div>
        </div>

        <div class="col-sm-2">
          <label for="glasgow">Glasgow:</label>
          <div class="mb-3">
            <input
              v-if="
                store.glasgow[2].idGlasgow == '0' &&
                store.glasgow[1].idGlasgow == '0' &&
                store.glasgow[0].idGlasgow == '0'
              "
              type="text"
              value=""
              class="form-control"
              id="glasgow"
              disabled
            />
            <input
              v-else
              type="text"
              class="form-control"
              id="glasgow"
              v-model="store.solicitacao.glasgowValor"
              disabled
            />
          </div>
        </div>
      </div>
      <div class="row align-items-end mb-3">
        <div class="col-sm-5">
          <label for="pa">Teste de antígeno para COVID na data de hoje?</label>
          <div class="mb-3">
            <select
              class="form-select"
              v-model="store.solicitacao.testeAntigeno"
              :class="
                vForm.solicitacao.testeAntigeno.$error
                  ? 'form-select is-invalid'
                  : 'form-select'
              "
            >
              <option selected disabled value="">Selecione</option>
              <option value="1">Sem Informação</option>
              <option value="2">Positivo</option>
              <option value="3">Negativo</option>
            </select>
          </div>
        </div>
        <div class="col-sm-3">
          <label for="pa">Ventilação:</label>
          <div class="mb-3">
            <select
              class="form-select"
              v-model="store.solicitacao.idOpcaoVentilacao"
              :class="
                vForm.solicitacao.idOpcaoVentilacao.$error
                  ? 'form-select is-invalid'
                  : 'form-select'
              "
            >
              <option
                v-if="!store.solicitacao.idOpcaoVentilacao"
                disabled
                value=""
              >
                Selecione
              </option>
              <option
                v-for="(option, index) in selects.OpcaoVentilacao"
                :value="option.id"
                :key="index"
              >
                {{ option.descricao }}
              </option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <div class="box-branco sombra borda">
      <h4 class="mb-3"><strong>Histórico</strong></h4>
      <textarea
        id="historico"
        class="form-control"
        v-model="store.solicitacao.historico"
        rows="10"
        :class="
          vForm.solicitacao.historico.$error
            ? 'form-control is-invalid mb-1'
            : 'form-control'
        "
      ></textarea>

      <span v-if="vForm.solicitacao.historico.$error" style="color: red"
        ><small
          >Preencher o campo histórico com o mínimo de 10 caracteres</small
        ></span
      >
    </div>
    <div class="box-branco sombra borda">
      <h4 class="mb-3"><strong>Hipótese Diagnóstica </strong></h4>
      <textarea
        class="form-control"
        v-model="store.solicitacao.hipoteseDiagnostica"
        rows="5"
        :class="
          vForm.solicitacao.hipoteseDiagnostica.$error
            ? 'form-control is-invalid mb-1'
            : 'form-control'
        "
      ></textarea>
      <span
        v-if="vForm.solicitacao.hipoteseDiagnostica.$error"
        style="color: red"
        ><small
          >Preencher o campo hipótese diagnóstica com o mínimo de 10
          caracteres</small
        ></span
      >
    </div>
    <div class="box-branco sombra borda">
      <h4 class="mb-3"><strong>Observações da solicitação</strong></h4>
      <textarea
        class="form-control"
        v-model="store.solicitacao.observacao"
        rows="5"
      ></textarea>
    </div>

    <div class="clearfix mb-5">
      <button class="btn btn-primary float-end" @click="enviar()">
        Enviar Solicitação
        <i class="bi bi-send"></i>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, watch, ref, onMounted, watchEffect } from "vue";
import { vMaska } from "maska";
import { useBaseStore } from "@/stores/base";
import { useSolicitacaoStore } from "@/stores/solicitacao";
import { useVuelidate } from "@vuelidate/core";
import { required, minLength, requiredIf } from "@vuelidate/validators";
import moment from "moment";

const baseStore = useBaseStore();
const store = useSolicitacaoStore();

const paciente = computed(() => store.paciente);
const solicitacao = computed(() => store.solicitacao);
const glasgow = computed(() => store.glasgow);
const selects = computed(() => baseStore.selects);

const glasgowParams = computed(() => {
  return {
    motora: glasgow.value[0].idGlasgow,
    verbal: glasgow.value[1].idGlasgow,
    ocular: glasgow.value[2].idGlasgow,
  };
});

const dataSolicitacao = ref("");
const horaSolicitacao = ref("");
const cidSelecionado = ref("");
const apUnidadeSelecionada = ref(baseStore.usuario.ap);
const medicoUnidade = ref(null);
const cpf = ref("1");
const menorUmAno = ref("");

const tipoAmbulanciaFiltrado = computed(() => {
  let lista = selects.value.TipoAmbulancia;

  if (store.paciente.sexo == "1") {
    if (store.paciente.idade >= 15) {
      lista = lista.slice(0, 2);
    } else if (store.paciente.idade < 15) {
      lista = lista.slice(0, 3);
    }
  } else if (store.paciente.sexo == "2") {
    if (store.paciente.idade >= 15) {
      lista = lista.filter((item, index) => [0, 1, 3].includes(index));
    } else if (store.paciente.idade < 15 && store.paciente.idade >= 12) {
      lista = lista.filter((item, index) => [0, 1, 2, 3].includes(index));
    } else if (store.paciente.idade < 12) {
      lista = lista.filter((item, index) => [0, 1, 2].includes(index));
    }
  }

  return lista;
});

const tipoUrgenciaFiltrado = computed(() => {
  let lista = selects.value.TipoUrgencia;

  lista = lista.filter((i) => i.sexo == store.paciente.sexo || i.sexo == 3);

  return lista
    .filter((item) => {
      if (item.id === 15 || item.id === 16) {
        return store.paciente.idade <= item.idadeMin;
      } else {
        return store.paciente.idade >= item.idadeMin;
      }
    })
    .sort((a, b) => a.descricao.localeCompare(b.descricao));
});

const form = computed(() => ({
  solicitacao: solicitacao.value,
  paciente: paciente.value,
  glasgow: glasgowParams.value,
  horaSolicitacao: horaSolicitacao.value,
}));

const hoje = computed(() => {
  return moment().format("YYYY-MM-DD");
});

const ontem = computed(() => {
  return moment().clone().subtract(1, "days").format("YYYY-MM-DD");
});

const possuiCPF = computed(() => {
  if (cpf.value == 1) return true;
  else return false;
});

const telefoneUnidadeSelecionada = ref("");

onMounted(() => {
  watchEffect(() => {
    const selectedUnidade = selects.value.Unidades.find(
      (unit) => unit.NOME_FANTA === store.solicitacao.unidadeSelecionada
    );

    if (selectedUnidade) {
      telefoneUnidadeSelecionada.value = selectedUnidade.TELEFONE;
    }
  });

  dataSolicitacao.value = moment().format("YYYY-MM-DD");

  console.log(ontem.value);

  let hora =
    new Date().getHours() < 10
      ? `0${new Date().getHours()}`
      : `${new Date().getHours()}`;
  let min =
    new Date().getMinutes() < 10
      ? `0${new Date().getMinutes()}`
      : `${new Date().getMinutes()}`;
  horaSolicitacao.value = `${hora}:${min}`;

  limparDadosPaciente();
});

store.solicitacao.glasgowValor = computed(() => {
  const value1 = parseInt(store.glasgow[2].idGlasgow) || "";
  const value2 = parseInt(store.glasgow[1].idGlasgow) || "";
  const value3 = parseInt(store.glasgow[0].idGlasgow) || "";

  return value1 + value2 + value3;
});

watch(
  () => store.solicitacao.unidadeSelecionada,
  (newVal) => {
    if (newVal && newVal.DIST_SANIT && newVal.COD_UB && newVal.TELEFONE) {
      apUnidadeSelecionada.value = newVal.DIST_SANIT;
      store.solicitacao.cnesSolicitante = newVal.COD_UB;
      telefoneUnidadeSelecionada.value = newVal.TELEFONE;
    }
  },
  { immediate: true }
);

watch(
  () => cidSelecionado.value,
  (newVal) => {
    if (newVal) {
      store.solicitacao.cid10 = newVal.cid;
    }
  },
  { immediate: true }
);

watch(
  () => store.paciente.iddMeses,
  (newVal) => {
    if (newVal > 11) {
      store.paciente.iddMeses = "";
    }
  },
  { immediate: true }
);

watch(
  () => menorUmAno.value,
  (newVal) => {
    if (newVal == "1") {
      store.paciente.idade = "0";
    } else {
      store.paciente.idade = "";
    }
  }
);

watch(
  () => store.solicitacao.unidadeCegonhaCariocaCheckbox,
  (newVal) => {
    if (newVal === true) {
      store.solicitacao.unidadeCegonhaCarioca = "";
    }
  }
);

watch(
  () => store.paciente.idade,
  (newVal) => {
    if (newVal == "0") {
      menorUmAno.value = true;
    } else {
      menorUmAno.value = "";
    }
  }
);

watch(medicoUnidade, (newVal) => {
  if (newVal == 1) {
    store.solicitacao.idOpcaoProfSolicitacao = 1; // Médico
  } else {
    store.solicitacao.idOpcaoProfSolicitacao = null;
  }
});

watch(
  () => store.paciente.sexo,
  (newSex) => {
    if (newSex == 1 || newSex == 2) {
      store.solicitacao.idOpcaoTipoUrgencia = "";
      store.solicitacao.idTipoAmbulanciaSolicitacao = "";
      store.solicitacao.unidadeCegonhaCarioca = "";
      store.solicitacao.unidadeCegonhaCariocaCheckbox = false;
      store.solicitacao.idOpcaoIdadeGestacional = "";
    }
  }
);

const checkHour = () => {
  const now = new Date();
  const futureDateTime = new Date(now.getTime() + 10 * 60 * 1000);
  const inputDateTime = new Date(
    `${dataSolicitacao.value} ${horaSolicitacao.value}`
  );

  const formatDateTime = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hour = String(date.getHours()).padStart(2, "0");
    const minute = String(date.getMinutes()).padStart(2, "0");
    return `${year}-${month}-${day} ${hour}:${minute}`;
  };

  const formattedFutureDateTime = formatDateTime(futureDateTime);
  const formattedInputDateTime = formatDateTime(inputDateTime);
  // const formattedNow = formatDateTime(now);

  return formattedInputDateTime <= formattedFutureDateTime;
};

const rulesPaciente = {
  nome: { required },
  sexo: { required },
  idade: { required },
  cpfPaciente: {},
  justificativa: { required: requiredIf(() => !possuiCPF.value) },
  iddMeses: { required: requiredIf(() => menorUmAno.value == 1) },
};

const rules = {
  unidadeSelecionada: { required },
  classificacaoRisco: { required },
  idTipoAmbulanciaSolicitacao: { required },
  idOpcaoTipoUrgencia: { required },
  idOpcaoProfSolicitacao: { required },
  conselhoProfissional: { required },
  nomeProfissional: { required },
  telefoneProfissional: { required },
  cid10: { required },
  pa: { required },
  fc: { required },
  fr: { required },
  temp: { required },
  peso: { required },
  testeAntigeno: { required },
  idOpcaoVentilacao: { required },
  unidadeCegonhaCarioca: {
    required: requiredIf(
      () =>
        store.solicitacao.idTipoAmbulanciaSolicitacao == "4" &&
        !store.solicitacao.unidadeCegonhaCariocaCheckbox
    ),
  },
  idOpcaoIdadeGestacional: {
    required: requiredIf(() => store.solicitacao.idOpcaoTipoUrgencia == "14"),
  },
  historico: { required, minLength: minLength(10) },
  hipoteseDiagnostica: { required, minLength: minLength(10) },

  // Deixei como exemplo do projeto de Victor Pereira
  // data_procedimento: { required, minLength: minLength(10, limiteData) },
  // data_ocorrencia: { validaDataOcorrencia },
};

const rulesGlasgow = {
  motora: { required },
  ocular: { required },
  verbal: { required },
};

const rulesForm = {
  solicitacao: rules,
  paciente: rulesPaciente,
  glasgow: rulesGlasgow,
  horaSolicitacao: { required, checkHour },
};

const vForm = useVuelidate(rulesForm, form);

const limparDadosPaciente = () => {
  store.paciente.idSMS = "";
  store.paciente.cpfPaciente = "";
  store.paciente.nome = "";
  store.paciente.sexo = "";
  store.paciente.idade = "";
  store.paciente.iddMeses = "";
  store.paciente.justificativa = "";
};

const scrollToLabel = () => {
  const start = document.getElementById("start");

  setTimeout(() => {
    const errorElement = document.querySelector(
      "input.form-control.is-invalid, select.form-select.is-invalid, textarea.form-control.is-invalid"
    );

    if (errorElement) {
      errorElement.scrollIntoView({ behavior: "smooth" });
    } else if (start) {
      start.scrollIntoView({ behavior: "smooth" });
    }
  }, 100);
};

const enviar = () => {
  vForm.value.$touch();
  if (vForm.value.$invalid) {
    scrollToLabel();
  } else {
    let dados = {
      paciente: {
        ...store.paciente,
      },
      solicitacao: {
        ...store.solicitacao,
      },
      glasgow: {
        ...store.glasgow,
      },
    };
    dados.solicitacao.cid10 = store.solicitacao.cid10.cid;
    dados.paciente.cpfPaciente = store.paciente.cpfPaciente
      .replaceAll(".", "")
      .replaceAll("-", "");
    if (baseStore.usuarioGestao)
      dados.solicitacao.dhSolicitacao = `${dataSolicitacao.value} ${horaSolicitacao.value}`;
    else {
      dados.solicitacao.dhSolicitacao = new Date()
        .toLocaleString("sv-SE", { timeZone: "America/Sao_Paulo" })
        .replace("T", " ");
    }

    store.salvar(dados);
  }
};
</script>

<style></style>