import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
// import { ContadorComponent } from './contador/contador/contador.component';


// los borras cuando importas el modulo que contiene a los 2 llamado HeroesModule
// import { HeroeComponent } from './heroes/heroe/heroe.component';
// import { Listado } from './heroes/listado/listado';

import { HeroesModule } from './heroes/heroes.module';
import { ContadorModule } from './contador/contador.module';



@NgModule({
  declarations: [
    App,
    // ContadorComponent,
    // HeroeComponent,
    // Listado 
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    //Importa este modulo que contiene a los 2 compoentes de arriba y asi no saturas este
    HeroesModule,
    //Importa este modulo en lugar de importar los componentes en declarations...
    ContadorModule
    
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
