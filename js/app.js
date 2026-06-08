// URL base de la API levantada con json-server
const API_URL = 'http://localhost:3000/posts'

// Referencias al DOM
const form = document.getElementById('post-form')
const inputId = document.getElementById('post-id')
const inputTitle = document.getElementById('title')
const inputBody = document.getElementById('body')
const inputUserId = document.getElementById('userId')
const formTitulo = document.getElementById('form-titulo')
const btnGuardar = document.getElementById('btn-guardar')
const btnCancelar = document.getElementById('btn-cancelar')
const btnRecargar = document.getElementById('btn-recargar')
const tabla = document.getElementById('tabla-posts')
const mensaje = document.getElementById('mensaje')
const vacio = document.getElementById('vacio')

// Muestra un mensaje temporal al usuario
function mostrarMensaje(texto, tipo = 'ok') {
  mensaje.textContent = texto
  mensaje.className = `mensaje ${tipo}`
  setTimeout(() => {
    mensaje.textContent = ''
    mensaje.className = 'mensaje'
  }, 3000)
}

// READ - obtener y listar todas las publicaciones (GET)
async function cargarPosts() {
  try {
    const respuesta = await fetch(API_URL)
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`)
    const posts = await respuesta.json()
    renderTabla(posts)
  } catch (error) {
    mostrarMensaje('Error al cargar: ' + error.message + ' (¿está levantada la API?)', 'error')
  }
}

// Dibuja las filas de la tabla a partir de los datos
function renderTabla(posts) {
  tabla.innerHTML = ''
  vacio.hidden = posts.length > 0

  posts.forEach((post) => {
    const fila = document.createElement('tr')
    fila.innerHTML = `
      <td>${post.id}</td>
      <td>${escapar(post.title)}</td>
      <td>${escapar(post.body)}</td>
      <td>${escapar(String(post.userId ?? ''))}</td>
      <td class="acciones">
        <button class="editar" data-id="${post.id}">Editar</button>
        <button class="eliminar" data-id="${post.id}">Eliminar</button>
      </td>
    `
    tabla.appendChild(fila)
  })
}

// Evita inyección de HTML al mostrar texto del usuario
function escapar(texto) {
  const div = document.createElement('div')
  div.textContent = texto
  return div.innerHTML
}

// CREATE / UPDATE - se decide según haya o no un id en el formulario
async function guardarPost(evento) {
  evento.preventDefault()

  const datos = {
    title: inputTitle.value.trim(),
    body: inputBody.value.trim(),
    userId: Number(inputUserId.value)
  }

  const id = inputId.value

  try {
    let respuesta
    if (id) {
      // UPDATE - actualizar publicación existente (PUT)
      respuesta = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
      })
    } else {
      // CREATE - crear nueva publicación (POST)
      respuesta = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
      })
    }

    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`)

    mostrarMensaje(id ? 'Publicación actualizada' : 'Publicación creada')
    resetForm()
    cargarPosts()
  } catch (error) {
    mostrarMensaje('Error al guardar: ' + error.message, 'error')
  }
}

// DELETE - eliminar una publicación (DELETE)
async function eliminarPost(id) {
  if (!confirm('¿Seguro que deseas eliminar la publicación ' + id + '?')) return
  try {
    const respuesta = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`)
    mostrarMensaje('Publicación eliminada')
    cargarPosts()
  } catch (error) {
    mostrarMensaje('Error al eliminar: ' + error.message, 'error')
  }
}

// Carga los datos de una publicación en el formulario para editarla
async function prepararEdicion(id) {
  try {
    const respuesta = await fetch(`${API_URL}/${id}`)
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`)
    const post = await respuesta.json()

    inputId.value = post.id
    inputTitle.value = post.title
    inputBody.value = post.body
    inputUserId.value = post.userId

    formTitulo.textContent = `Editar publicación #${post.id}`
    btnGuardar.textContent = 'Actualizar'
    btnCancelar.hidden = false
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } catch (error) {
    mostrarMensaje('Error al cargar la publicación: ' + error.message, 'error')
  }
}

// Limpia el formulario y lo regresa al modo "crear"
function resetForm() {
  form.reset()
  inputId.value = ''
  formTitulo.textContent = 'Nueva publicación'
  btnGuardar.textContent = 'Crear'
  btnCancelar.hidden = true
}

// Delegación de eventos para los botones de la tabla
tabla.addEventListener('click', (evento) => {
  const id = evento.target.dataset.id
  if (!id) return
  if (evento.target.classList.contains('editar')) prepararEdicion(id)
  if (evento.target.classList.contains('eliminar')) eliminarPost(id)
})

// Eventos generales
form.addEventListener('submit', guardarPost)
btnCancelar.addEventListener('click', resetForm)
btnRecargar.addEventListener('click', cargarPosts)

// Carga inicial al abrir la página
cargarPosts()
