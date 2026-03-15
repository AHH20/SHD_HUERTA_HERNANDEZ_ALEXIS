import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SalaService } from '../../services/sala.service';
import { SalaReunion } from '../models/sala-reunion.model';
import { Reserva } from '../models/reserva.model';

@Component({
  selector: 'app-salas',
  imports: [CommonModule, FormsModule],
  templateUrl: './salas.html',
  styleUrl: './salas.css',
})
export class SalasComponent {
  salas: SalaReunion[] = [];
  reservas: Reserva[] = [];

  nuevaReserva = {
    nombreUsuario: '',
    salaId: 0,
    fecha: '',
    horaInicio: '',
    horaFin: ''
  };

  
  nuevaSala = {
    nombreSala: '',
    capacidad: 0,
    ubicacion: '',
    enMantenimiento: false
  };

  mensaje: string = '';

  constructor(private salaService: SalaService) {
    this.salas = this.salaService.getSalas();
    this.reservas = this.salaService.getReservas();
  }

  crearReserva() {
    this.mensaje = '';
    try {
     const salaSeleccionada = this.salas.find(s => s.idSala === +this.nuevaReserva.salaId);
      if (!salaSeleccionada) {
        throw new Error('Sala no encontrada.');
      }
      const idReserva = this.reservas.length + 1;
      const reserva = this.salaService.crearReserva(
        idReserva,
        this.nuevaReserva.nombreUsuario,
        salaSeleccionada,
        this.nuevaReserva.fecha,
        this.nuevaReserva.horaInicio,
        this.nuevaReserva.horaFin
      );
      this.reservas = this.salaService.getReservas(); 
      this.mensaje = 'Reserva creada correctamente.';
     
      this.nuevaReserva = { nombreUsuario: '', salaId: 0, fecha: '', horaInicio: '', horaFin: '' };
    } catch (error: any) {
      this.mensaje = error.message;
    }
  }

  cambiarEstadoSala(sala: SalaReunion, enMantenimiento: boolean) {
    try {
      this.salaService.cambiarEstadoSala(sala, enMantenimiento);
      this.mensaje = `Sala ${sala.nombreSala} ${enMantenimiento ? 'puesta en mantenimiento' : 'habilitada'}.`;
    } catch (error: any) {
      this.mensaje = error.message;
    }
  }

  crearSala() {
    this.mensaje = '';
    try {
      const idSala = this.salas.length + 1;
      const sala = new SalaReunion(idSala, this.nuevaSala.nombreSala, this.nuevaSala.capacidad, this.nuevaSala.ubicacion, true, this.nuevaSala.enMantenimiento);
      this.salaService.agregarSala(sala);
      this.salas = this.salaService.getSalas(); 
      this.mensaje = 'Sala creada correctamente.';
   
      this.nuevaSala = { nombreSala: '', capacidad: 0, ubicacion: '', enMantenimiento: false };
    } catch (error: any) {
      this.mensaje = error.message;
    }
  }
}
