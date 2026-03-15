import { Injectable } from '@angular/core';
import { SalaReunion } from '../models/sala-reunion.model';
import { Reserva } from '../models/reserva.model';

@Injectable({
  providedIn: 'root'
})
export class SalaService {
  private salas: SalaReunion[] = [];
  private reservas: Reserva[] = [];

  constructor() {
    // Ejemploso
    this.agregarSala(new SalaReunion(1, 'Sala A', 10, 'Piso 1', true, false));
    this.agregarSala(new SalaReunion(2, 'Sala B', 20, 'Piso 2', true, false));
    this.agregarSala(new SalaReunion(3, 'Sala C', 5, 'Piso 1', true, false));
  }

  getSalas(): SalaReunion[] {
    return this.salas;
  }

  getReservas(): Reserva[] {
    return this.reservas;
  }

  agregarSala(sala: SalaReunion): void {
    this.salas.push(sala);
  }

  crearReserva(idReserva: number, nombreUsuario: string, sala: SalaReunion, fecha: string, horaInicio: string, horaFin: string): Reserva {
    const nuevaReserva = new Reserva(idReserva, nombreUsuario, sala, fecha, horaInicio, horaFin);
    
    
    for (const reserva of this.reservas) {
      if (reserva.conflictoCon(nuevaReserva)) {
        throw new Error('Conflicto de horario con otra reserva.');
      }
    }
    
    this.reservas.push(nuevaReserva);
    return nuevaReserva;
  }

  cambiarEstadoSala(sala: SalaReunion, enMantenimiento: boolean): void {
    sala.setEnMantenimiento(enMantenimiento);
  }
}