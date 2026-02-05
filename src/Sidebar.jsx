import { useState } from "react";
import "./Sidebar.css";

const Sidebar = () => {

  const [estadisticas, setEstadisticas] = useState(false);
  const [registrarAdmin, setRegistrarAdmin] = useState(false);
  const [aspirante, setAspirante] = useState(false);
  const [gestionarAdmin, setGestionarAdmin] = useState(false);

  return (
    <div className="sidebar">

      {/* Estadísticas */}
      <div className="menu-item">
        <button
          className="menu-btn"
          onClick={() => setEstadisticas(!estadisticas)}
        >
          Estadísticas
        </button>

        {estadisticas && (
          <div className="submenu">
            <button className="sub-btn">Ver estadísticas</button>
            <button className="sub-btn">Reportes</button>
            <button className="sub-btn">Exportar</button>
          </div>
        )}
      </div>

      {/* Registrar Administrador */}
      <div className="menu-item">
        <button
          className="menu-btn"
          onClick={() => setRegistrarAdmin(!registrarAdmin)}
        >
          Registrar Administrador
        </button>

        {registrarAdmin && (
          <div className="submenu">
            <button className="sub-btn">Nuevo administrador</button>
            <button className="sub-btn">Lista admins</button>
            <button className="sub-btn">Permisos</button>
          </div>
        )}
      </div>

      {/* Gestionar Aspirante */}
      <div className="menu-item">
        <button
          className="menu-btn"
          onClick={() => setAspirante(!aspirante)}
        >
          Gestionar Aspirante
        </button>

        {aspirante && (
          <div className="submenu">
            <button className="sub-btn">Ver aspirantes</button>
            <button className="sub-btn">Aprobar</button>
            <button className="sub-btn">Rechazar</button>
          </div>
        )}
      </div>

      {/* Gestionar Administrador */}
      <div className="menu-item">
        <button
          className="menu-btn"
          onClick={() => setGestionarAdmin(!gestionarAdmin)}
        >
          Gestionar Administrador
        </button>

        {gestionarAdmin && (
          <div className="submenu">
            <button className="sub-btn">Editar</button>
            <button className="sub-btn">Bloquear</button>
            <button className="sub-btn">Eliminar</button>
          </div>
        )}
      </div>

      {/* Cerrar sesión */}
      <button className="logout-btn">
        Cerrar Sesión
      </button>

    </div>
  );
};

export default Sidebar;