import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CvService } from '../services/cv.service';

@Component({
  selector: 'app-master-details-cv',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './master-details-cv.component.html',
  styleUrls: ['./master-details-cv.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasterDetailsCvComponent {
  private cvService = inject(CvService);

  // la ressource, créée UNE fois, quand la page s'affiche
  private cvsResource = this.cvService.getCvsResource();

  readonly isLoading = this.cvsResource.isLoading;
  readonly cvs = computed(() =>
    this.cvsResource.error() ? this.cvService.getFakeCvs() : this.cvsResource.value()
  );
}
