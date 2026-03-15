export class SalaReunion {
  mensaje: string = '';

  constructor(
    public idSala: number,
    public nombreSala: string,
    public capacidad: number,
    public ubicacion: string,
    public disponible: boolean = true,
    public enMantenimiento: boolean = false
  ) {
    
    if (this.capacidad <= 0) {
      throw new Error('La capacidad debe ser mayor a 0.');
    }
    if (this.enMantenimiento) {
      this.disponible = false;
    }
  }

  
  puedeReservar(): boolean {
    return this.disponible && !this.enMantenimiento;
  }

  
  setEnMantenimiento(enMantenimiento: boolean): void {
    this.enMantenimiento = enMantenimiento;
    if (this.enMantenimiento) {
      this.disponible = false;
    } else {
      this.disponible = true;
    }
  }
}