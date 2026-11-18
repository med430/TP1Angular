import { Component, inject } from "@angular/core";
import { FormBuilder, AbstractControl } from "@angular/forms";
import {catchError, debounceTime, distinctUntilChanged, Observable, of, switchMap} from "rxjs";
import { CvService } from "../services/cv.service";
import {Cv} from "../model/cv";

@Component({
  selector: "app-autocomplete",
  templateUrl: "./autocomplete.component.html",
  styleUrls: ["./autocomplete.component.css"],
})
export class AutocompleteComponent {
  formBuilder = inject(FormBuilder);
  cvService = inject(CvService);
  cvs$: Observable<Cv[]>;
  get search(): AbstractControl {
    return this.form.get("search")!;
  }
  form = this.formBuilder.group({ search: [""] });

  selectCv(cv: Cv) {
    this.cvService.selectCv(cv);
  }

  constructor() {
    this.cvs$ = this.search.valueChanges.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap((val) => val.trim() ? this.cvService.selectByName(val).pipe(catchError(() => of([]))) : of([])),
    );
  }
}
