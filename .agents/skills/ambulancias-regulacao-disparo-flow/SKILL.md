---
name: ambulancias-regulacao-disparo-flow
description: >-
  Regras de negócio do ciclo de vida da solicitação (statusSolicitacao 0 a 9),
  regulação médica, disparo de frota, controle de tempos e integrações de mapas
  (Google Maps e Leaflet/OpenRouteService). Use esta skill ao modificar fluxos de
  solicitação, modais de regulação, disparo de ambulâncias, cálculo de rotas ou
  timelines.
---

# Fluxo de Regulação, Disparo, Tempos e Mapas — Front-end Ambulâncias

## 1. Máquina de Estados da Solicitação (`statusSolicitacao` / `status_sol.cod`)

Toda solicitação (Vaga Zero ou Agendamento) transita pelos seguintes códigos de status:

| Código | Status | Etapa / Ação Correspondente |
| :-: | :--- | :--- |
| **`0`** | Cancelado | Cancelada via `POST solicitacao/setCancelar` ou `solicitacao/agendamento/setCancelar`. |
| **`1`** | Aguardando Regulação / Liberação | Criada pela unidade solicitante; aguarda avaliação do médico regulador. |
| **`8`** | Em Regulação | Bloqueada para análise por um médico regulador (`POST regulacao/setEmRegulacao`). Pode ser destravada em `/cadastro/desbloquear` (`POST regulacao/desbloquear`). |
| **`2`** | Aguardando Disparo de Ambulância | Regulação autorizada (`POST regulacao/setRegulacao`); aguarda a Central vincular ambulância/equipe em `/autorizar`. |
| **`3`** | A Caminho da Solicitante | Ambulância disparada (`POST disparo/inserir`). Próximo passo em `Tempos.vue`: registrar **Chegada à Solicitante** (`idEtapa: 1`). |
| **`4`** | Parada na Solicitante | Chegada à solicitante registrada. Próximo passo: registrar **Saída da Solicitante** (`idEtapa: 2`). |
| **`5`** | A Caminho da Executante (Destino) | Saída da solicitante registrada. Próximo passo: registrar **Chegada ao Destino** (`idEtapa: 3`). |
| **`6`** | Parada na Executante (Destino) | Chegada ao destino registrada. Próximo passo: registrar **Saída do Destino** (`idEtapa: 4`). |
| **`7`** | Finalizado | Ciclo completo após `idEtapa: 4` (ou finalização direta em `idEtapa: 2` quando aplicável). |
| **`9`** | Ambulância Própria | Transporte realizado com recurso próprio da unidade. |

---

## 2. Regras Clínicas e Filtros Condicionais

1. **Filtro de Tipo de Ambulância por Sexo e Idade** (`modalRegular.vue` / `VagaZero.vue`):
   - **Masculino (`sexo == "1"`)**: `>= 15` anos permite Básica/UTI (`slice(0, 2)`); `< 15` anos inclui Pediátrica/Neonatal (`slice(0, 3)`).
   - **Feminino (`sexo == "2"`)**:
     - `>= 15` anos: Básica, UTI e **Cegonha** (`[0, 1, 3]`).
     - `12 a 14` anos: Básica, UTI, Pediátrica e Cegonha (`[0, 1, 2, 3]`).
     - `< 12` anos: Básica, UTI e Pediátrica (`[0, 1, 2]`).
2. **Protocolo Cegonha Carioca**:
   - Quando o tipo de ambulância é Cegonha (`id == 4` ou `tipo == 'CEGONHA'`), tornam-se obrigatórios os campos de **Unidade de Referência Cegonha Carioca** e **Idade Gestacional**.
3. **Paciente Menor de 1 Ano**:
   - Quando `idade == 0`, o campo `iddMeses` (idade em meses, de 1 a 11) torna-se obrigatório.

---

## 3. Integrações de Mapas e Cálculo de Rotas

O sistema utiliza **duas bibliotecas de mapas distintas** conforme o módulo:

### A. Google Maps no Modal de Regulação (`src/components/modals/modalRegular.vue`)
- **Biblioteca**: `vue3-google-map` (`<GoogleMap>`, `<Marker>`) + `window.google.maps.DirectionsService`, `DirectionsRenderer` e `TrafficLayer`.
- **Configuração**: Usa a chave `import.meta.env.VITE_GMAPS_API_KEY`.
- **Funcionamento**: Ao abrir uma solicitação ou selecionar uma nova `unidadeSelecionada` (Unidade Executante), traça a rota `DRIVING` a partir de `unidade_solicitante` (`LAT`, `LNG`) até a `unidade_executante` (`LAT`, `LNG`), exibindo camada de trânsito em tempo real.

### B. Leaflet + OpenRouteService nos Modais de Disparo (`Disparar.vue` e `DispararAgendamento.vue`)
- **Biblioteca**: `@vue-leaflet/vue-leaflet` (`LMap`, `LTileLayer`, `LMarker`, `LPolyline`, `LPopup`, `LIcon`).
- **Roteirização**: Consulta `GET https://api.openrouteservice.org/v2/directions/driving-car` passando as coordenadas da base da equipe selecionada e da unidade solicitante/executante.
- **Cálculo de Tempo Estimado (HEC)**: Converte `summary.duration` (segundos) para minutos (`tempoEstimado`), que é salvo no disparo (`POST disparo/inserir`) e usado na aba **Tempos** e na **Timeline** (`moment(dataHora).add(tempoEstimado, 'minute')`) para monitorar atrasos.

---

## 4. Montagem Diária de Equipes e Disparo
- Antes que uma ambulância apareça disponível no modal `Disparar.vue` (`disparoStore.getListaEquipes`), ela precisa estar ativa e ter sua equipe montada no dia em [`src/components/cadastro/ambulancia/AtualizacaoDiaria.vue`](../../../src/components/cadastro/ambulancia/AtualizacaoDiaria.vue) (`POST equipe/setEquipe`).
- **Composição de Equipe por Tipo de Ambulância**:
  - **Básica (`idTipoAmbulancia == 1`)**: Motorista (`idOpcaoCargo == 1`) + Técnico de Enfermagem (`4`).
  - **UTI / Pediátrica (`2` ou `3`)**: Motorista (`1`) + Médico (`2`) + Enfermeiro (`3`).
  - **Cegonha (`4`)**: Motorista (`1`) + Enfermeiro (`3`) + Técnico de Enfermagem (`4`).
