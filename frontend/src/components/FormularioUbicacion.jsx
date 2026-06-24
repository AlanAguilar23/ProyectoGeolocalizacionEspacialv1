import { MapPin, Save, X } from "lucide-react";

const AFLUENCIAS = ["Alta", "Media", "Baja"];
const COMPETENCIAS = ["Alta", "Media", "Baja"];
const ESTADOS = ["Disponible", "En análisis", "No recomendado"];

export default function FormularioUbicacion({
  form,
  editando,
  guardando,
  mensaje,
  onChange,
  onSubmit,
  onCancelEdit
}) {
  function handleChange(event) {
    onChange(event.target.name, event.target.value);
  }

  return (
    <form id="formulario-ubicacion" className="form-panel" onSubmit={onSubmit}>
      <div className="panel-heading">
        <div>
          <span className="panel-kicker">Registro</span>
          <h2>{editando ? "Editar ubicación" : "Nueva ubicación"}</h2>
        </div>
        <MapPin size={22} aria-hidden="true" />
      </div>

      {mensaje && (
        <div className={`alert ${mensaje.tipo === "error" ? "alert-error" : "alert-success"}`}>
          {mensaje.texto}
        </div>
      )}

      <label>
        Nombre del lugar
        <input
          name="nombre_lugar"
          value={form.nombre_lugar}
          onChange={handleChange}
          maxLength="150"
          required
        />
      </label>

      <label>
        Tipo de negocio recomendado
        <input
          name="tipo_negocio"
          value={form.tipo_negocio}
          onChange={handleChange}
          maxLength="100"
          required
        />
      </label>

      <label>
        Dirección o referencia
        <input
          name="direccion"
          value={form.direccion}
          onChange={handleChange}
          maxLength="255"
        />
      </label>

      <div className="field-grid">
        <label>
          Latitud
          <input
            type="number"
            name="latitud"
            value={form.latitud}
            onChange={handleChange}
            step="0.00000001"
            min="-90"
            max="90"
            required
          />
        </label>

        <label>
          Longitud
          <input
            type="number"
            name="longitud"
            value={form.longitud}
            onChange={handleChange}
            step="0.00000001"
            min="-180"
            max="180"
            required
          />
        </label>
      </div>

      <div className="field-grid">
        <label>
          Afluencia
          <select name="afluencia" value={form.afluencia} onChange={handleChange}>
            {AFLUENCIAS.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>

        <label>
          Competencia
          <select name="competencia" value={form.competencia} onChange={handleChange}>
            {COMPETENCIAS.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="field-grid">
        <label>
          Costo de renta
          <input
            type="number"
            name="costo_renta"
            value={form.costo_renta}
            onChange={handleChange}
            min="0"
            step="0.01"
          />
        </label>

        <label>
          Estado
          <select name="estado" value={form.estado} onChange={handleChange} required>
            {ESTADOS.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label>
        Descripción
        <textarea
          name="descripcion"
          value={form.descripcion}
          onChange={handleChange}
          rows="4"
        />
      </label>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={guardando}>
          <Save size={17} aria-hidden="true" />
          {guardando
            ? "Guardando..."
            : editando
              ? "Actualizar ubicación"
              : "Guardar ubicación"}
        </button>

        {editando && (
          <button type="button" className="btn btn-secondary" onClick={onCancelEdit}>
            <X size={17} aria-hidden="true" />
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
