<?php
$allowedOrigins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost",
    "http://127.0.0.1"
];

$origin = $_SERVER["HTTP_ORIGIN"] ?? "";
$localNetworkOrigin = preg_match(
    "/^http:\/\/(192\.168\.\d{1,3}\.\d{1,3}|10\.\d{1,3}\.\d{1,3}\.\d{1,3}|172\.(1[6-9]|2\d|3[0-1])\.\d{1,3}\.\d{1,3})(:\d+)?$/",
    $origin
);

if ($origin !== "" && (in_array($origin, $allowedOrigins, true) || $localNetworkOrigin)) {
    header("Access-Control-Allow-Origin: " . $origin);
    header("Vary: Origin");
}

header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

$host = "localhost";
$user = "root";
$password = "";
$database = "geolocalizacion_negocios";

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

try {
    $conexion = new mysqli($host, $user, $password, $database);
    $conexion->set_charset("utf8mb4");
} catch (mysqli_sql_exception $error) {
    responder(false, "No se pudo conectar con la base de datos.", null, 500);
}

function responder($success, $message, $data = null, $statusCode = 200)
{
    http_response_code($statusCode);

    $response = [
        "success" => $success,
        "message" => $message
    ];

    if ($data !== null) {
        $response["data"] = $data;
    }

    echo json_encode($response, JSON_UNESCAPED_UNICODE);
    exit;
}

function obtenerJson()
{
    $rawInput = file_get_contents("php://input");
    $data = json_decode($rawInput, true);

    if (!is_array($data)) {
        responder(false, "La solicitud debe enviarse en formato JSON.", null, 400);
    }

    return $data;
}

function limpiarTexto($value)
{
    return trim(strip_tags((string) $value));
}

function valorOpcional($data, $key)
{
    if (!isset($data[$key])) {
        return null;
    }

    $value = limpiarTexto($data[$key]);
    return $value === "" ? null : $value;
}

function validarUbicacion($data, $requiereId = false)
{
    $errores = [];
    $estadosPermitidos = ["Disponible", "En análisis", "No recomendado"];
    $nivelesPermitidos = ["Alta", "Media", "Baja"];

    $id = null;
    if ($requiereId) {
        $id = filter_var($data["id"] ?? null, FILTER_VALIDATE_INT);
        if ($id === false || $id <= 0) {
            $errores[] = "El ID de la ubicación no es válido.";
        }
    }

    $nombreLugar = limpiarTexto($data["nombre_lugar"] ?? "");
    $tipoNegocio = limpiarTexto($data["tipo_negocio"] ?? "");
    $direccion = valorOpcional($data, "direccion");
    $afluencia = valorOpcional($data, "afluencia");
    $competencia = valorOpcional($data, "competencia");
    $descripcion = valorOpcional($data, "descripcion");
    $estado = limpiarTexto($data["estado"] ?? "");

    if ($nombreLugar === "") {
        $errores[] = "El nombre del lugar es obligatorio.";
    }

    if ($tipoNegocio === "") {
        $errores[] = "El tipo de negocio es obligatorio.";
    }

    $latitud = filter_var($data["latitud"] ?? null, FILTER_VALIDATE_FLOAT);
    if ($latitud === false || $latitud < -90 || $latitud > 90) {
        $errores[] = "La latitud debe estar entre -90 y 90.";
    }

    $longitud = filter_var($data["longitud"] ?? null, FILTER_VALIDATE_FLOAT);
    if ($longitud === false || $longitud < -180 || $longitud > 180) {
        $errores[] = "La longitud debe estar entre -180 y 180.";
    }

    if (!in_array($estado, $estadosPermitidos, true)) {
        $errores[] = "El estado debe ser Disponible, En análisis o No recomendado.";
    }

    if ($afluencia !== null && !in_array($afluencia, $nivelesPermitidos, true)) {
        $errores[] = "La afluencia debe ser Alta, Media o Baja.";
    }

    if ($competencia !== null && !in_array($competencia, $nivelesPermitidos, true)) {
        $errores[] = "La competencia debe ser Alta, Media o Baja.";
    }

    $costoRenta = null;
    if (isset($data["costo_renta"]) && $data["costo_renta"] !== "") {
        $costoRenta = filter_var($data["costo_renta"], FILTER_VALIDATE_FLOAT);
        if ($costoRenta === false || $costoRenta < 0) {
            $errores[] = "El costo de renta debe ser un número mayor o igual a 0.";
        }
    }

    if (count($errores) > 0) {
        responder(false, implode(" ", $errores), null, 400);
    }

    return [
        "id" => $id,
        "nombre_lugar" => $nombreLugar,
        "tipo_negocio" => $tipoNegocio,
        "direccion" => $direccion,
        "latitud" => $latitud,
        "longitud" => $longitud,
        "afluencia" => $afluencia,
        "competencia" => $competencia,
        "costo_renta" => $costoRenta,
        "descripcion" => $descripcion,
        "estado" => $estado
    ];
}
?>
