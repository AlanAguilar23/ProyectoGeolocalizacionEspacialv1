import { LocateFixed, Pencil, Trash2 } from "lucide-react";

function claseEstado(estado = "") {
  return estado.replaceAll(" ", "-").toLowerCase();
}

export default function ListaUbicaciones({ ubicaciones, cargando, onFocus, onEdit, onDelete }) {
  if (cargando) {
    return (
      <div className="list-panel">
        <div className="panel-heading compact">
          <div>
            <span className="panel-kicker">Ubicaciones</span>
            <h2>Lista de puntos</h2>
          </div>
        </div>
        <p className="empty-state">Cargando ubicaciones...</p>
      </div>
    );
  }

  return (
    <div className="list-panel">
      <div className="panel-heading compact">
        <div>
          <span className="panel-kicker">Ubicaciones</span>
          <h2>Lista de puntos</h2>
        </div>
        <span className="count-badge">{ubicaciones.length}</span>
      </div>

      {ubicaciones.length === 0 ? (
        <p className="empty-state">No hay ubicaciones para mostrar.</p>
      ) : (
        <div className="location-list">
          {ubicaciones.map((ubicacion) => (
            <article className="location-card" key={ubicacion.id}>
              <div className="location-main">
                <div>
                  <h3>{ubicacion.nombre_lugar}</h3>
                  <p>{ubicacion.tipo_negocio}</p>
                </div>
                <span className={`status-pill ${claseEstado(ubicacion.estado)}`}>
                  {ubicacion.estado || "Sin estado"}
                </span>
              </div>

              <div className="location-meta">
                <span>Afluencia: {ubicacion.afluencia || "Sin dato"}</span>
                <span>Competencia: {ubicacion.competencia || "Sin dato"}</span>
              </div>

              <div className="card-actions">
                <button
                  type="button"
                  className="btn btn-secondary btn-small"
                  onClick={() => onFocus(ubicacion)}
                >
                  <LocateFixed size={15} aria-hidden="true" />
                  Ver en mapa
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-small"
                  onClick={() => onEdit(ubicacion)}
                >
                  <Pencil size={15} aria-hidden="true" />
                  Editar
                </button>
                <button
                  type="button"
                  className="btn btn-danger btn-small"
                  onClick={() => onDelete(ubicacion)}
                >
                  <Trash2 size={15} aria-hidden="true" />
                  Eliminar
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
