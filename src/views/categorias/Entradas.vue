<script>
import { recetas } from '../../data/recetas.js'

export default {
  name: 'Entradas',
  methods: {
    getImageUrl(nombreArchivo) {
      return new URL(`../../assets/${nombreArchivo}`, import.meta.url).href
    }
  },
  computed: {
    entradas() {
      return recetas.filter(r => r.categoria === 'entradas')
    }
  }
}
</script>

<template>
  <div>
    <h2>Entradas</h2>

    <div v-if="entradas.length === 0" class="card no-recipes-card text-center">
      <h3>No hay recetas de esta categoría</h3>
      <p>¡Sé el primero en subir una receta de entrada!</p>
    </div>

    <div v-else class="cards-container">
      <div v-for="receta in entradas" :key="receta.id" class="card mb-4">
        <img :src="getImageUrl(receta.imagen)" :alt="receta.nombre" class="card-image" />
        <h3>{{ receta.nombre }}</h3>
        <p>{{ receta.descripcion }}</p>
        <router-link :to="`/receta/${receta.id}`" class="btn">Ver Receta</router-link>
      </div>
    </div>
  </div>
</template>


