# MÓDULO 6: Interfaces interactivas con Framework VUE
María Teresa de la Fuente C.

## Ruta de repositorio: 
mt-dafonte/m6-abp5-recetas

# Actividad M6-ABP5_Manejo de rutas en VUE

---

## Descripción
**Recetario** es una plataforma web desarrollada con **Vue 3** y **Vite** que permite a los usuarios explorar, filtrar y acceder a recetas de manera dinámica sin recargar la página.  

El proyecto incluye navegación fluida entre secciones, rutas dinámicas para recetas individuales y perfiles de autores, y una interfaz moderna con cards responsivas y animaciones de transición entre vistas.

---

## Tecnologías
- Vue 3
- Vite
- Vue Router
- CSS/Bootstrap para estilos y diseño responsivo

---

## Estructura de Rutas

| Ruta | Componente | Descripción |
|------|------------|-------------|
| `/` | `Inicio.vue` | Página principal de bienvenida |
| `/inicio` | Redirecciona a `/` | Alias de inicio |
| `/recetas` | `Recetas.vue` | Muestra todas las recetas ordenadas alfabéticamente |
| `/categorias` | `Categorias.vue` | Vista principal de categorías, con rutas anidadas: |
| `/categorias/aperitivos` | `Aperitivos.vue` | Recetas filtradas por aperitivos |
| `/categorias/entradas` | `Entradas.vue` | Recetas filtradas por entradas |
| `/categorias/fondos` | `Fondos.vue` | Recetas filtradas por fondos |
| `/categorias/picoteos` | `Picoteos.vue` | Recetas filtradas por picoteos |
| `/categorias/postres` | `Postres.vue` | Recetas filtradas por postres |
| `/categorias/sopas` | `Sopas.vue` | Recetas filtradas por sopas |
| `/receta/:id` | `DetalleReceta.vue` | Vista dinámica de receta individual según el ID |
| `/autor/:nombreAutor` | `PerfilAutor.vue` | Perfil dinámico de autor mostrando sus recetas |

---

## Componentes Clave

### `Navbar.vue`
- Implementa la navegación principal con `<router-link>`.
- Incluye enlaces a Inicio, Categorías, Recetas y Autor.

### `Recetas.vue`
- Lista todas las recetas en cards responsivas.
- Ordena las recetas alfabéticamente.
- Cada card incluye un botón que dirige a `/receta/:id`.

### `DetalleReceta.vue`
- Muestra detalle completo de la receta seleccionada.
- Incluye imagen, descripción, ingredientes, instrucciones, categoría y autor.
- Botón "Volver" para regresar a la página anterior.

### `PerfilAutor.vue`
- Lista autores y sus recetas.
- Cada autor tiene un listado de recetas con enlaces a `DetalleReceta.vue`.

### Categorías (`Aperitivos.vue`, `Entradas.vue`, `Fondos.vue`, `Picoteos.vue`, `Postres.vue`, `Sopas.vue`)
- Cada componente muestra recetas filtradas según la categoría.
- Diseño responsivo con cards y botones para ver receta.

---

## Instalación y Uso



1. Clonar el repositorio y entrar al proyecto:

```
git clone <url-del-repositorio>
cd m6-abp5-recetas
```

2. Instalar dependencias
```
npm install
```

3. Ejecutar proyecto en modo desarrollo:
```
npm run dev
```

4. Abrir en el navegador:
```
http://localhost:5173
```


## Funcionalidades Destacadas

- **Rutas dinámicas:** `/receta/:id` y `/autor/:nombreAutor`.
- **Rutas anidadas:** en `/categorias` para subcategorías de recetas.
- **Navegación SPA:** sin recargar la página, usando **Vue Router**.
- **Animaciones:** transición suave entre vistas con `<transition>`.
- **Diseño responsivo:** cards adaptables a distintos tamaños de pantalla.
- **Filtrado de recetas:** por categoría y por autor.

---

## Datos de Recetas

Las recetas se almacenan en `data/recetas.js`.

Cada receta incluye:

- `id`
- `nombre`
- `descripcion`
- `ingredientes` (array)
- `instrucciones`
- `imagen` (archivo en `assets/`)
- `categoria`
- `autor`

---

## Estructura de Carpetas

```
src/
├─ assets/          # Imágenes de recetas
├─ components/      # Componentes reutilizables (Navbar)
├─ data/            # Datos de recetas
├─ views/           # Vistas principales y categorías
│  ├─ categorias/   # Subcategorías de recetas
│  ├─ Recetas.vue
│  ├─ DetalleReceta.vue
│  ├─ Inicio.vue
│  └─ PerfilAutor.vue
├─ router/          # Configuración de Vue Router
└─ App.vue
```

## Estilo de Código

- **Uso de Flexbox** para contenedores de cards.
- **Cards** con sombras, bordes redondeados y botones estilizados.
- **Animación de fade** al cambiar rutas.
- **Navbar** con enlaces activos destacados.