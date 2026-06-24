<?php
require_once "conexion.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    responder(false, "Método no permitido.", null, 405);
}

$data = obtenerJson();
$ubicacion = validarUbicacion($data);

try {
    $sql = "INSERT INTO ubicaciones
        (nombre_lugar, tipo_negocio, direccion, latitud, longitud, afluencia, competencia, costo_renta, descripcion, estado)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

    $stmt = $conexion->prepare($sql);
    $stmt->bind_param(
        "sssddssdss",
        $ubicacion["nombre_lugar"],
        $ubicacion["tipo_negocio"],
        $ubicacion["direccion"],
        $ubicacion["latitud"],
        $ubicacion["longitud"],
        $ubicacion["afluencia"],
        $ubicacion["competencia"],
        $ubicacion["costo_renta"],
        $ubicacion["descripcion"],
        $ubicacion["estado"]
    );
    $stmt->execute();

    responder(true, "Ubicación guardada correctamente.", ["id" => $conexion->insert_id], 201);
} catch (mysqli_sql_exception $error) {
    responder(false, "No se pudo guardar la ubicación.", null, 500);
}
?>
