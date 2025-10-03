import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FacadeService } from 'src/app/services/facade.service';
import { Location } from '@angular/common';
import { MaestrosService } from '../../services/maestros.services'; // RUTA RELATIVA CORREGIDA

@Component({
selector: 'app-registro-maestros',
templateUrl: './registro-maestros.component.html',
styleUrls: ['./registro-maestros.component.scss']
})
export class RegistroMaestrosComponent implements OnInit {
@Input() rol: string = "";
@Input() datos_user: any = {};
public maestro:any = {}; // Declarado como public
public errors:any = {}; // Declarado como public
public editar:boolean = false; // Declarado como public
public token: string = "";
public idUser: Number = 0;
//Para contraseñas
public hide_1: boolean = false; // Declarado como public
public hide_2: boolean = false; // Declarado como public
public inputType_1: string = 'password'; // Declarado como public
public inputType_2: string = 'password'; // Declarado como public

constructor(
private location: Location,
public activatedRoute: ActivatedRoute,
private maestrosService: MaestrosService,
private facadeService: FacadeService,
private router: Router
) { }

ngOnInit(): void {
this.maestro = this.maestrosService.esquemaMaestro();
// Rol del usuario
this.maestro.rol = this.rol;
console.log("Datos maestro: ", this.maestro);
}

//Funciones para password
public showPassword() // Declarado como public
{
if(this.inputType_1 == 'password'){
this.inputType_1 = 'text';
this.hide_1 = true;
}
else{
this.inputType_1 = 'password';
this.hide_1 = false;
}
}
public showPwdConfirmar() // Declarado como public
{
if(this.inputType_2 == 'password'){
this.inputType_2 = 'text';
this.hide_2 = true;
}
else{
this.inputType_2 = 'password';
this.hide_2 = false;
}
}
public regresar(){ // Declarado como public
this.location.back();
}
public registrar(){ // Declarado como public
this.errors = {};
this.errors = this.maestrosService.validarMaestro(this.maestro, this.editar);
if(Object.keys(this.errors).length > 0){
return false;
}
// TODO: Aquí va toda la lógica para registrar al maestro
console.log("Pasó la validación");
}
public actualizar(){ // Declarado como public
}
// Función para los campos solo de datos alfabeticos
public soloLetras(event: KeyboardEvent) { // Declarado como public
const charCode = event.key.charCodeAt(0);
// Permitir solo letras (mayúsculas y minúsculas) y espacio
if (
!(charCode >= 65 && charCode <= 90) &&  // Letras mayúsculas
!(charCode >= 97 && charCode <= 122) && // Letras minúsculas
charCode !== 32                         // Espacio
) {
event.preventDefault();
}
}
}

