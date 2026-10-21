import {Component, computed, signal} from '@angular/core';
import {FormsModule} from "@angular/forms";
import {DecimalPipe} from "@angular/common";

@Component({
  imports: [
    FormsModule,
    DecimalPipe
  ],
  selector: 'app-ttc',
  styleUrl: './ttc.component.css',
  templateUrl: './ttc.component.html',
})
export class TtcComponent {
  prix_ht = signal(0);
  quantite = signal(1);
  tva = signal(18);

  prix_unitaire = computed(() => this.prix_ht() * (100 + this.tva()) * 0.01);
  prix_total = computed(() => this.prix_unitaire() * this.quantite() - this.discount());
  discount = computed(() => {
    const qtt = this.quantite();
    if (qtt < 10) {
      return 0;
    } else if (qtt < 16) {
      return this.prix_unitaire() * qtt * 0.2;
    } else {
      return this.prix_unitaire() * qtt * 0.3;
    }
  });
}
