<script>
import { recetas } from '../data/recetas.js'

export default {
    name: 'Recetas',
    methods: {
        getImageUrl(nombreArchivo) {
            return new URL(`../assets/${nombreArchivo}`, import.meta.url).href
        }
    },
    computed: {
        todasRecetas() {
            // Ordenar alfabéticamente por nombre
            return [...recetas].sort((a, b) => a.nombre.localeCompare(b.nombre))
        }
    }
}
</script>

<template>
    <div>
        <div class="card-body text-center card-todas">
            <h1 class="mr-dafoe-regular mb-3">Recetario</h1>
            <h3 class="mb-1">Todas las Recetas</h3>
            <p class="mb-0">Explora preparaciones para todos los gustos y ocasiones</p>

            <h2 class="mb-4"></h2>

            <div v-if="todasRecetas.length === 0" class="card no-recipes-card text-center">
                <h3>No hay recetas disponibles</h3>
                <p>¡Sé el primero en subir una receta!</p>
            </div>

            <div v-else class="cards-container">
                <div v-for="receta in todasRecetas" :key="receta.id" class="card mb-4">
                    <img :src="getImageUrl(receta.imagen)" :alt="receta.nombre" class="card-image" />
                    <h3>{{ receta.nombre }}</h3>
                    <p>{{ receta.descripcion }}</p>
                    <router-link :to="`/receta/${receta.id}`" class="btn">Ver Receta</router-link>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.card-todas {
    background-color: rgb(238, 201, 207)
}


/* Contenedor de cards en filas y columnas responsivas */
.cards-container {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    justify-content: start;
}

/* Card */
.card {
    background-color: white;
    border-radius: 10px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
    padding: 15px;
    flex: 1 1 250px;
    /* ancho base de 250px, flexible */
    max-width: 300px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
}

.card-image {
    width: 100%;
    height: 180px;
    object-fit: cover;
    border-radius: 8px;
    margin-bottom: 10px;
}

/* Botón */
.btn {
    margin-top: auto;
    background-color: #8B4513;
    color: white;
    padding: 8px 14px;
    border-radius: 6px;
    text-decoration: none;
    transition: background 0.2s;
}

.btn:hover {
    background-color: #a0522d;
}

/* Mensaje cuando no hay recetas */
.no-recipes-card {
    background-color: #f9f9f9;
    padding: 20px;
    border-radius: 10px;
}
</style>