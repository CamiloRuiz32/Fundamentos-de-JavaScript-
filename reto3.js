/* Reto 3: Gestor de estudiantes */

const estudiante = {
  nombre: "Camilo",
  edad: 18,
  materias: ["JavaScript", "HTML", "CSS", "Java"],

  mostrarInfo: function () {
    console.log("Nombre del estudiante:", this.nombre);
    console.log("Edad:", this.edad);
    console.log("Materias inscritas:", this.materias.join(", "));
  }
};

// Llamamos al método para mostrar la información
estudiante.mostrarInfo();