import { createRouter, createWebHistory } from 'vue-router'

// Importar vistas
import Inicio from '../views/Inicio.vue'
import Categorias from '../views/Categorias.vue'
import Recetas from '../views/Recetas.vue'
import Aperitivos from '../views/categorias/Aperitivos.vue'
import Entradas from '../views/categorias/Entradas.vue'
import Fondos from '../views/categorias/Fondos.vue'
import Picoteos from '../views/categorias/Picoteos.vue'
import Postres from '../views/categorias/Postres.vue'
import Sopas from '../views/categorias/Sopas.vue'
import DetalleRecetas from '../views/DetalleReceta.vue'
import Autor from '../views/PerfilAutor.vue'

const routes = [
  {
    path: '/',
    name: 'Inicio',
    component: Inicio
  },
  {
    path: '/inicio',
    redirect: '/'
  },
   {
    path: '/recetas',
    name: 'Recetas',
    component: Recetas,
  },
  {
    path: '/categorias',
    name: 'Categorias',
    component: Categorias,
    children: [
      {
        path: 'aperitivos',
        name: 'Aperitivos',
        component: Aperitivos
      },
      {
        path: 'entradas',
        name: 'Entradas',
        component: Entradas
      },
      {
        path: 'fondos',
        name: 'Fondos',
        component: Fondos
      },
      {
        path: 'picoteos',
        name: 'Picoteos',
        component: Picoteos
      },
      {
        path: 'postres',
        name: 'Postres',
        component: Postres
      },
      {
        path: 'sopas',
        name: 'Sopas',
        component: Sopas
      }
    ]
  },
  {
    path: '/receta/:id',
    name: 'DetalleRecetas',
    component: DetalleRecetas,
    props: true
  },
  {
    path: '/autor/:nombreAutor',
    name: 'Autor',
    component: Autor,
    props: true
  }
]


const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
