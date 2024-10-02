<template>
  <div class="notificacao-container">
    <div class="titulo-externo">
      <h3><strong>Solicitação Agendamento</strong></h3>
    </div>
    <div id="start">
      <div class="box-branco sombra borda">
        <h4 class="mb-3"><strong>Informações Basicas</strong></h4>
        <div class="row align-items-end">
          <div class="col-sm-6 mb-3">
            <label class="form-label">Tipo de Transferência: </label>
            <select
              v-model="storeAgendamento.solicitacao.idTipoTransferencia"
              :class="'form-select'"
            >
              <option value="" selected disabled>Selecione</option>
              <option
                v-for="(item, index) in storeAgendamento.selects
                  .tipoTransferencia"
                :value="item.id"
                :key="index"
              >
                {{ item.tipo }}
              </option>
            </select>
          </div>

          <div class="col-sm-6 mb-3">
            <label class="form-label">Tipo de Ambulância: </label>
            <select
              v-model="storeAgendamento.solicitacao.idTipoAmbulancia"
              :class="'form-select'"
            >
              <option value="" selected disabled>Selecione</option>
              <option
                v-for="(item, index) in storeAgendamento.selects.tipoAmbulancia"
                :value="item.id"
                :key="index"
              >
                {{ item.tipo }}
              </option>
            </select>
          </div>
        </div>

        <div class="row align-items-end">
          <div class="col-sm-3 mb-3">
            <label class="form-label">Data no destino: </label>
          </div>
          <div class="col-sm-3 mb-3">
            <input
              type="date"
              class="form-control"
              :min="hoje"
              v-model="dataSolicitacao"
              onkeydown="return false"
              :disabled="storeAgendamento.solicitacao.idTipoTransferencia == 2"
            />
          </div>
          <div class="col-sm-1 mb-3">
            <label class="form-label">Até </label>
          </div>
          <div class="col-sm-2 mb-3">
            <input type="time" class="form-control" :value="horaSolicitacao" />
          </div>
          <div class="col-sm-3 mb-3">
            <label class="form-label">Hora no destino </label>
          </div>
        </div>

        <div class="row align-items-end">
          <div class="col-sm-3 mb-3">
            <label class="form-label">Unidade Solicitante</label>
          </div>
          <div class="col-sm-9 mb-3">
            <vue3-basic-autocomplete
              v-if="baseStore.usuarioGestao"
              v-model="unidadeSelecionada"
              :options="selects.Unidades"
              trackby="NOME_FANTA"
              none-find="sem resultados"
              :input-class="
                v.nome.$error ? 'form-control is-invalid' : 'form-control'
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
      </div>

      <div class="box-branco sombra borda">
        <h4 class="mb-3"><strong>Informações do Paciente</strong></h4>
        <div
          class="row align-items-end mb-3"
          v-if="storeAgendamento.solicitacao.idTipoTransferencia == 2"
        >
          <div class="col-sm-4">
            <label class="form-label">Tipo de Procedimento: </label>
            <select class="form-select">
              <option disabled>Selecione</option>
              <option
                v-for="(item, index) in storeAgendamento.selects
                  .tipoProcedimento"
                :value="item.tipo"
                :key="index"
              >
                {{ item.tipo }}
              </option>
            </select>
          </div>
        </div>

        <div class="row align-items-end mb-3">
          <div class="col-sm-4">
            <label class="form-label">CPF do Paciente: </label>
            <div class="input-group">
              <input
                type="text"
                v-model="storeAgendamento.paciente.cpfPaciente"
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
                  @click="storeAgendamento.consultarCadweb"
                  :disabled="storeAgendamento.paciente.cpfPaciente.length < 14"
                >
                  <i class="bi bi-search"></i> Buscar
                </button>
              </div>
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
              class="text-uppercase"
              :class="
                vForm.paciente.justificativa.$error
                  ? 'form-control is-invalid'
                  : 'form-control'
              "
              v-model="storeAgendamento.paciente.justificativa"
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
              v-model="storeAgendamento.paciente.nome"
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
              v-model="storeAgendamento.paciente.sexo"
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
              v-model="storeAgendamento.paciente.idade"
              :class="
                vForm.paciente.idade.$error
                  ? 'form-control is-invalid'
                  : 'form-control'
              "
              :disabled="
                cpf == 1 ||
                (storeAgendamento.paciente.idade == 0 &&
                  storeAgendamento.paciente.idade != '')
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
              id="flexCheckDefault"
              :disabled="cpf == 1"
            />
            <label class="form-check-label" for="flexCheckDefault">
              Paciente menor de 1 ano?
            </label>
          </div>

          <div v-if="menorUmAno == 1" class="col">
            <input
              type="text"
              class="form-control"
              style="width: 70px"
              v-model="storeAgendamento.paciente.iddMeses"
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

        <template
          v-if="
            !(
              tipoAmbulanciaSelecionada == 1 ||
              storeAgendamento.solicitacao.idTipoTransferencia == 3
            )
          "
        >
          <div class="col-sm-3 mb-3">
            <label for="pa">Ventilação:</label>
            <div class="mb-3">
              <select
                class="form-select"
                v-model="
                  storeAgendamento.transfProcedHospitalar.idOpcaoVentilacao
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

          <div class="col-sm-12 mb-3 mt-4">
            <label for="pa" style="margin-right: 10px">Equipamento:</label>

            <div class="form-check form-check-inline mb-3 mt-2">
              <input
                class="form-check-input"
                type="checkbox"
                :value="1"
                id="oximetro"
                v-model="selectedEquipamentos"
              />
              <label class="form-check-label" for="oximetro">Oxímetro</label>
            </div>

            <div class="form-check form-check-inline mb-3">
              <input
                class="form-check-input"
                type="checkbox"
                :value="2"
                id="bombasInfusao"
                v-model="selectedEquipamentos"
              />
              <label class="form-check-label" for="bombasInfusao"
                >Bombas de Infusão</label
              >
            </div>
            <div
              v-if="isSelected(2)"
              style="display: inline-block; width: 50px; margin-right: 10px"
            >
              <input
                class="form-control"
                type="text"
                v-model="getEquipamento(2).qtdBomba"
                placeholder="Qtd"
              />
            </div>

            <div class="form-check form-check-inline mb-3">
              <input
                class="form-check-input"
                type="checkbox"
                :value="3"
                id="incubadora"
                v-model="selectedEquipamentos"
              />
              <label class="form-check-label" for="incubadora"
                >Incubadora</label
              >
            </div>

            <div class="form-check form-check-inline mb-3">
              <input
                class="form-check-input"
                type="checkbox"
                :value="4"
                id="outros"
                v-model="selectedEquipamentos"
              />
              <label class="form-check-label" for="outros">Outros</label>
            </div>
            <div
              v-if="isSelected(4)"
              style="display: inline-block; width: 170px; margin-right: 10px"
            >
              <input
                class="form-control"
                type="text"
                v-model="getEquipamento(4).descOutros"
                placeholder="Outros Equipamentos"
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
                  v-model="storeAgendamento.transfProcedHospitalar.pa"
                  v-maska
                  data-maska="###/###"
                />
                <div class="input-group-append">
                  <span class="input-group-text" id="basic-addon2">mmHg</span>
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
                  v-model="storeAgendamento.transfProcedHospitalar.fc"
                />
                <div class="input-group-append">
                  <span class="input-group-text" id="basic-addon2">bpm</span>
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
                  v-model="storeAgendamento.transfProcedHospitalar.fr"
                />
                <div class="input-group-append">
                  <span class="input-group-text" id="basic-addon2">Irpm</span>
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
                  v-model="storeAgendamento.transfProcedHospitalar.temp"
                />
                <div class="input-group-append">
                  <span class="input-group-text" id="basic-addon2">ºC</span>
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
                  data-maska="###"
                  v-model="storeAgendamento.solicitacao.peso"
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
                >
                  <option v-if="!store.glasgow.idGlasgow" disabled value="">
                    Selecione
                  </option>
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
                >
                  <option v-if="!store.glasgow.idGlasgow" disabled value="">
                    Selecione
                  </option>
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
                >
                  <option v-if="!store.glasgow.idGlasgow" disabled value="">
                    Selecione
                  </option>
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
                  type="text"
                  class="form-control"
                  id="glasgow"
                  v-model="store.solicitacao.glasgowValor"
                  disabled
                />
              </div>
            </div>
          </div>
        </template>
        <template v-else>
          <div class="col-sm-2">
            <label for="peso">Peso:</label>
            <div class="input-group mb-3">
              <input
                type="text"
                class="form-control"
                id="peso"
                v-maska
                data-maska="###"
                v-model="storeAgendamento.transfProcedHospitalar.peso"
              />
              <div class="input-group-append">
                <span class="input-group-text" id="peso">Kg</span>
              </div>
            </div>
          </div>
        </template>

        <div class="row align-items-end mb-3">
          <div class="col-sm-12">
            <label class="form-label">CID / Diagnóstico</label>
            <vue3-basic-autocomplete
              v-model="storeAgendamento.solicitacao.diagnostico"
              :options="selects.Cid"
              trackby="cid"
              none-find="sem resultados"
              :input-class="
                v.nome.$error ? 'form-control is-invalid' : 'form-control'
              "
              :minlength="3"
              clear-btn
              list-max-height="190"
            />
          </div>
        </div>
      </div>

      <!-- {{ storeAgendamento.solicitacao.diagnostico.cid }} -->

      <div class="box-branco sombra borda">
        <h4 class="mb-3"><strong>Informações da Origem</strong></h4>

        <template v-if="storeAgendamento.solicitacao.idTipoTransferencia <= 3">
          <div class="row align-items-end mb-3">
            <div class="col-sm-3 mb-3">
              <label class="form-label">Unidade Solicitante</label>
            </div>
            <div class="col-sm-9 mb-3">
              <vue3-basic-autocomplete
                v-if="baseStore.usuarioGestao"
                v-model="storeAgendamento.origem.cnesUnidadeOrigem"
                :options="selects.Unidades"
                trackby="NOME_FANTA"
                none-find="sem resultados"
                :input-class="
                  v.nome.$error ? 'form-control is-invalid' : 'form-control'
                "
                :minlength="3"
                clear-btn
                list-max-height="190"
                :disabled="
                  storeAgendamento.solicitacao.idTipoTransferencia == 2
                "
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

          <!-- {{ storeAgendamento.origem.cnesUnidadeOrigem }} -->

          <div class="row align-items-end mb-3">
            <div class="col-sm-4 mb-3">
              <label class="form-label">Enfermaria: </label>
              <input
                type="text"
                v-model="
                  storeAgendamento.transfProcedHospitalar.enfermariaOrigem
                "
                class="form-control"
                id="enfermaria"
              />
            </div>
            <div class="col-sm-2 mb-3">
              <label class="form-label">Nº Leito</label>
              <input
                type="text"
                v-model="storeAgendamento.transfProcedHospitalar.leitoOrigem"
                class="form-control"
                id="numeroLeito"
              />
            </div>
          </div>

          <div class="row align-items-end mb-3">
            <div class="col-sm-9">
              <label class="form-label">Médico Assistente</label>
              <input
                class="form-control"
                v-model="
                  storeAgendamento.transfProcedHospitalar.medicoAssistenteOrigem
                "
                type="text"
                name="numero_conselho"
              />
            </div>
            <div class="col-sm-3">
              <label class="form-label">CRM</label>
              <input
                class="form-control"
                v-model="
                  storeAgendamento.transfProcedHospitalar.crmMedicoAsstOrigem
                "
                type="text"
                name="numero_conselho"
              />
            </div>
          </div>
          <div class="row align-items-end mb-3">
            <div class="col-sm-9">
              <label class="form-label">Nome do Contato</label>
              <input
                class="form-control"
                v-model="
                  storeAgendamento.transfProcedHospitalar.nomeContatoOrigem
                "
                type="text"
                name="nome_profissional"
              />
            </div>
            <div class="col-sm-3">
              <label class="form-label">Telefone Contato Origem</label>
              <input
                class="form-control"
                v-model="
                  storeAgendamento.transfProcedHospitalar.telContatoOrigem
                "
                type="tel"
                name="tel_profissional"
              />
            </div>
          </div>
        </template>

        <!-- PRECISO DE ENDEREÇO, BAIRRO E MUNICÍPIO -->
        <template
          v-else-if="storeAgendamento.solicitacao.idTipoTransferencia == 4"
        >
          <div class="row align-items-end mb-3">
            <div class="col-sm-6">
              <label class="form-label">Endereço</label>
              <input
                class="form-control"
                v-model="store.solicitacao.conselhoProfissional"
                type="text"
                name="numero_conselho"
              />
            </div>
            <div class="col-sm-3">
              <label class="form-label">Bairro</label>
              <input
                class="form-control"
                v-model="store.solicitacao.conselhoProfissional"
                type="text"
                name="numero_conselho"
              />
            </div>
            <div class="col-sm-3">
              <label class="form-label">Município</label>
              <input
                class="form-control"
                v-model="store.solicitacao.conselhoProfissional"
                type="text"
                name="numero_conselho"
              />
            </div>
          </div>
          <div class="row align-items-end mb-3">
            <div class="col-sm-9">
              <label class="form-label">Nome do Contato</label>
              <input
                class="form-control"
                v-model="store.solicitacao.nomeProfissional"
                type="text"
                name="nome_profissional"
              />
            </div>
            <div class="col-sm-3">
              <label class="form-label">Telefone Contato Origem</label>
              <input
                class="form-control"
                v-model="store.solicitacao.telefoneProfissional"
                type="tel"
                name="tel_profissional"
              />
            </div>
          </div>
        </template>

        <template
          v-else-if="storeAgendamento.solicitacao.idTipoTransferencia > 4"
        >
          <div class="row mb-3">
            <div class="col">
              <div class="mr-3 form-check form-check-inline">
                <input
                  class="form-check-input"
                  type="radio"
                  name="tipoUnidadeMandadoOutros"
                  value="1"
                  v-model="tipoUnidadeMandadoOutros"
                />
                <label class="form-check-label" for="perguntaMedico1"
                  >Unidade SUS</label
                >
              </div>
              <div class="form-check form-check-inline">
                <input
                  class="form-check-input"
                  type="radio"
                  name="tipoUnidadeMandadoOutros"
                  value="2"
                  v-model="tipoUnidadeMandadoOutros"
                />
                <label class="form-check-label" for="perguntaMedico2"
                  >Unidade Privada</label
                >
              </div>
              <div class="form-check form-check-inline">
                <input
                  class="form-check-input"
                  type="radio"
                  name="tipoUnidadeMandadoOutros"
                  value="3"
                  v-model="tipoUnidadeMandadoOutros"
                />
                <label class="form-check-label" for="perguntaMedico2"
                  >Domicílio</label
                >
              </div>
            </div>
          </div>

          <template v-if="tipoUnidadeMandadoOutros == '1'">
            <div class="row align-items-end mb-3">
              <div class="col-sm-12 mb-3">
                <label class="form-label">Unidade de Origem</label>
                <vue3-basic-autocomplete
                  v-if="baseStore.usuarioGestao"
                  v-model="unidadeSelecionadaOrigem"
                  :options="selects.Unidades"
                  trackby="NOME_FANTA"
                  none-find="sem resultados"
                  :input-class="
                    v.nome.$error ? 'form-control is-invalid' : 'form-control'
                  "
                  :minlength="3"
                  clear-btn
                  list-max-height="190"
                  :disabled="
                    storeAgendamento.solicitacao.idTipoTransferencia == 2
                  "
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

            <div class="row align-items-end mb-3">
              <div class="col-sm-4 mb-3">
                <label class="form-label">Enfermaria: </label>
                <input
                  type="text"
                  class="form-control"
                  v-model="
                    storeAgendamento.transfProcedHospitalar.enfermariaOrigem
                  "
                  id="enfermaria"
                />
              </div>
              <div class="col-sm-2 mb-3">
                <label class="form-label">Nº Leito</label>
                <input
                  type="text"
                  class="form-control"
                  v-model="storeAgendamento.transfProcedHospitalar.leitoOrigem"
                  id="numeroLeito"
                />
              </div>
            </div>
          </template>

          <div
            v-if="tipoUnidadeMandadoOutros == 'UNIPRIVADAS'"
            class="row align-items-end mb-3"
          >
            <div class="row align-items-end mb-3">
              <div class="col-sm-3 mb-3">
                <label class="form-label">Unidade de Origem</label>
              </div>
              <div class="col-sm-9 mb-3">
                <vue3-basic-autocomplete
                  v-if="baseStore.usuarioGestao"
                  v-model="unidadeSelecionadaOrigem"
                  :options="selects.Unidades"
                  trackby="NOME_FANTA"
                  none-find="sem resultados"
                  :input-class="
                    v.nome.$error ? 'form-control is-invalid' : 'form-control'
                  "
                  :minlength="3"
                  clear-btn
                  list-max-height="190"
                  :disabled="
                    storeAgendamento.solicitacao.idTipoTransferencia == 2
                  "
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

            <!-- FALTA -->
            <div class="col-sm-10 mb-3">
              <label class="form-label">Endereço</label>
              <input type="text" class="form-control" />
            </div>
            <div class="col-sm-5 mb-3">
              <label class="form-label">Bairro</label>
              <input type="text" class="form-control" />
            </div>
            <div class="col-sm-5 mb-3">
              <label class="form-label">Município</label>
              <input type="text" class="form-control" />
            </div>

            <div class="row align-items-end mb-3">
              <div class="col-sm-4 mb-3">
                <label class="form-label">Enfermaria: </label>
                <input
                  type="text"
                  class="form-control"
                  v-model="
                    storeAgendamento.transfProcedHospitalar.enfermariaOrigem
                  "
                  id="enfermaria"
                />
              </div>
              <div class="col-sm-2 mb-3">
                <label class="form-label">Nº Leito</label>
                <input
                  type="text"
                  class="form-control"
                  v-model="storeAgendamento.transfProcedHospitalar.leitoOrigem"
                  id="numeroLeito"
                />
              </div>
            </div>

            <div class="row align-items-end mb-3">
              <div class="col-sm-9">
                <label class="form-label">Médico Assistente</label>
                <input
                  class="form-control"
                  v-model="
                    storeAgendamento.transfProcedHospitalar
                      .medicoAssistenteOrigem
                  "
                  type="text"
                  name="nome_medico"
                />
              </div>
              <div class="col-sm-3">
                <label class="form-label">CRM</label>
                <input
                  class="form-control"
                  v-model="
                    storeAgendamento.transfProcedHospitalar.crmMedicoAsstOrigem
                  "
                  type="
                  text"
                  name="numero_conselho"
                />
              </div>
            </div>
            <div class="row align-items-end mb-3">
              <div class="col-sm-9">
                <label class="form-label">Nome do Contato</label>
                <input
                  class="form-control"
                  v-model="
                    storeAgendamento.transfProcedHospitalar.nomeContatoOrigem
                  "
                  type="text"
                  name="nome_profissional"
                />
              </div>
              <div class="col-sm-3">
                <label class="form-label">Telefone Contato Origem</label>
                <input
                  class="form-control"
                  v-model="
                    storeAgendamento.transfProcedHospitalar.telContatoOrigem
                  "
                  type="tel"
                  name="tel_profissional"
                />
              </div>
            </div>
          </div>

          <!-- FALTA -->
          <div
            v-if="tipoUnidadeMandadoOutros == 'DOMICILIO'"
            class="row align-items-end mb-3"
          >
            <div class="col-sm-10 mb-3">
              <label class="form-label">Endereço</label>
              <input type="text" class="form-control" />
            </div>
            <div class="col-sm-5 mb-3">
              <label class="form-label">Bairro</label>
              <input type="text" class="form-control" />
            </div>
            <div class="col-sm-5 mb-3">
              <label class="form-label">Município</label>
              <input type="text" class="form-control" />
            </div>
          </div>
        </template>

        <!-- FALTA -->
        <template v-else>
          <div class="row align-items-end mb-3">
            <div class="col-sm-6">
              <label class="form-label">Endereço</label>
              <input
                class="form-control"
                v-model="store.solicitacao.conselhoProfissional"
                type="text"
                name="numero_conselho"
              />
            </div>
            <div class="col-sm-3">
              <label class="form-label">Bairro</label>
              <input
                class="form-control"
                v-model="store.solicitacao.conselhoProfissional"
                type="text"
                name="numero_conselho"
              />
            </div>
            <div class="col-sm-3">
              <label class="form-label">Município</label>
              <input
                class="form-control"
                v-model="store.solicitacao.conselhoProfissional"
                type="text"
                name="numero_conselho"
              />
            </div>
          </div>
          <div class="row align-items-end mb-3">
            <div class="col-sm-9">
              <label class="form-label">Nome do Contato</label>
              <input
                class="form-control"
                v-model="store.solicitacao.nomeProfissional"
                type="text"
                name="nome_profissional"
              />
            </div>
            <div class="col-sm-3">
              <label class="form-label">Telefone Contato Origem</label>
              <input
                class="form-control"
                v-model="store.solicitacao.telefoneProfissional"
                type="tel"
                name="tel_profissional"
              />
            </div>
          </div>
        </template>
      </div>

      <div class="box-branco sombra borda">
        <h4 class="mb-3"><strong>Informações do Destino</strong></h4>
        <div class="row mb-3">
          <div class="col">
            <div class="mr-3 form-check form-check-inline">
              <input
                class="form-check-input"
                type="radio"
                name="tipoUnidade"
                value="UNISUS"
                v-model="tipoUnidade"
              />
              <label class="form-check-label" for="perguntaMedico1"
                >Unidade SUS</label
              >
            </div>
            <div class="form-check form-check-inline">
              <input
                class="form-check-input"
                type="radio"
                name="tipoUnidade"
                value="UNIPRIVADAS"
                v-model="tipoUnidade"
              />
              <label class="form-check-label" for="perguntaMedico2"
                >Unidade Privada</label
              >
            </div>
          </div>
        </div>

        <div v-if="tipoUnidade == 'UNISUS'" class="row align-items-end mb-3">
          <div class="col-sm-10 mb-3">
            <label class="form-label">Unidade de Destino</label>
            <vue3-basic-autocomplete
              v-if="baseStore.usuarioGestao"
              v-model="unidadeSelecionadaDestino"
              :options="selects.Unidades"
              trackby="NOME_FANTA"
              none-find="sem resultados"
              :input-class="
                v.nome.$error ? 'form-control is-invalid' : 'form-control'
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
        <div
          v-else-if="tipoUnidade == 'UNIPRIVADAS'"
          class="row align-items-end mb-3"
        >
          <div class="col-sm-10 mb-3">
            <label class="form-label">Unidade de Destino</label>
            <input type="text" class="form-control" />
          </div>
          <div class="col-sm-10 mb-3">
            <label class="form-label">Endereço</label>
            <input type="text" class="form-control" />
          </div>
          <div class="col-sm-5 mb-3">
            <label class="form-label">Bairro</label>
            <input type="text" class="form-control" />
          </div>
          <div class="col-sm-5 mb-3">
            <label class="form-label">Município</label>
            <input type="text" class="form-control" />
          </div>
        </div>

        <div class="row">
          <div class="col mb-3">
            <label
              for="tipoContato"
              class="form-label mb-3"
              style="margin-right: 10px"
              >Tipo Contato:
            </label>
            <div class="mr-3 form-check form-check-inline">
              <input
                class="form-check-input"
                type="radio"
                name="idTpCtt"
                value="SISREG"
                v-model="idTpCtt"
              />
              <label class="form-check-label" for="perguntaMedico1"
                >SISREG</label
              >
            </div>
            <div class="form-check form-check-inline">
              <input
                class="form-check-input"
                type="radio"
                name="idTpCtt"
                value="CONTATO"
                v-model="idTpCtt"
              />
              <label class="form-check-label" for="perguntaMedico2"
                >Contato</label
              >
            </div>
            <div class="form-check form-check-inline">
              <input
                class="form-check-input"
                type="radio"
                name="idTpCtt"
                value="SER"
                v-model="idTpCtt"
              />
              <label class="form-check-label" for="perguntaMedico2">SER</label>
            </div>
          </div>
        </div>

        <div v-if="idTpCtt == 'SISREG'" class="row align-items-end mb-3">
          <div class="col-md-2">
            <label class="form-label">Nº do Laudo</label>
            <input class="form-control" type="text" name="laudoSISREG" />
          </div>
        </div>

        <div v-else-if="idTpCtt == 'CONTATO'" class="row align-items-end mb-3">
          <div class="col-md-7">
            <label class="form-label">Nome do Contato:</label>
            <input class="form-control" type="text" name="laudoSISREG" />
          </div>
          <div class="col-md-3">
            <label class="form-label">Tel. Contato Destino:</label>
            <input class="form-control" type="text" name="laudoSISREG" />
          </div>
        </div>

        <div v-else-if="idTpCtt == 'SER'" class="row align-items-end mb-3">
          <div class="col-md-2">
            <label class="form-label">Nº do Laudo</label>
            <input class="form-control" type="text" name="laudoSER" />
          </div>
        </div>
      </div>

      <div class="box-branco sombra borda">
        <h4 class="mb-3"><strong>Observações</strong></h4>
        <textarea
          class="form-control"
          v-model="storeAgendamento.solicitacao.observacoes"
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
  </div>
</template>

<script setup>
import {
  computed,
  watch,
  ref,
  onMounted,
  reactive,
  watchEffect,
  nextTick,
} from "vue";
import { vMaska } from "maska";
import { useBaseStore } from "@/stores/base";
import { useSolicitacaoStore } from "@/stores/solicitacao";
import { useVuelidate } from "@vuelidate/core";
import { required, minLength, requiredIf } from "@vuelidate/validators";
import { useSolicitacaoAgendamentoStore } from "@/stores/agendamento/solicitacao";

const baseStore = useBaseStore();
const store = useSolicitacaoStore();
const storeAgendamento = useSolicitacaoAgendamentoStore();

const paciente = computed(() => store.paciente);
const solicitacao = computed(() => store.solicitacao);
const selects = computed(() => baseStore.selects);

const glasgowParams = computed(() => {
  return {
    motora: glasgow.value[0].idGlasgow,
    verbal: glasgow.value[1].idGlasgow,
    ocular: glasgow.value[2].idGlasgow,
  };
});

const hoje = computed(() => {
  return new Date().toISOString().split("T")[0];
});

// const amanha = computed(() => {
//   const amanha = new Date();
//   amanha.setDate(amanha.getDate() + 1);
//   return amanha.toISOString().split("T")[0];
// });

const possuiCPF = computed(() => {
  if (cpf.value == 1) return true;
  else return false;
});

const telefoneUnidadeSelecionada = ref("");
const incubadora = ref("");
const outros = ref("");
const bombaInfusao = ref("");
const unidadeSUS = ref("");
const unidadePrivada = ref("");
const idTpCtt = ref("");
const tipoUnidade = ref("");
const tipoUnidadeMandadoOutros = ref("UNISUS");
const tipoAmbulanciaSelecionada = ref("");
const dataSolicitacao = ref("");
const horaSolicitacao = ref("");
const cidSelecionado = ref("");
const unidadeSelecionada = ref({ NOME_FANTA: baseStore.usuario.unidade });
const unidadeSelecionadaOrigem = ref(baseStore.usuario.unidade);
const unidadeSelecionadaDestino = ref("");
const apUnidadeSelecionada = ref(baseStore.usuario.ap);
const medicoUnidade = ref(null);
const cpf = ref("1");
const menorUmAno = ref("");

onMounted(() => {
  storeAgendamento.getItensFormulario();
  if (!baseStore.usuarioGestao) {
    unidadeSelecionada.value.NOME_FANTA = baseStore.usuario.unidade;

    const initialUnidade = selects.value.Unidades.find(
      (unit) => unit.NOME_FANTA === unidadeSelecionada.value.NOME_FANTA
    );

    if (initialUnidade) {
      unidadeSelecionada.value = initialUnidade;
    }
  }
  dataSolicitacao.value = new Date().toISOString().split("T")[0];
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

watchEffect(() => {
  if (baseStore.usuarioGestao) {
    const selectedUnidade = selects.value.Unidades.find(
      (unit) => unit.NOME_FANTA === unidadeSelecionada.value.NOME_FANTA
    );

    if (selectedUnidade) {
      unidadeSelecionada.value = selectedUnidade;
    }
  }
});

store.solicitacao.glasgowValor = computed(() => {
  const value1 = parseInt(store.glasgow[2].idGlasgow) || "";
  const value2 = parseInt(store.glasgow[1].idGlasgow) || "";
  const value3 = parseInt(store.glasgow[0].idGlasgow) || "";

  return value1 + value2 + value3;
});

watch(
  () => store.solicitacao.glasgowValor,
  (newVal) => {
    if (newVal) {
      storeAgendamento.transfProcedHospitalar.glasglow = newVal;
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

const rulesPaciente = {
  nome: { required },
  sexo: { required },
  idade: { required },
  cpfPaciente: {},
  justificativa: { required: requiredIf(() => !possuiCPF.value) },
  iddMeses: { required: requiredIf(() => menorUmAno.value == 1) },
};

const rules = {
  nome: { required },
  sexo: { required },
  cpfPaciente: { required: requiredIf(() => possuiCPF.value) },
  justificativa: { required: requiredIf(() => !possuiCPF.value) },
  iddMeses: { required: requiredIf(() => menorUmAno.value == 1) },
};

const v = useVuelidate(rules, paciente);

const limparDadosPaciente = () => {
  storeAgendamento.paciente.idSMS = "";
  storeAgendamento.paciente.cpfPaciente = "";
  storeAgendamento.paciente.nome = "";
  storeAgendamento.paciente.sexo = "";
  storeAgendamento.paciente.idade = "";
  storeAgendamento.paciente.iddMeses = "";
};

const scrollToLabel = () => {
  const start = document.getElementById("start");
  if (start) {
    start.scrollIntoView({ behavior: "smooth" });
  }
};

const form = computed(() => ({
  solicitacao: solicitacao.value,
  paciente: paciente.value,
  // glasgow: glasgowParams.value,
  // horaSolicitacao: horaSolicitacao.value,
}));

const rulesForm = {
  solicitacao: rules,
  paciente: rulesPaciente,
  // glasgow: rulesGlasgow,
  // horaSolicitacao: { required, checkHour },
};

const vForm = useVuelidate(rulesForm, form);

const enviar = () => {
  // v.value.$touch();
  // if (v.value.$invalid) {
  //   console.log("inválido");
  //   scrollToLabel();
  // } else {
  //   let dados = {
  //     paciente: {
  //       ...store.paciente,
  //     },
  //     solicitacao: {
  //       ...store.solicitacao,
  //     },
  //     glasgow: {
  //       ...store.glasgow,
  //     },
  //   };
  //   dados.paciente.cpfPaciente = dados.paciente.cpfPaciente
  //     .replaceAll(".", "")
  //     .replaceAll("-", "");
  //   dados.solicitacao.dhSolicitacao = `${dataSolicitacao.value} ${horaSolicitacao.value}`;

  //   store.salvar(dados);
  // }
  let dados = {
    paciente: {
      ...storeAgendamento.paciente,
    },
    solicitacao: {
      ...storeAgendamento.solicitacao,
    },
    origem: {
      ...storeAgendamento.origem,
    },
    destino: {
      ...storeAgendamento.destino,
    },
    transfProcedHospitalar: {
      ...storeAgendamento.transfProcedHospitalar,
    },
    equipamento: {
      ...storeAgendamento.equipamento,
    },
  };
  dados.paciente.cpfPaciente = dados.paciente.cpfPaciente
    .replaceAll(".", "")
    .replaceAll("-", "");
  dados.solicitacao.dhDestino = `${dataSolicitacao.value} ${horaSolicitacao.value}`;
  dados.solicitacao.cnesSolicitante = unidadeSelecionada.value.COD_UB;
  dados.origem.cnesUnidadeOrigem = dados.origem.cnesUnidadeOrigem.COD_UB;
  dados.solicitacao.diagnostico = dados.solicitacao.diagnostico.cid;

  //   console.log(dados.origem);
  //   store.salvar(dados);
};

const selectedEquipamentos = ref([]);

const isSelected = (id) => selectedEquipamentos.value.includes(id);

const getEquipamento = (idOpEquipamento) => {
  let equip = storeAgendamento.equipamento.find(
    (equip) => equip.idOpEquipamento === idOpEquipamento
  );
  if (!equip) {
    equip = { idOpEquipamento, qtdBomba: "", descOutros: "" };
    storeAgendamento.addEquipamento(equip);
  }
  return equip;
};

watch(selectedEquipamentos, (newSelected, oldSelected) => {
  const added = newSelected.filter((id) => !oldSelected.includes(id));
  const removed = oldSelected.filter((id) => !newSelected.includes(id));

  added.forEach((id) => {
    storeAgendamento.addEquipamento({
      idOpEquipamento: id,
      qtdBomba: "",
      descOutros: "",
    });
  });

  removed.forEach((id) => {
    storeAgendamento.removeEquipamento(id);
  });
});
</script>

<style>
.titulo-externo {
  display: inline-block;
  color: #004980;
  margin-bottom: 20px;
}

.borda {
  border-radius: 10px;
}

.notificacao-container {
  width: 99%;
  max-width: 800px;
  margin: 0 auto;
  margin-top: 25px;
}

.notificacao-container h4 {
  color: #000;
  font-size: 18px;
  margin-bottom: 6px;
}

.box-item a {
  color: white;
}

.box-sistemas {
  align-items: center;
  justify-content: center;
  width: 100%;
  display: flex;
  flex-direction: column;
}

.box-sistemas-container {
  max-width: 864px;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 70px;
}

.icone {
  width: 80px;
  height: 80px;
}

.box-item {
  width: 100%;
  height: 90px;
  background: #004980;
  color: white;
  margin-right: 2px;
  margin-left: 2px;
  margin-top: 4px;
  cursor: pointer;
  padding: 5px;
  justify-content: center;
  align-items: center;
  text-align: center;
  border-radius: 1rem;
  gap: 4px;
  display: flex;
  flex-direction: column;
  -webkit-box-shadow: 15px 15px 15px 0px rgba(0, 0, 0, 0.2);
  -moz-box-shadow: 15px 15px 15px 0px rgba(0, 0, 0, 0.2);
  box-shadow: 15px 15px 15px 0px rgba(0, 0, 0, 0.2);
}

.box-item:hover {
  opacity: 0.8;
}

.box-item h4 {
  font-size: 22px;
  font-weight: bold;
  letter-spacing: 0.4px;
}

@media (max-width: 1380px) {
  .titulo-interno-principal {
    display: none;
  }
}

@media (min-width: 660px) {
  .box-item {
    width: 190px;
    height: 130px;
    padding: 5px 25px;
  }
}

@media (min-width: 700px) {
  .titulo-interno-principal {
    font-size: 50px;
  }
}
</style>