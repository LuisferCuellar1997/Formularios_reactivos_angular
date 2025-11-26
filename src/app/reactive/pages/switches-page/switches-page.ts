import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '../../../utils/form-utils';

@Component({
  selector: 'app-switches-page',
  imports: [JsonPipe, ReactiveFormsModule],
  templateUrl: './switches-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SwitchesPageComponent {
  private fb = inject(FormBuilder);
  myForm: FormGroup = this.fb.group({
    gender: ['M', [Validators.required]],
    wantNotifications: [true],
    termsAndCondtions: [false, Validators.requiredTrue],
  });

  formUtils=new FormUtils(this.myForm);

  onSubmit() {
    this.myForm.markAllAsTouched();
    console.log(this.myForm.controls)
  }
}
