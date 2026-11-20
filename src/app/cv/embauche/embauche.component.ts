import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { EmbaucheService } from '../services/embauche.service';
import { CvService } from '../services/cv.service';
import { ItemComponent } from '../item/item.component';
import { Cv } from '../model/cv';

@Component({
  selector: 'app-embauche',
  templateUrl: './embauche.component.html',
  styleUrls: ['./embauche.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ItemComponent],
})
export class EmbaucheComponent {
  private embaucheService = inject(EmbaucheService);
  private cvService = inject(CvService);

  readonly embauchees = this.embaucheService.embauchees;
  readonly count = this.embaucheService.count;

  selectCv(cv: Cv) {
    this.cvService.selectCv(cv);
  }
}
