import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { FormUtils } from '../../../utils/form-utils';

@Component({
  selector: 'app-dynamic-page',
  imports: [JsonPipe, ReactiveFormsModule],
  templateUrl: './dynamic-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DynamicPageComponent {
  private fb = inject(FormBuilder);
  gameExists = false;
  myForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    favoriteGames: this.fb.array(
      [
        this.fb.control('Metal Gear', Validators.required),
        this.fb.control('Dead Stranding', Validators.required),
      ],
      Validators.minLength(2)
    ),
  });

  formUtils = new FormUtils(this.myForm);

  get favoriteGames() {
    return this.myForm.get('favoriteGames') as FormArray;
  }

  newFavoriteGame = new FormControl('', [Validators.required]);

  onAddToFavorites() {
    this.gameExists = false;
    if (this.newFavoriteGame.invalid) return;
    const newGame = this.newFavoriteGame.value;
    if (this.checkNoRepeatGames(newGame!)) {
      this.gameExists = true;
      return;
    }
    this.favoriteGames.push(this.fb.control(newGame, Validators.required));
    this.newFavoriteGame.reset();
  }

  checkNoRepeatGames(name: string) {
    if (!name) return;
    return this.favoriteGames.controls.findIndex((x) => x.value === name) !== -1;
  }

  onDeleteGame(index: number) {
    const filteredControls = this.favoriteGames.controls
      .filter((_, i) => i !== index)
      .map((ctrl) => this.fb.control(ctrl.value, Validators.required)); // 👈 asegura tipo correcto

    const newArray = this.fb.array(filteredControls, Validators.minLength(2));

    this.myForm.setControl('favoriteGames', newArray);
  }

  onSubmit() {
    this.myForm.markAllAsTouched();
  }
}
