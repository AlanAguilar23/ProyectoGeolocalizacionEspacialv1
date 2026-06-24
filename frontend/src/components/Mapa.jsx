import { useEffect, useMemo } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap, useMapEvents } from "react-leaflet";
import L from "leaflet";
import { Pencil, Trash2 } from "lucide-react";

const CENTRO_CDMX = [19.4326, -99.1332];

function currency(value) {
  if (value === null || value === undefined || value === "") {
    return "Sin dato";
  }

  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0
  }).format(Number(value));
}

function iconoPorEstado(estado) {
  const estadoClase = {
    Disponible: "pin-disponible",
    "En análisis": "pin-analisis",
    "No recomendado": "pin-no-recomendado"
  }[estado] || "pin-neutro";

  return L.divIcon({
    className: "custom-marker",
    html: `<span class="map-pin ${estadoClase}"></span>`,
    iconSize: [34, 42],
    iconAnchor: [17, 40],
    popupAnchor: [0, -36]
  });
}

function iconoSeleccion() {
  return L.divIcon({
    className: "custom-marker",
    html: '<span class="map-pin pin-seleccion"></span>',
    iconSize: [34, 42],
    iconAnchor: [17, 40],
    popupAnchor: [0, -36]
  });
}

function SelectorCoordenadas({ onSelectCoordinates }) {
  useMapEvents({
    click(event) {
      onSelectCoordinates(event.latlng);
    }
  });

  return null;
}

function EnfoqueMapa({ ubicacionEnfocada }) {
  const map = useMap();

  useEffect(() => {
    if (!ubicacionEnfocada) {
      return;
    }

    map.flyTo([ubicacionEnfocada.latitud, ubicacionEnfocada.longitud], 16, {
      duration: 0.8
    });
  }, [map, ubicacionEnfocada]);

  return null;
}

export default function Mapa({
  ubicaciones,
  ubicacionEnfocada,
  coordenadasFormulario,
  onSelectCoordinates,
  onEdit,
  onDelete
}) {
  const iconos = useMemo(
    () => ({
      disponible: iconoPorEstado("Disponible"),
      analisis: iconoPorEstado("En análisis"),
      noRecomendado: iconoPorEstado("No recomendado"),
      neutro: iconoPorEstado(""),
      seleccion: iconoSeleccion()
    }),
    []
  );

  function obtenerIcono(estado) {
    if (estado === "Disponible") return iconos.disponible;
    if (estado === "En análisis") return iconos.analisis;
    if (estado === "No recomendado") return iconos.noRecomendado;
    return iconos.neutro;
  }

  return (
    <div className="map-wrapper">
      <MapContainer
        center={CENTRO_CDMX}
        zoom={13}
        minZoom={3}
        scrollWheelZoom
        className="map-container"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <SelectorCoordenadas onSelectCoordinates={onSelectCoordinates} />
        <EnfoqueMapa ubicacionEnfocada={ubicacionEnfocada} />

        {ubicaciones.map((ubicacion) => {
          const latitud = Number(ubicacion.latitud);
          const longitud = Number(ubicacion.longitud);

          if (!Number.isFinite(latitud) || !Number.isFinite(longitud)) {
            return null;
          }

          return (
            <Marker
              key={ubicacion.id}
              position={[latitud, longitud]}
              icon={obtenerIcono(ubicacion.estado)}
            >
              <Popup>
                <article className="popup-content">
                  <span className={`status-pill ${ubicacion.estado?.replaceAll(" ", "-").toLowerCase()}`}>
                    {ubicacion.estado || "Sin estado"}
                  </span>
                  <h3>{ubicacion.nombre_lugar}</h3>
                  <dl>
                    <div>
                      <dt>Tipo de negocio</dt>
                      <dd>{ubicacion.tipo_negocio}</dd>
                    </div>
                    <div>
                      <dt>Dirección</dt>
                      <dd>{ubicacion.direccion || "Sin dato"}</dd>
                    </div>
                    <div>
                      <dt>Afluencia</dt>
                      <dd>{ubicacion.afluencia || "Sin dato"}</dd>
                    </div>
                    <div>
                      <dt>Competencia</dt>
                      <dd>{ubicacion.competencia || "Sin dato"}</dd>
                    </div>
                    <div>
                      <dt>Renta estimada</dt>
                      <dd>{currency(ubicacion.costo_renta)}</dd>
                    </div>
                  </dl>
                  {ubicacion.descripcion && <p>{ubicacion.descripcion}</p>}
                  <div className="popup-actions">
                    <button type="button" className="btn btn-secondary btn-small" onClick={() => onEdit(ubicacion)}>
                      <Pencil size={14} aria-hidden="true" />
                      Editar
                    </button>
                    <button type="button" className="btn btn-danger btn-small" onClick={() => onDelete(ubicacion)}>
                      <Trash2 size={14} aria-hidden="true" />
                      Eliminar
                    </button>
                  </div>
                </article>
              </Popup>
            </Marker>
          );
        })}

        {coordenadasFormulario && (
          <Marker
            position={[coordenadasFormulario.lat, coordenadasFormulario.lng]}
            icon={iconos.seleccion}
          >
            <Popup>
              <strong>Coordenadas seleccionadas</strong>
              <br />
              {coordenadasFormulario.lat.toFixed(8)}, {coordenadasFormulario.lng.toFixed(8)}
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}
