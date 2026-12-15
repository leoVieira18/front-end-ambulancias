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

  const normalizeText = (value) =>
    String(value ?? "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toUpperCase();

  const filteredDados = computed(() => {
    const allItems = getList();
    const trimmedSearch = String(searchQuery.value || "").trim();

    if (trimmedSearch !== "") {
      const searchValue = normalizeText(trimmedSearch);
      return allItems.filter((item) => {
        const camposBusca = [
          item.paciente?.nome,
          item.unidade_solicitante?.NOME_FANTA,
          item.regulacao?.unidade_executante?.NOME_FANTA,
        ];
        return camposBusca.some((campo) =>
          normalizeText(campo).includes(searchValue)
        );
      });
    }

    if (filterStatus.value == "8") {
      return allItems.filter((item) => getStatus(item) == "8");
    } else if (filterStatus.value === 0) {
      return allItems.filter((item) => getStatus(item) == "0");
    } else if (filterFinalizados.value === true) {
      return allItems.filter((item) =>
        [7, 9, 10].includes(Number(getStatus(item)))
      );
    }

    return allItems.filter(
      (item) => ![0, 7, 8, 9, 10].includes(Number(getStatus(item)))
    );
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