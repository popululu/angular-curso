import { NgModule} from '@angular/core';
import { HeroeComponent } from './heroe/heroe.component';
import { Listado } from './listado/listado';
import { CommonModule } from '@angular/common';



@NgModule({
    //declaraciones que cosas contiene este modulo
    //Son los componentes que tienes ahi en esa carpeta
    //escribes el nombre del componente y das a tab para que se importe solo
    declarations: [
        HeroeComponent,
        Listado 
    ],
    exports: [
        //Cosas visibles afuera del modulo, si quiers usar un componente fuera de este modulo
        Listado
    ],
    imports:[
        // al crear un modulo nuevo, si vas a utilizar en los componentes ngFor ngIf mete esto en el import para poder usuarlo
        //parece ser que en la version 20 ya no se utiliza
        CommonModule 
     ] 
   
})



export class HeroesModule {}