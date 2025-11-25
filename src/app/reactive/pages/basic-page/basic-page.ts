import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '../../../utils/form-utils';

@Component({
  selector: 'app-basic-page',
  imports: [JsonPipe,ReactiveFormsModule],
  templateUrl: './basic-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BasicPageComponent {
  private fb = inject(FormBuilder);

  myForm:FormGroup=this.fb.group({
    name:['',/*Validadores sincronos*/[Validators.required,Validators.minLength(3)],/*Validadores asincronos*/[]],
    price: [0,[Validators.required,Validators.min(2000)],[]],
    inStorage: [0,[Validators.required,Validators.min(0)],[]],
  })

  formUtils=new FormUtils(this.myForm);
/*
  isValidField(fieldName:string):boolean|null{
    return this.myForm.controls[fieldName].errors!==null && this.myForm.controls[fieldName].touched;
  } */

  onSave(){
    if(this.myForm.invalid){
      this.myForm.markAllAsTouched();
      return
    }
    this.myForm.reset({
      price:0,
      inStorage:0
    })
  }
}
