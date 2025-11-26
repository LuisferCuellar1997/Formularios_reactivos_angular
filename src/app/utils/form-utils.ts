import { inject } from '@angular/core';
import {
  AbstractControl,
  Form,
  FormArray,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  Validator,
} from '@angular/forms';

export class FormUtils {
  static namePattern = '^([a-zA-Z]+) ([a-zA-Z]+)$';
  static emailPattern = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';
  static notOnlySpacesPattern = '^[a-zA-Z0-9]+$';

  private myForm: FormGroup;

  constructor(form: FormGroup) {
    this.myForm = form;
  }
  isValidField(fieldName: string): boolean | null {
    return (
      this.myForm.controls[fieldName].errors !== null && this.myForm.controls[fieldName].touched
    );
  }

  getTextErrors(errors: ValidationErrors, pattern?: string) {
    for (const key of Object.keys(errors)) {
      switch (key) {
        case 'required':
          return 'Este campo es requerido';
        case 'minlength':
          return `Mínimo de ${errors['minlength'].requiredLength} caracteres`;
        case 'min':
          return `Valor mínimo de ${errors['min'].min}`;
        case 'email':
          return 'No es un correo valido';
        case 'pattern':
          switch (pattern) {
            case 'name':
              return 'Debe digitar nombre y apellido';
            case 'email':
              return 'Digite un corre electronico válido';
            case 'username':
              return 'El nombre de usuario no puede contener espacios';
            default:
              return 'El campo no es válido';
          }
      }
    }
    return '';
  }

  getFieldError(fieldName: string, pattern?: string): string | null {
    const control = this.myForm.get(fieldName);
    if (!control || !control.errors) return null;
    const errors = this.myForm.controls[fieldName].errors ?? {};
    return this.getTextErrors(errors, pattern);
  }

  isValidFieldInArray(formArray: FormArray, index: number) {
    return formArray.controls[index].errors && formArray.controls[index].touched;
  }

  getFieldErrorInArray(formArray: FormArray, index: number): string | null {
    if (!formArray || !formArray.controls[index].errors) return null;
    const errors = formArray.controls[index].errors ?? {};
    return this.getTextErrors(errors);
  }

  static compareEqualPasswords(pwd1: string, pwd2: string) {
    return (formGroup: AbstractControl) => {
      const field1Value = formGroup.get(pwd1)?.value;
      const field2Value = formGroup.get(pwd2)?.value;
      return field1Value === field2Value ? null : { passwordNotEqual: true };
    };
  }
}
