import { inject } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";


export class FormUtils{
  private myForm:FormGroup;

  constructor(form:FormGroup){
    this.myForm=form
  }
  isValidField(fieldName:string):boolean|null{
    return this.myForm.controls[fieldName].errors!==null && this.myForm.controls[fieldName].touched;
  }

  getFieldError(fieldName:string):string | null{
    const control=this.myForm.get(fieldName);
    if(!control|| !control.errors) return null;
    const errors=this.myForm.controls[fieldName].errors??{};
    for(const key of Object.keys(errors)){
      switch(key){
        case 'required':
          return "Este campo es requerido";
        case 'minlength':
          return `Mínimo de ${errors['minlength'].requiredLength} caracteres`;
        case 'min':
          return `Valor mínimo de ${errors['min'].min}`;

      }
    }
    return null;
  }
}
