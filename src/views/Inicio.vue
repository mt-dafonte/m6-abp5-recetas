<script>
export default {
    name: 'Inicio'
}
</script>

<template>
    <div class="container d-flex justify-content-center align-items-center" style="min-height: 100vh;">
        <div class="card shadow-sm" style="max-width: 500px; width: 100%;">
            <div class="card-body text-center">
                <h1 class="mr-dafoe-regular mb-3">Recetario</h1>
                <h5 class="mb-2">Sorpréndete con ideas simples y sabrosas</h5>
                <p class="mb-1">Explora preparaciones para todos los gustos y ocasiones</p>
                
                <router-link to="/recetas" class="btn btn-danger mt-4">
                    Ver recetas
                </router-link>
                
            </div>
        </div>
    </div>
</template>

<style scoped>
.card {
    background-color: rgb(238, 201, 207)
}
</style>