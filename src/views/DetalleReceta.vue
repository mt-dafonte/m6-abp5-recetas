<script>
import { recetas } from '../data/recetas.js'

export default {
  name: 'DetalleReceta',
  props: ['id'],
  methods: {
    getImageUrl(nombreArchivo) {
      return new URL(`../assets/${nombreArchivo}`, import.meta.url).href
    },
    volver() {
      this.$router.back()
    }
  },
  computed: {
    receta() {
      return recetas.find(r => r.id === Number(this.id))
    }
  }
}
</script>

<template>
  <div v-if="receta" class="detalle-container mt-5">

    <div class="detalle-card">
      <!-- Imagen -->
      <div class="detalle-img-wrapper">
        <img
          :src="getImageUrl(receta.imagen)"
          :alt="receta.nombre"
          class="detalle-imagen"
        />
      </div>

      <!-- Información -->
      <div class="detalle-info">
        <h1>{{ receta.nombre }}</h1>

        <p><strong>Descripción:</strong> {{ receta.descripcion }}</p>

        <p><strong>Ingredientes:</strong></p>
        <ul>
          <li
            v-for="(ingrediente, index) in receta.ingredientes"
            :key="index"
          >
            {{ ingrediente }}
          </li>
        </ul>

        <p><strong>Instrucciones:</strong> {{ receta.instrucciones }}</p>
        <p><strong>Categoría:</strong> {{ receta.categoria }}</p>
        <p><strong>Autor:</strong> {{ receta.autor }}</p>
      </div>

      <button class="btn-volver" @click="volver">← Volver</button>
    </div>

    

  </div>

  

  <div v-else>
    <p>No se encontró la receta solicitada.</p>
  </div>
</template>

<style scoped>
/* Contenedor general */
.detalle-container {
  display: flex;
  justify-content: center;
  padding: 20px;
}

/* Card blanco */
.detalle-card {
  position: relative; /* 🔴 necesario para posicionar el botón */
  display: flex;
  gap: 20px;
  background: white;
  padding: 20px;
  border-radius: 10px;
  max-width: 900px;
  width: 100%;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
  flex-direction: row;
}

/* Botón en esquina inferior derecha */
.btn-volver {
  position: absolute;
  bottom: 20px;
  right: 20px;
  background: #eee;
  border: none;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 15px;
  transition: background 0.2s;
}

.btn-volver:hover {
  background: #dcdcdc;
}

/* Imagen */
.detalle-img-wrapper {
  flex: 1;
  display: flex;
  justify-content: center;
}

.detalle-imagen {
  width: 100%;
  max-width: 350px;
  border-radius: 10px;
  object-fit: cover;
}

/* Información */
.detalle-info {
  flex: 2;
}

/* Mobile */
@media (max-width: 768px) {
  .detalle-card {
    flex-direction: column;
    text-align: center;
  }

  .detalle-info {
    text-align: left;
  }
}
</style>