<template>
  <div v-if="pagination && pagination.total > 0" class="d-flex flex-column align-items-center my-3">
    <small class="text-muted mb-2">
      Mostrando {{ pagination.from || 0 }} a {{ pagination.to || 0 }} de {{ pagination.total }} registros
      (Página {{ pagination.current_page }} de {{ pagination.last_page }})
    </small>

    <nav v-if="pagination.last_page > 1" aria-label="Navegação de páginas">
      <ul class="pagination justify-content-center mb-0">
      
      <!-- Botão Voltar para o Início (Opcional, bom para muitas páginas) -->
      <li class="page-item" :class="{ disabled: pagination.current_page === 1 }">
        <button class="page-link" @click="changePage(1)" type="button" title="Primeira Página">
          &laquo;
        </button>
      </li>

      <!-- Botão Anterior -->
      <li class="page-item" :class="{ disabled: pagination.current_page === 1 }">
        <button class="page-link" @click="changePage(pagination.current_page - 1)" type="button">
          Anterior
        </button>
      </li>

      <!-- Números das Páginas Dinâmicos -->
      <li 
        v-for="(page, index) in pagesToShow" 
        :key="`page-${index}-${page}`" 
        class="page-item" 
        :class="{ active: pagination.current_page === page, disabled: page === '...' }"
      >
        <button 
          class="page-link" 
          @click="page !== '...' && changePage(page)" 
          type="button"
        >
          {{ page }}
        </button>
      </li>

      <!-- Botão Próximo -->
      <li class="page-item" :class="{ disabled: pagination.current_page === pagination.last_page }">
        <button class="page-link" @click="changePage(pagination.current_page + 1)" type="button">
          Próximo
        </button>
      </li>

      <!-- Botão Ir para o Final -->
      <li class="page-item" :class="{ disabled: pagination.current_page === pagination.last_page }">
        <button class="page-link" @click="changePage(pagination.last_page)" type="button" title="Última Página">
          &raquo;
        </button>
      </li>

      </ul>
    </nav>
  </div>
</template>

<script setup>
import { computed } from 'vue';

// Recebe o objeto completo que o ->paginate() do Laravel gerou
const props = defineProps({
  pagination: {
    type: Object,
    required: true,
    default: () => ({
      current_page: 1,
      last_page: 1,
      total: 0
    })
  },
  offset: {
    type: Number,
    default: 3 // Quantidade de páginas para mostrar antes/depois da atual
  },
  fetchAction: {
    type: Function,
    required: true
  },
  paramFilter: {
    type: Object,
    default: () => ({})
  }
});


const changePage = (page) => {
  if (
    props.pagination &&
    page >= 1 &&
    page <= props.pagination.last_page &&
    page !== props.pagination.current_page
  ) {
    props.fetchAction({
      ...props.paramFilter,
      page,
    });
  }
};

// Lógica inteligente para não quebrar o layout se houverem dezenas de páginas (Ex: 1 2 ... 7 8 9 ... 50)
const pagesToShow = computed(() => {
  const current = props.pagination.current_page;
  const last = props.pagination.last_page;
  const offset = props.offset;
  
  let pages = [];

  for (let i = 1; i <= last; i++) {
    if (
      i === 1 || // Sempre mostra a primeira
      i === last || // Sempre mostra a última
      (i >= current - offset && i <= current + offset) // Mostra o intervalo ao redor da atual
    ) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== '...') {
      pages.push('...');
    }
  }
  return pages;
});
</script>