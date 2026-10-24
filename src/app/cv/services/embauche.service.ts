import { Injectable, computed, signal } from '@angular/core';
import { Cv } from '../model/cv';

@Injectable({
  providedIn: 'root',
})
export class EmbaucheService {
  /** Private writable state: only the service can change it */
  #embauchees = signal<Cv[]>([]);

  /** Read-only list for consumers */
  readonly embauchees = this.#embauchees.asReadonly();

  /** Derived value, always in sync with the list */
  readonly count = computed(() => this.#embauchees().length);

  /**
   * Retourne la liste des embauchees (snapshot)
   * Kept for compatibility, prefer the `embauchees` signal.
   */
  getEmbauchees(): Cv[] {
    return this.#embauchees();
  }

  /**
   * Embauche une personne si elle ne l'est pas encore
   * Sinon il retourne false
   */
  embauche(cv: Cv): boolean {
    if (this.#embauchees().some((c) => c.id === cv.id)) {
      return false;
    }
    this.#embauchees.update((list) => [...list, cv]);
    return true;
  }
}