import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import {
  catchError,
  debounceTime,
  distinctUntilChanged,
  map,
  of,
  switchMap,
} from 'rxjs';
import { Cv } from '../model/cv';
import { DefaultImagePipe } from '../pipes/default-image.pipe';
import { CvService } from '../services/cv.service';
import { DetailsCvComponent } from '../details-cv/details-cv.component';

const DEBOUNCE_MS = 300;
const MIN_LENGTH = 2;

@Component({
  selector: 'app-autocomplete',
  templateUrl: './autocomplete.component.html',
  styleUrls: ['./autocomplete.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, DefaultImagePipe, DetailsCvComponent],
})
export class AutocompleteComponent {
  private cvService = inject(CvService);

  protected readonly term = signal('');
  protected readonly selected = signal<Cv | null>(null);

  protected readonly results = toSignal(
    toObservable(this.term).pipe(
      debounceTime(DEBOUNCE_MS),
      map((term) => term.trim()),
      distinctUntilChanged(),
      switchMap((term) =>
        term.length < MIN_LENGTH
          ? of([] as Cv[])
          : this.cvService
              .selectByName(term)
              .pipe(catchError(() => of([] as Cv[]))),
      ),
    ),
    { initialValue: [] as Cv[] },
  );

  protected select(cv: Cv): void {
    this.selected.set(cv);
  }
}
