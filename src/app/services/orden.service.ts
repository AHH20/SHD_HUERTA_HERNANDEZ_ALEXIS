import { Injectable } from '@angular/core';
import { OrdenProduccion } from '../models/orden-produccion.model';

@Injectable({
  providedIn: 'root'
})
export class OrdenService {
  private ordenes: OrdenProduccion[] = [];

  constructor() {
    
    this.agregarOrden(new OrdenProduccion(1, 'Producto A', 100, 200));
    this.agregarOrden(new OrdenProduccion(2, 'Producto B', 50, 150));
    this.agregarOrden(new OrdenProduccion(3, 'Producto C', 300, 400));
  }

  getOrdenes(): OrdenProduccion[] {
    return this.ordenes;
  }

  agregarOrden(orden: OrdenProduccion): void {
    this.ordenes.push(orden);
  }

  iniciarOrden(orden: OrdenProduccion): void {
    orden.iniciar();
  }

  finalizarOrden(orden: OrdenProduccion): void {
    orden.finalizar();
  }
}