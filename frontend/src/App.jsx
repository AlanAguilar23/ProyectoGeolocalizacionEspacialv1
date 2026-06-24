import { useCallback, useEffect, useMemo, useState } from "react";
import Mapa from "./components/Mapa.jsx";
import FormularioUbicacion from "./components/FormularioUbicacion.jsx";
import ListaUbicaciones from "./components/ListaUbicaciones.jsx";
import Filtros from "./components/Filtros.jsx";
import {
  editarUbicacion,
  eliminarUbicacion,
  guardarUbicacion,
  obtenerUbicaciones
} from "./services/ubicacionesService.js";

const ESTADOS = ["Disponible", "En análisis", "No recomendado"];

const FORM_INICIAL = {
  nombre_lugar: "",
  tipo_negocio: "",
  direccion: "",
  latitud: "",
  longitud: "",
  afluencia: "Media",
  competencia: "Media",
  costo_renta: "",
  estado: "Disponible",
  descripcion: ""
};

const FILTROS_INICIALES = {
  nombre: "",
  tipo_negocio: "",
  estado: "",
  afluencia: "",
  competencia: ""
};

function normalizarFormulario(ubicacion) {
  return {
    nombre_lugar: ubicacion.nombre_lugar || "",
    tipo_negocio: ubicacion.tipo_negocio || "",
    direccion: ubicacion.direccion || "",
    latitud: ubicacion.latitud || "",
    longitud: ubicacion.longitud || "",
    afluencia: ubicacion.afluencia || "Media",
    competencia: ubicacion.competencia || "Media",
    costo_renta: ubicacion.costo_renta || "",
    estado: ubicacion.estado || "Disponible",
    descripcion: ubicacion.descripcion || ""
  };
}

function numeroValido(value, min, max) {
  const numero = Number(value);
  return Number.isFinite(numero) && numero >= min && numero <= max;
}

function validarFormulario(form) {
  const errores = [];

  if (!form.nombre_lugar.trim()) {
    errores.push("El nombre del lugar es obligatorio.");
  }

  if (!form.tipo_negocio.trim()) {
    errores.push("El tipo de negocio es obligatorio.");
  }

  if (!numeroValido(form.latitud, -90, 90)) {
    errores.push("La latitud debe estar entre -90 y 90.");
  }

  if (!numeroValido(form.longitud, -180, 180)) {
    errores.push("La longitud debe estar entre -180 y 180.");
  }

  if (!ESTADOS.includes(form.estado)) {
    errores.push("Selecciona un estado permitido.");
  }

  if (form.costo_renta !== "" && Number(form.costo_renta) < 0) {
    errores.push("El costo de renta no puede ser negativo.");
  }

  return errores;
}

function prepararDatos(form) {
  return {
    ...form,
    latitud: Number(form.latitud),
    longitud: Number(form.longitud),
    costo_renta: form.costo_renta === "" ? "" : Number(form.costo_renta)
  };
}

function coincide(texto = "", busqueda = "") {
  return texto.toLowerCase().includes(busqueda.trim().toLowerCase());
}

export default function App() {
  const [ubicaciones, setUbicaciones] = useState([]);
  const [form, setForm] = useState(FORM_INICIAL);
  const [filtros, setFiltros] = useState(FILTROS_INICIALES);
  const [ubicacionEditando, setUbicacionEditando] = useState(null);
  const [ubicacionEnfocada, setUbicacionEnfocada] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [errorCarga, setErrorCarga] = useState("");
  const [mensaje, setMensaje] = useState(null);

  const cargarUbicaciones = useCallback(async () => {
    setCargando(true);
    setErrorCarga("");

    try {
      const data = await obtenerUbicaciones();
      setUbicaciones(data);
    } catch (error) {
      setErrorCarga(
        `${error.message} Verifica que Apache, MySQL y la base de datos estén activos en XAMPP.`
      );
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargarUbicaciones();
  }, [cargarUbicaciones]);

  const ubicacionesFiltradas = useMemo(() => {
    return ubicaciones.filter((ubicacion) => {
      const porNombre = coincide(ubicacion.nombre_lugar || "", filtros.nombre);
      const porTipo =
        filtros.tipo_negocio === "" ||
        ubicacion.tipo_negocio === filtros.tipo_negocio;
      const porEstado =
        filtros.estado === "" || ubicacion.estado === filtros.estado;
      const porAfluencia =
        filtros.afluencia === "" || ubicacion.afluencia === filtros.afluencia;
      const porCompetencia =
        filtros.competencia === "" ||
        ubicacion.competencia === filtros.competencia;

      return porNombre && porTipo && porEstado && porAfluencia && porCompetencia;
    });
  }, [ubicaciones, filtros]);

  const metricas = useMemo(() => {
    return {
      total: ubicaciones.length,
      disponibles: ubicaciones.filter(
        (ubicacion) => ubicacion.estado === "Disponible"
      ).length,
      analisis: ubicaciones.filter(
        (ubicacion) => ubicacion.estado === "En análisis"
      ).length
    };
  }, [ubicaciones]);

  const coordenadasFormulario = useMemo(() => {
    if (!numeroValido(form.latitud, -90, 90) || !numeroValido(form.longitud, -180, 180)) {
      return null;
    }

    return {
      lat: Number(form.latitud),
      lng: Number(form.longitud)
    };
  }, [form.latitud, form.longitud]);

  function actualizarCampo(name, value) {
    setForm((current) => ({
      ...current,
      [name]: value
    }));
  }

  function actualizarFiltro(name, value) {
    setFiltros((current) => ({
      ...current,
      [name]: value
    }));
  }

  function limpiarFormulario() {
    setForm(FORM_INICIAL);
    setUbicacionEditando(null);
    setMensaje(null);
  }

  function seleccionarCoordenadas(latlng) {
    setForm((current) => ({
      ...current,
      latitud: latlng.lat.toFixed(8),
      longitud: latlng.lng.toFixed(8)
    }));
  }

  function enfocarUbicacion(ubicacion) {
    setUbicacionEnfocada({
      id: ubicacion.id,
      latitud: Number(ubicacion.latitud),
      longitud: Number(ubicacion.longitud),
      updatedAt: Date.now()
    });
  }

  function iniciarEdicion(ubicacion) {
    setUbicacionEditando(ubicacion);
    setForm(normalizarFormulario(ubicacion));
    setMensaje(null);
    enfocarUbicacion(ubicacion);

    window.setTimeout(() => {
      document
        .getElementById("formulario-ubicacion")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  }

  async function enviarFormulario(event) {
    event.preventDefault();
    const errores = validarFormulario(form);

    if (errores.length > 0) {
      setMensaje({ tipo: "error", texto: errores.join(" ") });
      return;
    }

    setGuardando(true);
    setMensaje(null);

    try {
      const datos = prepararDatos(form);

      if (ubicacionEditando) {
        await editarUbicacion({ ...datos, id: ubicacionEditando.id });
        setMensaje({ tipo: "success", texto: "Ubicación actualizada correctamente." });
      } else {
        await guardarUbicacion(datos);
        setMensaje({ tipo: "success", texto: "Ubicación registrada correctamente." });
      }

      setForm(FORM_INICIAL);
      setUbicacionEditando(null);
      await cargarUbicaciones();
    } catch (error) {
      setMensaje({ tipo: "error", texto: error.message });
    } finally {
      setGuardando(false);
    }
  }

  async function eliminarRegistro(ubicacion) {
    const confirmar = window.confirm("¿Seguro que deseas eliminar esta ubicación?");

    if (!confirmar) {
      return;
    }

    try {
      await eliminarUbicacion(ubicacion.id);
      if (ubicacionEditando?.id === ubicacion.id) {
        limpiarFormulario();
      }
      setMensaje({ tipo: "success", texto: "Ubicación eliminada correctamente." });
      await cargarUbicaciones();
    } catch (error) {
      setMensaje({ tipo: "error", texto: error.message });
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <span className="eyebrow">Análisis geoespacial</span>
          <h1>GeoNegocios</h1>
        </div>

        <div className="topbar-metrics" aria-label="Resumen de ubicaciones">
          <div>
            <strong>{metricas.total}</strong>
            <span>Ubicaciones</span>
          </div>
          <div>
            <strong>{metricas.disponibles}</strong>
            <span>Disponibles</span>
          </div>
          <div>
            <strong>{metricas.analisis}</strong>
            <span>En análisis</span>
          </div>
        </div>
      </header>

      <main className="dashboard">
        <section className="map-section" aria-label="Mapa de ubicaciones">
          <Filtros
            filtros={filtros}
            ubicaciones={ubicaciones}
            onChange={actualizarFiltro}
            onClear={() => setFiltros(FILTROS_INICIALES)}
          />

          {errorCarga && <div className="alert alert-error">{errorCarga}</div>}

          <Mapa
            ubicaciones={ubicacionesFiltradas}
            ubicacionEnfocada={ubicacionEnfocada}
            coordenadasFormulario={coordenadasFormulario}
            onSelectCoordinates={seleccionarCoordenadas}
            onEdit={iniciarEdicion}
            onDelete={eliminarRegistro}
          />
        </section>

        <aside className="form-section">
          <FormularioUbicacion
            form={form}
            editando={Boolean(ubicacionEditando)}
            guardando={guardando}
            mensaje={mensaje}
            onChange={actualizarCampo}
            onSubmit={enviarFormulario}
            onCancelEdit={limpiarFormulario}
          />
        </aside>

        <section className="list-section" aria-label="Lista de ubicaciones">
          <ListaUbicaciones
            ubicaciones={ubicacionesFiltradas}
            cargando={cargando}
            onFocus={enfocarUbicacion}
            onEdit={iniciarEdicion}
            onDelete={eliminarRegistro}
          />
        </section>
      </main>
    </div>
  );
}
