import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { httpResource } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged } from 'rxjs';

import { Cv } from '../model/cv';
import { CvService } from '../services/cv.service';
import { DefaultImagePipe } from '../pipes/default-image.pipe';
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
  private readonly cvService = inject(CvService);

  protected readonly minLength = MIN_LENGTH;

  protected readonly term = signal('');
  protected readonly trimmedTerm = computed(() => this.term().trim());

  protected readonly debouncedTerm = toSignal(
    toObservable(this.trimmedTerm).pipe(
      debounceTime(DEBOUNCE_MS),
      distinctUntilChanged(),
    ),
    { initialValue: '' },
  );

  protected readonly selected = signal<Cv | null>(null);

  private readonly searchRequest = computed(() => {
    const name = this.debouncedTerm();
    return name.length < MIN_LENGTH
      ? undefined
      : this.cvService.getSearchRequest(name);
  });

  protected readonly results = httpResource<Cv[]>(() => this.searchRequest(), {
    defaultValue: [],
  });

  protected readonly cvs = computed<Cv[]>(() =>
    this.results.hasValue() ? this.results.value() : [],
  );

  protected onSearchChange(value: string): void {
    this.term.set(value);
    this.selected.set(null);
  }

  protected select(cv: Cv): void {
    this.selected.set(cv);
  }
}
