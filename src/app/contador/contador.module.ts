import { NgModule} from '@angular/core';
import { ContadorComponent } from './contador/contador.component';




@NgModule({
    //declaraciones que cosas contiene este modulo
    //Son los componentes que tienes ahi en esa carpeta
    //escribes el nombre del componente y das a tab para que se importe solo
    declarations: [
       ContadorComponent
    ],
    exports: [
        //Cosas visibles afuera del modulo, si quiers usar un componente fuera de este modulo
        ContadorComponent
    ] 
   
})



export class ContadorModule {}