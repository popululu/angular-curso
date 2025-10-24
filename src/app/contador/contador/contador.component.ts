import { Component } from '@angular/core';


//Component es un decorador ees una funcion que espande su clase añadiendole funcionalidades especiales
@Component({
    // muy importante poner esta primera linea para versiones superiores a la 17
    // En v19, Angular cambió el valor predeterminado para standaloneDesde falsea true. Significa que cada componente declarado es ahora implícitamente independiente.
    // Si tu app se basa en NgModuleQue declaren componentes/tuberías/directivas, tendrá que añadir standalone: false A todos ellos:
    standalone:false,
    selector: 'app-contador',
    template: `
        <h1>{{ titulo }}</h1>
        <h1>la base es: <strong> {{ base }} </strong></h1>

        <button (click)="acumular(-base)">- {{base}}</button>
        <span>{{ numero }}</span>  
        <button (click)="acumular(base)">+ {{base}}</button>
    `
})
export class ContadorComponent {
  titulo: string ='Contador App';
  numero: number = 10;
  base: number = 3;

   acumular(valor:number){
    this.numero += valor;
  }
}