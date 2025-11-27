import { HttpClient } from '@angular/common/http';
import { effect, inject, Injectable, signal } from '@angular/core';
import { map, Observable, of, tap } from 'rxjs';
import { Country } from '../interfaces/country.interface';

@Injectable({providedIn: 'root'})
export class CountryService {
  constructor() { }
  private baseUrl='https://restcountries.com/v3.1';
  private http=inject(HttpClient)
  allCountries=signal<Country[]>([])

  private _regions=[
    'Africa',
    'Americas',
    'Asia',
    'Europe',
    'Oceania'
  ];

  get regions():string[]{
    return [...this._regions];
  }

  getCountriesByRegion(region:string):Observable<Country[]>{
    if(!region) return of([]);
    console.log(region)
    const url=`${this.baseUrl}/region/${region}?fields=cca3,name,borders`;
    return this.http.get<Country[]>(url)
  }

  getCountryByAlphaCode(alpha:string):Observable<Country>{
    if (!alpha) return of()
    const url=`${this.baseUrl}/alpha/${alpha}?fields=cca3,name,borders`;
    return this.http.get<Country>(url)
  }

  getAllCountries(){
    console.log("Haciendo petición")
    const url=`${this.baseUrl}/all?fields=cca3,name,borders`;
    return this.http.get<Country[]>(url).subscribe(result=>{
      this.allCountries.set(result)
    })
  }

  getCountryByName(name:string){
    const url=`${this.baseUrl}/alpha/${name}?fields=cca3,name,borders`;
    return this.http.get<Country>(url)
    .pipe(
      map(country=>country.borders),
    )
  }

  getAllCountriesEffect=effect(()=>{
    this.getAllCountries();
  });

  /* getCountryBorderByCodes(borders:string[]):Observable<Country[]>{
    if(!borders || borders.length===0)return of([])
    const countriesRequest: Observable<Country>[]=[];
    borders.forEach(code=>{
      const request=this.
    })
  } */
}
