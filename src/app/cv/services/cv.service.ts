import { Injectable, Signal, computed, effect, inject, signal } from "@angular/core";
import { HttpClient, HttpParams, httpResource } from "@angular/common/http";
import { Observable, tap } from "rxjs";
import { ToastrService } from "ngx-toastr";
import { Cv } from "../model/cv";
import { API } from "../../../config/api.config";

@Injectable({
  providedIn: 'root',
})
export class CvService {
  private http = inject(HttpClient);
  private toastr = inject(ToastrService);

  private fakeCvs: Cv[] = [
    new Cv(1, 'aymen', 'sellaouti', 'teacher', 'as.jpg', '1234', 40),
    new Cv(2, 'skander', 'sellaouti', 'enfant', '       ', '1234', 4),
  ];

  /** Server data as a resource (value, error, isLoading, reload) */
  private cvsResource = httpResource<Cv[]>(() => API.cv, { defaultValue: [] });

  readonly isLoading = this.cvsResource.isLoading;

  /** The API list, or the fake list if the server fails */
  readonly cvs = computed<Cv[]>(() =>
    this.cvsResource.error() ? this.fakeCvs : this.cvsResource.value(),
  );

  /** Selected CV: written only by the service, read by everyone */
  #selectedCv = signal<Cv | null>(null);
  readonly selectedCv = this.#selectedCv.asReadonly();

  constructor() {
    effect(() => {
      if (this.cvsResource.error()) {
        this.toastr.error(`
          Attention!! Les données sont fictives, problème avec le serveur.
          Veuillez contacter l'admin.`);
      }
    });
  }

  /**
   * Resource for a single CV, refetched whenever id() changes.
   * Call it in an injection context (e.g. a component field initializer).
   */
  cvResourceById(id: Signal<string>) {
    return httpResource<Cv>(() => `${API.cv}${id()}`);
  }

  selectCv(cv: Cv) {
    this.#selectedCv.set(cv);
  }

  reload() {
    this.cvsResource.reload();
  }

  getFakeCvs(): Cv[] {
    return this.fakeCvs;
  }

  deleteCvById(id: number): Observable<any> {
    return this.http.delete<any>(API.cv + id).pipe(
      tap(() => {
        if (this.#selectedCv()?.id === id) this.#selectedCv.set(null);
        this.reload();
      }),
    );
  }

  addCv(cv: Cv): Observable<Cv> {
    return this.http.post<Cv>(API.cv, cv).pipe(tap(() => this.reload()));
  }

  getCvById(id: number): Observable<Cv> {
    return this.http.get<Cv>(API.cv + id);
  }

  findCvById(id: number): Cv | null {
    return this.fakeCvs.find((cv) => cv.id == id) ?? null;
  }

  deleteCv(cv: Cv): boolean {
    const index = this.fakeCvs.indexOf(cv);
    if (index > -1) {
      this.fakeCvs.splice(index, 1);
      return true;
    }
    return false;
  }

  selectByName(name: string) {
    const search = `{"where":{"name":{"like":"%${name}%"}}}`;
    const params = new HttpParams().set('filter', search);
    return this.http.get<Cv[]>(API.cv, { params });
  }

  selectByProperty(property: string, value: string) {
    const search = `{"where":{"${property}":"${value}"}}`;
    const params = new HttpParams().set('filter', search);
    return this.http.get<Cv[]>(API.cv, { params });
  }
  getSearchRequest(name: string) {
    const filter = JSON.stringify({
      where: {
        name: {
          like: `%${name}%`,
        },
      },
    });

    return {
      url: API.cv,
      params: { filter },
    };
  }
}
