import { ChangeDetectionStrategy, Component, effect, inject, signal } from '@angular/core';
import { CountryService } from '../../services/country.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { Country } from '../../interfaces/country.interface';
import { count, filter, switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-country-page',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './country-page.html',
})
export class CountryPageComponent {
  countryService = inject(CountryService);
  regions = signal(this.countryService.regions);
  countriesByRegion = signal<Country[]>([]);
  borders = signal<string[]>([]);

  fb = inject(FormBuilder);
  myForm = this.fb.group({
    region: this.fb.control('', Validators.required),
    country: this.fb.control('', Validators.required),
    border: this.fb.control('', Validators.required),
  });

  onFormChanged = effect((onCleanup) => {
    const formRegionChanges = this.onRegionChanged();
    const countrySubscription = this.onCountryChanged();
    onCleanup(() => {
      formRegionChanges.unsubscribe();
      countrySubscription.unsubscribe();
    });
  });

  onRegionChanged() {
    return this.myForm
      .get('region')!
      .valueChanges.pipe(
        tap(() => this.myForm.get('country')?.setValue('')),
        tap(() => this.myForm.get('border')?.setValue('')),
        tap(() => {
          this.countriesByRegion.set([]);
          this.borders.set([]);
        }),
        switchMap((region) => this.countryService.getCountriesByRegion(region!))
      )
      .subscribe((countries) => {
        this.countriesByRegion.set(countries);
      });
  }

  onCountryChanged() {
    const countryName = this.myForm.get('country')!;
    return this.myForm
      .get('country')!
      .valueChanges.pipe(
        tap(() => this.myForm.get('border')!.setValue('')),
        filter((value) => value!.length > 0),
        tap(() => {
          this.countryService.getCountryByName(countryName.value!).subscribe((borders) => {
            this.onCountryChanged3(borders);
          });
        })
      )
      .subscribe((countryCode) => {});
  }

  /* onCountryChanged2(borders: string[]) {
    let resultC: string[] = [];
    this.countryService
      .getAllCountries()
      .pipe(
        tap((result) => {
          for (let i = 0; i < borders.length; i++) {
            const code = borders[i];
            const match = result.find((country) => country.cca3 === code);
            if (match) {
              console.log(match.name.common);
              resultC.push(match.name.common);
            }
          }
        })
      )
      .subscribe(() => this.borders.set(resultC));
  } */

  onCountryChanged3(borders: string[]) {
    let resultC: string[] = [];
    let countries = this.countryService.allCountries;
    for (let i = 0; i < borders.length; i++) {
      const code = borders[i];
      const match = countries().find((country) => country.cca3 === code);
      if (match) {
        console.log(match.name.common);
        resultC.push(match.name.common);
      }
    }
    this.borders.set(resultC)
  }

  getCountriesByRegion(region: string) {
    return this.countryService.getCountriesByRegion(region);
  }
}
