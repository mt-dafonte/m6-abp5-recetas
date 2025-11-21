<script>
export default {
    name: 'Navbar'
}
</script>

<template>
    <nav class="navbar navbar-expand-lg navbar-light">
        <div class="container-fluid">
 
            <router-link class="navbar-brand mr-dafoe-regular" to="/">Recetario</router-link>

            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
                aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav">

                    <li class="nav-item">
                        <router-link class="nav-link" exact-active-class="active" to="/">
                            Inicio
                        </router-link>
                    </li>

                    <li class="nav-item">
                        <router-link class="nav-link" exact-active-class="active" to="/categorias">
                            Categorías
                        </router-link>
                    </li>

                    <li class="nav-item">
                        <router-link class="nav-link" exact-active-class="active" to="/recetas">
                            Recetas
                        </router-link>
                    </li>

                    <li class="nav-item">
                        <router-link class="nav-link" exact-active-class="active" :to="'/autor/mteresa'">
                            Autor
                        </router-link>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
</template>

<style scoped>
.navbar {
    background-color: rgb(238, 201, 207);
}
</style>
