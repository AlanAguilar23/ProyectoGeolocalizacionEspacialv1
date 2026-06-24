<?php
require_once "conexion.php";

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
    responder(false, "Método no permitido.", null, 405);
}

try {
    $sql = "SELECT * FROM ubicaciones ORDER BY fecha_registro DESC";
    $resultado = $conexion->query($sql);
    $ubicaciones = $resultado->fetch_all(MYSQLI_ASSOC);

    echo json_encode($ubicaciones, JSON_UNESCAPED_UNICODE);
} catch (mysqli_sql_exception $error) {
    responder(false, "No se pudieron obtener las ubicaciones.", null, 500);
}
?>
