import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { FormUtils } from '../../../utils/form-utils';

@Component({
  selector: 'app-register-page',
  imports: [JsonPipe, ReactiveFormsModule],
  templateUrl: './register-page.html',
})
export class RegisterPageComponent {
  private fb = inject(FormBuilder);
  myForm = this.fb.group({
    name: ['', [Validators.required, Validators.pattern(FormUtils.namePattern)]],
    email: ['', [Validators.required, Validators.pattern(FormUtils.emailPattern)]],
    username: [
      '',
      [
        Validators.required,
        Validators.minLength(6),
        Validators.pattern(FormUtils.notOnlySpacesPattern),
      ],
    ],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]],
  },
{
  Validators:[
    this.compareEqualPasswords('password','confirmPassword')
  ]
});
formUtils = new FormUtils(this.myForm);

  onSubmit() {
    this.myForm.markAllAsTouched();
    console.log(this.myForm.value);
  }

  compareEqualPasswords(pwd1:string,pwd2:string){
    console.log("Ingresa aquí");
    return (formGroup:AbstractControl)=>{
      const field1Value=formGroup.get(pwd1)?.value;
      const field2Value=formGroup.get(pwd2)?.value;
      return  field1Value===field2Value?null:{passwordNotEqual:true};

    }
  }
}
