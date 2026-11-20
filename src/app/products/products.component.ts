import { Component } from "@angular/core";
import {
  BehaviorSubject,
  Observable,
  concatMap,
  map,
  takeWhile,
  scan,
} from "rxjs";
import { Product } from "./dto/product.dto";
import { ProductService } from "./services/product.service";
import { Settings } from "./dto/product-settings.dto";

@Component({
  selector: "app-products",
  templateUrl: "./products.component.html",
  styleUrls: ["./products.component.css"],
})
export class ProductsComponent {
  //behavioursubject :valeur initiale, sauvegarde VALEUR ACTUALLE
  //subject : pas de valeur initiale, pas de valeur actuelle
  //replay subject : no initial value, replays all previous values to new subscribers
  //asyncsubject : only emits the last value
  private settings$ = new BehaviorSubject<Settings>({ limit: 12, skip: 0 });

  products$: Observable<Product[]> = this.settings$.pipe(
    
    concatMap((settings) => this.productService.getProducts(settings)),
    //concatMap queues the requests(3 clic => 3requests wou tartib s7i7)
    takeWhile((res) => res.skip + res.products.length < res.total, true),
    //This keeps the stream alive while there are still products left to fetch:
    //When the loaded count reaches the total, the condition becomes false and the stream completes,
    //so no more API calls happen. The true makes it inclusive: the last response is still emitted before completing. 
    //Without it, the final batch (e.g. products 192 to 194) would be dropped.
    map((res) => res.products),
    scan((all, page) => [...all, ...page], [] as Product[])
    //it emits the accumulated value at every step
    //It starts with an empty array and appends each new page to it,
    //so the template receives the full list (12, then 24, then 36...) instead of just the latest 12.
  );

  constructor(private productService: ProductService) {}

  loadMore() {
    const { limit, skip } = this.settings$.value;
    this.settings$.next({ limit, skip: skip + limit });
  }
}