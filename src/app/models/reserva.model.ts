import { SalaReunion } from './sala-reunion.model';

export class Reserva {
  mensaje: string = '';

  constructor(
    public idReserva: number,
    public nombreUsuario: string,
    public sala: SalaReunion,
    public fecha: string, 
    public horaInicio: string, 
    public horaFin: string 
  ) {
    this.validarReserva();
  }


  private validarReserva(): void {

    if (this.horaInicio >= this.horaFin) {
      throw new Error('La hora de inicio debe ser anterior a la hora de fin.');
    }

  
    const horaInicioNum = this.convertirHoraANumero(this.horaInicio);
    const horaFinNum = this.convertirHoraANumero(this.horaFin);
    if (horaInicioNum < 8 || horaFinNum > 18) {
      throw new Error('Las reservas solo se permiten entre 08:00 y 18:00.');
    }


    if (!this.sala.puedeReservar()) {
      throw new Error('La sala no está disponible para reservas.');
    }
  }

  private convertirHoraANumero(hora: string): number {
    const [horas, minutos] = hora.split(':').map(Number);
    return horas + minutos / 60;
  }

  conflictoCon(otraReserva: Reserva): boolean {
    if (this.sala.idSala !== otraReserva.sala.idSala || this.fecha !== otraReserva.fecha) {
      return false;
    }
    const inicio1 = this.convertirHoraANumero(this.horaInicio);
    const fin1 = this.convertirHoraANumero(this.horaFin);
    const inicio2 = this.convertirHoraANumero(otraReserva.horaInicio);
    const fin2 = this.convertirHoraANumero(otraReserva.horaFin);
    return !(fin1 <= inicio2 || fin2 <= inicio1);
  }
}