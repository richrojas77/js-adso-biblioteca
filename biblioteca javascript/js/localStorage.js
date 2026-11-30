// =====================================================
// Almacenamiento local de Biblioteca Aurora (localStorage)
// =====================================================
(function () {
  "use strict";

  const CLAVE_CONTACTOS = "bibliotecaAurora_contactos";

  // Obtiene los contactos guardados. Si aún no existen, devuelve un arreglo vacío.
  function obtenerContactos() {
    const datos = localStorage.getItem(CLAVE_CONTACTOS);
    return datos ? JSON.parse(datos) : [];
  }

  // Guarda un contacto nuevo junto con los que ya estaban almacenados.
  function guardarContacto(contacto) {
    const contactos = obtenerContactos();
    contactos.push(contacto);
    localStorage.setItem(CLAVE_CONTACTOS, JSON.stringify(contactos));
  }

  // Expone las funciones para que formularios.js pueda utilizarlas.
  window.BibliotecaStorage = {
    obtenerContactos: obtenerContactos,
    guardarContacto: guardarContacto
  };
})();
