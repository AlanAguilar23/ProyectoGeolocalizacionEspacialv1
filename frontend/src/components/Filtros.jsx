import { RotateCcw, Search } from "lucide-react";

const ESTADOS = ["Disponible", "En análisis", "No recomendado"];
const NIVELES = ["Alta", "Media", "Baja"];

export default function Filtros({ filtros, ubicaciones, onChange, onClear }) {
  const tiposNegocio = Array.from(
    new Set(ubicaciones.map((ubicacion) => ubicacion.tipo_negocio).filter(Boolean))
  ).sort((a, b) => a.localeCompare(b));

  function handleChange(event) {
    onChange(event.target.name, event.target.value);
  }

  return (
    <div className="filters-bar">
      <label className="search-field">
        <Search size={17} aria-hidden="true" />
        <input
          name="nombre"
          value={filtros.nombre}
          onChange={handleChange}
          placeholder="Buscar lugar"
        />
      </label>

      <label>
        Tipo
        <select name="tipo_negocio" value={filtros.tipo_negocio} onChange={handleChange}>
          <option value="">Todos</option>
          {tiposNegocio.map((tipo) => (
            <option key={tipo} value={tipo}>
              {tipo}
            </option>
          ))}
        </select>
      </label>

      <label>
        Estado
        <select name="estado" value={filtros.estado} onChange={handleChange}>
          <option value="">Todos</option>
          {ESTADOS.map((estado) => (
            <option key={estado} value={estado}>
              {estado}
            </option>
          ))}
        </select>
      </label>

      <label>
        Afluencia
        <select name="afluencia" value={filtros.afluencia} onChange={handleChange}>
          <option value="">Todas</option>
          {NIVELES.map((nivel) => (
            <option key={nivel} value={nivel}>
              {nivel}
            </option>
          ))}
        </select>
      </label>

      <label>
        Competencia
        <select name="competencia" value={filtros.competencia} onChange={handleChange}>
          <option value="">Todas</option>
          {NIVELES.map((nivel) => (
            <option key={nivel} value={nivel}>
              {nivel}
            </option>
          ))}
        </select>
      </label>

      <button type="button" className="btn btn-secondary" onClick={onClear} title="Limpiar filtros">
        <RotateCcw size={16} aria-hidden="true" />
        Limpiar
      </button>
    </div>
  );
}
