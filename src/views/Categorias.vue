<script>
export default {
    name: 'Categorias'
}
</script>

<template>
    <div class="container d-flex justify-content-center align-items-center mt-4" style="min-height: 100vh;">
        <div class="card shadow-sm" style="max-width: 500px; width: 100%;">
            <div class="card-body text-center">
                <h1 class="mr-dafoe-regular mb-3">Recetario</h1>
                <h5 class="mb-1">Categorías</h5>
                <p class="mb-0">Explora preparaciones para todos los gustos y ocasiones</p>
            </div>

            <div class="container mt-4">
                <div class="row g-3">

                    <div class="col-6">
                        <router-link to="/categorias/aperitivos"
                            class="btn btn-categoria w-100">Aperitivos</router-link>
                    </div>

                    <div class="col-6">
                        <router-link to="/categorias/picoteos" class="btn btn-categoria w-100">Picoteos</router-link>
                    </div>


                    <div class="col-6">
                        <router-link to="/categorias/entradas" class="btn btn-categoria w-100">Entradas</router-link>
                    </div>

                    <div class="col-6">
                        <router-link to="/categorias/sopas" class="btn btn-categoria w-100">Sopas</router-link>
                    </div>

                    <div class="col-6">
                        <router-link to="/categorias/fondos" class="btn btn-categoria w-100">Fondos</router-link>
                    </div>

                    <div class="col-6">
                        <router-link to="/categorias/postres" class="btn btn-categoria w-100">Postres</router-link>
                    </div>



                </div>

                <!-- AQUI SE CARGAN LOS HIJOS -->
                <div class="p-3">
                    <router-view />
                </div>

            </div>
        </div>
    </div>
</template>

<style scoped>
.card {
    background-color: rgb(238, 201, 207)
}

.btn-categoria {
    background-color: rgb(238, 201, 207);
    border: 1px solid rgb(63, 35, 0);
    color: rgb(63, 35, 0);
    font-weight: 400;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: all 0.3s ease;
    height: 5rem
}

.btn-categoria:hover {
    background-color: rgb(220, 53, 69);
    border-color: rgb(220, 53, 69);
    color: white !important;
    font-weight: 500;
}
</style>
