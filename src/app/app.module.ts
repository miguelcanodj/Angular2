import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; // ✅ agregado
import { AppComponent } from './app.component';
import { UsersCreateComponent } from './pages/users-create/users-create.component'; // ✅ ruta corregida

@NgModule({
  imports: [
    BrowserModule,
    FormsModule,           // ✅ agregado
    AppComponent,          // ✅ standalone
    UsersCreateComponent   // ✅ standalone
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
