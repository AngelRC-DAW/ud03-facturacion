// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: Taller mecánico
// =============================================================================

import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

// 1. Objeto configuracion congelado con el IVA del taller (21%) y la moneda
const configuracion = Object.freeze({
  iva: 0.21,
  moneda: "€"
});

// Prueba de inmutabilidad (si quitas el // de la siguiente línea, la consola lanzará TypeError)
// configuracion.iva = 0.10;

// 2. Objeto del emisor (tu negocio) usando propiedades abreviadas
const nombre = "Taller Mecánico MotorJaén";
const nif = "B23456789";
const direccion = "Avda. de Andalucía 31, Jaén";

const emisor = {
  nombre,
  nif,
  direccion
};

// 3. Objeto factura con sus propiedades comunes y el objeto anidado propio (vehiculo)
const factura = {
  numero: "FAC-2026-001",
  fecha: "2026-12-03",
  cliente: {
    nombre: "Carlos Mendoza",
    nif: "12345678Z",
    telefono: "600112233"
  },
  emisor,
  vehiculo: {
    matricula: "4582-KLM",
    modelo: "Seat León"
  },
  concepto: "Mano de obra",
  unidades: 3,
  precioUnitario: 45,
  pagada: false,
  observacionTemporal: "Revisar presión de neumáticos"
};

// Exigencia propia de Taller mecánico: añadir kilometros después de crear el objeto
factura.vehiculo.kilometros = 142500;

// 4. Leer propiedades con punto, corchetes y variable campo
const campo = "concepto";
console.log("Con punto (factura.numero):", factura.numero);
console.log("Con corchetes (factura['precioUnitario']):", factura["precioUnitario"]);
console.log("Punto con variable (factura.campo):", factura.campo); // devuelve undefined
console.log("Corchetes con variable (factura[campo]):", factura[campo]); // devuelve "Mano de obra"

// 5. Cambiar el valor de una propiedad, añadir una nueva y eliminar otra
factura.pagada = true; // Cambiar valor
factura.formaPago = "Tarjeta"; // Añadir nueva propiedad
delete factura.observacionTemporal; // Eliminar propiedad

// 6. Calcular el importe y mostrar la ficha principal
const importe = factura.unidades * factura.precioUnitario;

pintarFicha("#ficha-principal", `Factura de reparación · ${factura.numero}`, {
  Fecha: factura.fecha,
  Emisor: factura.emisor.nombre,
  Cliente: `${factura.cliente.nombre} (${factura.cliente.nif})`,
  Vehículo: `${factura.vehiculo.modelo} (${factura.vehiculo.matricula}) - ${factura.vehiculo.kilometros} km`,
  Concepto: factura.concepto,
  "Horas / Precio": `${factura.unidades} h × ${factura.precioUnitario} ${configuracion.moneda}`,
  Importe: `${importe} ${configuracion.moneda}`,
  "Forma de pago": factura.formaPago,
  Estado: factura.pagada ? "Pagada" : "Pendiente"
});

mostrarEstado("Ficha principal cargada (1.1 Objetos literales)");