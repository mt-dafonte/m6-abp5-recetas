<script>
import { recetas } from '../data/recetas.js';

export default {
  name: 'Autores',

  data() {
    return {
      nombreAutor: '',
      recetasAutor: []
    };
  },

  computed: {
    autores() {
      const nombres = [...new Set(recetas.map(r => r.autor))];
      return nombres.map(nombre => ({
        nombre,
        recetas: recetas.filter(r => r.autor === nombre)
      }));
    }
  },

  methods: {
    filtrarPorAutor() {
      this.recetasAutor = recetas.filter(r =>
        r.autor.toLowerCase() === this.nombreAutor.toLowerCase()
      );
    }
  }
};
</script>


<template>
  <div class="container d-flex justify-content-center align-items-center" style="min-height: 100vh;">
    <div class="card shadow p-4" style="max-width: 600px; width: 100%;">
      <div class="card-body text-center">

        <h1 class="mr-dafoe-regular mb-3">Recetario</h1>

        <div v-for="autor in autores" :key="autor.nombre" class="card-body card-autor mb-4">
          <h4 class="mb-4">Recetas de {{ autor.nombre }}</h4>

          <ul class="mt-3" style="list-style: none;">

            <li v-for="receta in autor.recetas" :key="receta.id" class="py-1">

              <router-link :to="`/receta/${receta.id}`" class="text-decoration-none">
                {{ receta.nombre }} [{{ receta.id }}]
              </router-link>

            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.list-group-item {
  font-size: 1rem;
}

.card {
  background-color: rgb(238, 201, 207)
}

.card-autor {
  border: 1px solid rgb(63, 35, 0);
  color: rgb(63, 35, 0);
}
</style>