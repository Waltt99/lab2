# Proyecto: Página Interactiva con JavaScript
## Walter Alexander Ramirez Benitez 
## SMSS082124

## Tabla de selectores utilizados

| Tipo de selector     | Elemento afectado | Descripción de la tarea que realiza el elemento |
|-----------------------|------------------|------------------------------------------------|
| `getElementById()`   | `h2` con id="titulo" | Cambia el texto del título según el nombre escrito por el usuario. |
| `getElementsByClassName()`| Párrafos con clase `"texto"` | Cambia el color del texto de todos los párrafos simultáneamente. |
| `getElementsByTagName()`| Etiqueta `<img>` | Muestra u oculta la imagen al hacer clic en el botón correspondiente. |
| `querySelector()`    | Imagen con id `"imagen"` | Aplica una rotación y un pequeño aumento al hacer clic sobre la imagen. |
| `querySelectorAll()` | Todos los botones `<button>` | Cambia el color de fondo de los botones al pasar el cursor. |

---

## Preguntas

### 1️ ¿Cuál es la ventaja de utilizar `getElementById` frente al `querySelector`?

**Ventaja:**  
`getElementById` es más **rápido y directo** cuando solo se necesita acceder a **un elemento único** por su ID.  
Además, no requiere el uso de selectores CSS (solo se pasa el nombre del id).  
Ejemplo:  
```js
document.getElementById("titulo");
```

Mientras que `querySelector` usa un formato de **selector CSS**, lo que lo hace más **flexible**, pero ligeramente más lento.  
Ejemplo:  
```js
document.querySelector("#titulo");
```

---

### 2️ ¿En qué situación es preferible usar `querySelectorAll` en lugar de `querySelector`?  
**Explicación:**

- `querySelector` devuelve **solo el primer elemento** que coincide con el selector CSS.  
  Tipo de dato devuelto: **Elemento único (Node)**.

- `querySelectorAll` devuelve **una lista de todos los elementos** que coinciden con el selector CSS.  
  Tipo de dato devuelto: **NodeList (lista iterable de elementos)**.

**Se prefiere usar `querySelectorAll`** cuando se desea modificar **varios elementos al mismo tiempo**, por ejemplo, aplicar un efecto a todos los botones o párrafos de una página.

---
