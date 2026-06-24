const DEFAULT_API_URL = window.location.hostname
  ? `${window.location.protocol}//${window.location.hostname}/geolocalizacion-negocios/backend/api`
  : "http://localhost/geolocalizacion-negocios/backend/api";

const API_URL = import.meta.env.VITE_API_URL || DEFAULT_API_URL;

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}/${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  let payload = null;

  try {
    payload = await response.json();
  } catch (error) {
    throw new Error("El backend no devolvió una respuesta JSON válida.");
  }

  if (!response.ok || payload?.success === false) {
    throw new Error(payload?.message || "Ocurrió un error en la solicitud.");
  }

  return payload;
}

export async function obtenerUbicaciones() {
  const payload = await request("obtener_ubicaciones.php");
  return Array.isArray(payload) ? payload : payload.data || [];
}

export async function guardarUbicacion(data) {
  return request("guardar_ubicacion.php", {
    method: "POST",
    body: JSON.stringify(data)
  });
}

export async function editarUbicacion(data) {
  return request("editar_ubicacion.php", {
    method: "POST",
    body: JSON.stringify(data)
  });
}

export async function eliminarUbicacion(id) {
  return request("eliminar_ubicacion.php", {
    method: "POST",
    body: JSON.stringify({ id })
  });
}
