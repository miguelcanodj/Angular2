import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; 
import { AppComponent } from './app.component';
import { UsersCreateComponent } from './pages/users-create/users-create.component'; 

@NgModule({
  imports: [
    BrowserModule,
    FormsModule,           
    AppComponent,          
    UsersCreateComponent   
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
