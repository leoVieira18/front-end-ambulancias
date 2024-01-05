<template>
    <footer class="footer">
        <h5>&copy; Secretaria Municipal de Saúde do Rio de Janeiro, {{ ano }}</h5>
    </footer>
</template>

<script>
export default {
    data() {
        return {
            ano: new Date().getFullYear()
        }
    }
}
</script>

<style>
.footer {
    background-color: #004a80;
    padding: 6px;
    color: #e8e8e8;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 2rem;
}

footer h5 {
    font-size: 0.8rem;
}
</style>

