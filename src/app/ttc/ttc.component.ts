import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';

@Component({
  imports: [FormsModule, DecimalPipe],
  selector: 'app-ttc',
  styleUrl: './ttc.component.css',
  templateUrl: './ttc.component.html',
})
export class TtcComponent {
  protected prix_ht = signal(0);
  protected quantite = signal(1);
  protected tva = signal(18);

  protected prix_unitaire = computed(
    () => this.prix_ht() * (1 + this.tva() / 100),
  );

  protected taux_remise = computed(() => {
    const qtt = this.quantite();
    if (qtt > 15) return 0.3;
    if (qtt > 10) return 0.2;
    return 0;
  });

  protected total_brut = computed(() => this.prix_unitaire() * this.quantite());
  protected discount = computed(() => this.total_brut() * this.taux_remise());
  protected prix_total = computed(() => this.total_brut() - this.discount());
}
