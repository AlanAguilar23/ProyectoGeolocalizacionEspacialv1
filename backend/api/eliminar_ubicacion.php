<?php
require_once "conexion.php";

if (!in_array($_SERVER["REQUEST_METHOD"], ["POST", "DELETE"], true)) {
    responder(false, "Método no permitido.", null, 405);
}

$data = obtenerJson();
$id = filter_var($data["id"] ?? null, FILTER_VALIDATE_INT);

if ($id === false || $id <= 0) {
    responder(false, "El ID de la ubicación no es válido.", null, 400);
}

try {
    $stmt = $conexion->prepare("DELETE FROM ubicaciones WHERE id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();

    if ($stmt->affected_rows === 0) {
        responder(false, "No se encontró la ubicación indicada.", null, 404);
    }

    responder(true, "Ubicación eliminada correctamente.");
} catch (mysqli_sql_exception $error) {
    responder(false, "No se pudo eliminar la ubicación.", null, 500);
}
?>
