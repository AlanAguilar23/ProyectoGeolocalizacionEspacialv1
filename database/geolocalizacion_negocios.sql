CREATE DATABASE IF NOT EXISTS geolocalizacion_negocios
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE geolocalizacion_negocios;

CREATE TABLE IF NOT EXISTS ubicaciones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre_lugar VARCHAR(150) NOT NULL,
    tipo_negocio VARCHAR(100) NOT NULL,
    direccion VARCHAR(255),
    latitud DECIMAL(10, 8) NOT NULL,
    longitud DECIMAL(11, 8) NOT NULL,
    afluencia VARCHAR(50),
    competencia VARCHAR(50),
    costo_renta DECIMAL(10,2),
    descripcion TEXT,
    estado VARCHAR(50),
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO ubicaciones
(nombre_lugar, tipo_negocio, direccion, latitud, longitud, afluencia, competencia, costo_renta, descripcion, estado)
VALUES
('Zona cerca de universidad', 'Cafetería', 'Av. Universidad, CDMX', 19.33200000, -99.18500000, 'Alta', 'Media', 12000.00, 'Zona con estudiantes, oficinas y alto flujo peatonal.', 'Disponible'),
('Plaza comercial local pequeño', 'Tienda de accesorios', 'Centro comercial, CDMX', 19.42800000, -99.16700000, 'Alta', 'Alta', 18000.00, 'Zona comercial con alta competencia pero buen flujo de clientes.', 'En análisis'),
('Zona residencial tranquila', 'Papelería', 'Colonia residencial, CDMX', 19.39000000, -99.14000000, 'Media', 'Baja', 8500.00, 'Lugar ideal para negocio de servicios básicos.', 'Disponible');
