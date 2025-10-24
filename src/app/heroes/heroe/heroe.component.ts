import { Component } from "@angular/core";


@Component({
    standalone:false,
    selector: 'app-heroe',
    templateUrl:'heroe.component.html'
})

export class HeroeComponent{
    
    nombre: string ='Ironman';
    edad:number = 45;

    // get conseguir...no es una funcion es un get
    // cuando llames a esta propiedad va ser procesada    
    get nombreCapitalizado(){
        return this.nombre.toUpperCase();
    }

    obtenerNombre():string {
        return `${ this.nombre} - ${ this.edad }`;
    }

    cambiarNombre():void {
        this.nombre = 'Spiderman';
    }
    cambiarEdad():void {
        this.edad = 30;
    }
}