'use strict';
// Credenciales solo en memoria. No se guardan en archivos ni localStorage.
const api = (() => {
  const base = 'http://localhost:8080/api/v1';
  let token = null;
  function iniciar(usuario, clave) {
    token = btoa(String.fromCharCode(...new TextEncoder().encode(usuario + ':' + clave)));
  }
  function cerrar() { token = null; }
  async function solicitar(ruta, metodo = 'GET', datos) {
    if (!token) throw new Error('Inicia sesión primero.');
    let respuesta;
    try {
      respuesta = await fetch(base + ruta, {
        method: metodo, credentials: 'omit', cache: 'no-store',
        headers: {Authorization: 'Basic ' + token, ...(datos === undefined ? {} : {'Content-Type':'application/json'})},
        ...(datos === undefined ? {} : {body: JSON.stringify(datos)})
      });
    } catch (_) { throw new Error('No se pudo conectar al BackEnd. Comprueba Spring Boot (8080) y el servidor web (5500).'); }
    if (!respuesta.ok) {
      const detalle = await respuesta.json().catch(() => ({}));
      const error = new Error(typeof detalle.error === 'string' ? detalle.error : (typeof detalle.message === 'string' ? detalle.message : 'Solicitud rechazada: HTTP ' + respuesta.status));
      error.status = respuesta.status; throw error;
    }
    return respuesta.status === 201 || respuesta.status === 204 ? null : respuesta.json();
  }
  return {iniciar, cerrar, get: ruta => solicitar(ruta), post: (ruta, datos) => solicitar(ruta, 'POST', datos)};
})();
