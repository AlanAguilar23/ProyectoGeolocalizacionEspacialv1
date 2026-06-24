<?php
require_once "conexion.php";

if (!in_array($_SERVER["REQUEST_METHOD"], ["POST", "PUT"], true)) {
    responder(false, "Método no permitido.", null, 405);
}

$data = obtenerJson();
$ubicacion = validarUbicacion($data, true);

try {
    $sql = "UPDATE ubicaciones SET
        nombre_lugar = ?,
        tipo_negocio = ?,
        direccion = ?,
        latitud = ?,
        longitud = ?,
        afluencia = ?,
        competencia = ?,
        costo_renta = ?,
        descripcion = ?,
        estado = ?
        WHERE id = ?";

    $stmt = $conexion->prepare($sql);
    $stmt->bind_param(
        "sssddssdssi",
        $ubicacion["nombre_lugar"],
        $ubicacion["tipo_negocio"],
        $ubicacion["direccion"],
        $ubicacion["latitud"],
        $ubicacion["longitud"],
        $ubicacion["afluencia"],
        $ubicacion["competencia"],
        $ubicacion["costo_renta"],
        $ubicacion["descripcion"],
        $ubicacion["estado"],
        $ubicacion["id"]
    );
    $stmt->execute();

    responder(true, "Ubicación actualizada correctamente.");
} catch (mysqli_sql_exception $error) {
    responder(false, "No se pudo actualizar la ubicación.", null, 500);
}
?>
