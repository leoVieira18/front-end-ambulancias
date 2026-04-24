import { ref, computed, unref } from "vue";

export function useFilters(dados, options = {}) {
  
  const getList = () => {
    const unwrapped = unref(dados);
    if (options.listAccessor) return options.listAccessor(unwrapped) || [];
    // Log para depuração
   
    const result = Array.isArray(unwrapped) ? unwrapped : (unwrapped?.Lista ||unwrapped?.content || []);

    return result;
  };

  const getStatus = (item) => {
    if (options.statusAccessor) return options.statusAccessor(item);
    return item?.status_sol?.cod;
  };

  const filterStatus = ref(null);
  const filterFinalizados = ref(false);
  const emRegulacaoActive = ref(false);
  const canceladoActive = ref(false);
  const finalizadoActive = ref(false);
  const andamentoActive = ref(true);
  const searchQuery = ref("");

  const countCancelados = computed(
    () => getList().filter((item) => getStatus(item) == "0").length
  );
  const countEmRegulacao = computed(
    () => getList().filter((item) => getStatus(item) == "8").length
  );
  const countFinalizados = computed(
    () =>
      getList().filter(
        (item) => getStatus(item) == "7" || getStatus(item) == "9"
      ).length
  );
  const countAndamento = computed(
    () =>
        getList().filter(
        (item) => getStatus(item) != "7" && 
        getStatus(item) != "8" && 
        getStatus(item) != "9" && 
        getStatus(item) != "0"
      ).length
  );

  const filteredDados = computed(() => {
    let filteredData = getList();

    if (filterStatus.value == "8") {
      filteredData = filteredData.filter((item) => getStatus(item) == "8");
    } else if (filterStatus.value === 0) {
      filteredData = filteredData.filter((item) => getStatus(item) == "0");
    } else if (filterFinalizados.value === true) {
      filteredData = filteredData.filter((item) =>
        [7, 9, 10].includes(Number(getStatus(item)))
      );
    } else {
      filteredData = filteredData.filter(
        (item) => ![0, 7, 8, 9, 10].includes(Number(getStatus(item)))
      );
    }

    if (searchQuery.value) {
      const searchValue = searchQuery.value.toUpperCase();
      return filteredData.filter((item) => {
        const pacienteNome = item.paciente?.nome?.toUpperCase() || "";
        return pacienteNome.includes(searchValue);
      });
    }

    return filteredData;
  });

  const toggleFilterFinalizados = () => {
    emRegulacaoActive.value = false;
    canceladoActive.value = false;
    andamentoActive.value = false;
    filterFinalizados.value = !filterFinalizados.value;
    finalizadoActive.value = !finalizadoActive.value;
    filterStatus.value = null;
  };

  const toggleAndamento = (status) => {  
    filterStatus.value = null;
    emRegulacaoActive.value = false;
    canceladoActive.value = false;
    filterFinalizados.value = false;
    finalizadoActive.value = false;
    andamentoActive.value = !andamentoActive.value;
   };
  const toggleFilterStatus = (status) => {
    filterStatus.value = filterStatus.value === status ? null : status;

    filterFinalizados.value = false;
    emRegulacaoActive.value = false;
    canceladoActive.value = false;
    andamentoActive.value = false;
    finalizadoActive.value = false;

    if (filterStatus.value === 8) {
      emRegulacaoActive.value = true;
    } else if (filterStatus.value === 0) {
      canceladoActive.value = true;
    }
  };

  return {
    filterStatus,
    filterFinalizados,
    emRegulacaoActive,
    canceladoActive,
    finalizadoActive,
    andamentoActive,
    searchQuery,
    countCancelados,
    countEmRegulacao,
    countFinalizados,
    countAndamento,
    filteredDados,
    toggleAndamento,
    toggleFilterFinalizados,
    toggleFilterStatus,
  };
}