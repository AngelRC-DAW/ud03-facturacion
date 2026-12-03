/* =============================================================================
   app.js · UD03 · Proyecto de facturación
   Ámbito: Taller mecánico
   =============================================================================
*/

import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

/* =============================================================================
   1.1. Objetos literales
   =============================================================================
*/

// 1. Objeto configuracion congelado con el IVA del taller (21%) y la moneda
const configuracion = Object.freeze({
  iva: 0.21,
  moneda: "€"
});

/* Prueba de inmutabilidad (si quitas el // de la siguiente línea, la consola lanzará TypeError)
   configuracion.iva = 0.10;*/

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
  importePiezas: 80, // Exigencia propia de Taller mecánico (1.3): importe de piezas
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

/* =============================================================================
   1.2. Duplicar sin estropear la original (Referencias y copia)
   =============================================================================*/

// 1. Asignar a alias y comprobar con === que apuntan al mismo objeto en memoria
const alias = factura;
console.log("alias === factura:", alias === factura); // true

// 2. Copia superficial con spread (...) y comprobación de objetos anidados
const copiaSuperficial = { ...factura };
console.log("copiaSuperficial === factura:", copiaSuperficial === factura); // false
console.log("copiaSuperficial.cliente === factura.cliente:", copiaSuperficial.cliente === factura.cliente); // true

/* 5. Explicación: La copia superficial con {...factura} no era suficiente porque solo
   duplica las propiedades de primer nivel; los objetos anidados como "cliente" o "vehiculo"
   siguen compartiendo la misma referencia en memoria, por lo que modificarlos en la copia
   también alteraría la factura original.*/

// 3. Crear duplicado profundo con structuredClone() y modificar sus datos
const duplicado = structuredClone(factura);
console.log("duplicado.cliente === factura.cliente:", duplicado.cliente === factura.cliente); // false

duplicado.numero = "FAC-2026-002";
duplicado.unidades = 5;
duplicado.importePiezas = 35;
duplicado.cliente.nombre = "Laura Gómez";

// Exigencia propia de Taller mecánico: segunda visita del mismo coche (cambiar kilometros)
duplicado.vehiculo.kilometros = 158000;

/* =============================================================================
   1.3. Métodos y this (Calcular los importes)
   ============================================================================= */

// 1. Objeto operaciones con los métodos de cálculo usando this
const operaciones = {
  calcularBase() {
    // Exigencia propia de Taller mecánico: sumar importePiezas a las horas de mano de obra
    return (this.unidades * this.precioUnitario) + this.importePiezas;
  },
  calcularIva() {
    return this.calcularBase() * configuracion.iva;
  },
  calcularTotal() {
    return this.calcularBase() + this.calcularIva();
  }
};

// 2. Asignar los métodos a ambas facturas DESPUÉS de duplicar con structuredClone()
factura.calcularBase = operaciones.calcularBase;
factura.calcularIva = operaciones.calcularIva;
factura.calcularTotal = operaciones.calcularTotal;

duplicado.calcularBase = operaciones.calcularBase;
duplicado.calcularIva = operaciones.calcularIva;
duplicado.calcularTotal = operaciones.calcularTotal;

// 3. Agrupar el pintado de ambas fichas en pintarFacturas() mostrando base, IVA y total
function pintarFacturas() {
  pintarFicha("#ficha-principal", `Factura de reparación · ${factura.numero}`, {
    Fecha: factura.fecha,
    Emisor: factura.emisor.nombre,
    Cliente: `${factura.cliente.nombre} (${factura.cliente.nif})`,
    Vehículo: `${factura.vehiculo.modelo} (${factura.vehiculo.matricula}) - ${factura.vehiculo.kilometros} km`,
    Concepto: factura.concepto,
    "Horas / Precio": `${factura.unidades} h × ${factura.precioUnitario} ${configuracion.moneda}`,
    "Importe piezas": `${factura.importePiezas} ${configuracion.moneda}`,
    Base: `${factura.calcularBase()} ${configuracion.moneda}`,
    IVA: `${factura.calcularIva()} ${configuracion.moneda}`,
    Total: `${factura.calcularTotal()} ${configuracion.moneda}`,
    "Forma de pago": factura.formaPago,
    Estado: factura.pagada ? "Pagada" : "Pendiente"
  });

  pintarFicha("#oferta", `Duplicado (2ª visita) · ${duplicado.numero}`, {
    Fecha: duplicado.fecha,
    Emisor: duplicado.emisor.nombre,
    Cliente: `${duplicado.cliente.nombre} (${duplicado.cliente.nif})`,
    Vehículo: `${duplicado.vehiculo.modelo} (${duplicado.vehiculo.matricula}) - ${duplicado.vehiculo.kilometros} km`,
    Concepto: duplicado.concepto,
    "Horas / Precio": `${duplicado.unidades} h × ${duplicado.precioUnitario} ${configuracion.moneda}`,
    "Importe piezas": `${duplicado.importePiezas} ${configuracion.moneda}`,
    Base: `${duplicado.calcularBase()} ${configuracion.moneda}`,
    IVA: `${duplicado.calcularIva()} ${configuracion.moneda}`,
    Total: `${duplicado.calcularTotal()} ${configuracion.moneda}`,
    "Forma de pago": duplicado.formaPago,
    Estado: duplicado.pagada ? "Pagada" : "Pendiente"
  });
}

// Pintado inicial al cargar la página
pintarFacturas();
mostrarEstado("Facturas cargadas con métodos de cálculo (1.3 Métodos y this)");

// 4 y 5. Conectar el botón «Recalcular total»
const botonRecalcular = document.querySelector("#recalcular");

/* Versión incorrecta (comentada):
   botonRecalcular.addEventListener("click", factura.calcularTotal);
   Explicación: Falla porque al pasar el método suelto como manejador del evento, el navegador
   lo ejecuta tomando como contexto (this) el propio elemento <button> en lugar del objeto factura.
   Como el botón no tiene el método calcularBase(), se produce un TypeError.*/

// Versión correcta usando una función flecha para conservar el objeto factura como this
botonRecalcular.addEventListener("click", () =>{ 
factura.unidades += 1;
pintarFacturas();
mostrarEstado(`Total recalculado${factura.calcularTotal()} ${configuracion.moneda}`)

});
