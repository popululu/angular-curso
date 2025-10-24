import { Component } from '@angular/core';

@Component({
  selector: 'app-listado',
  standalone: false,
  templateUrl: './listado.html',  
})
export class Listado {

  heroes: string[] = ['Spiderman','Ironman','Hulk','Thor','Capitan America']
  heroeBorrado:string = ''

  borrarHeroe(){
    // this.heroes= []
    // this.heroes.shift()
    
    // si esto es undefined retorna un string vacio
    //poner cursor encima de shift para ver como funciona o que devuelve, sino tiene nada da undefined y esto no se puede asignar a
    // un string para eso pone || or '' y si da undefined le mete ''
    this.heroeBorrado = this.heroes.shift() || '';  
    console.log(this.heroeBorrado);

    // this.heroes.pop()
  }
}
