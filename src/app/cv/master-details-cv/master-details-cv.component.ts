import { Component, ChangeDetectionStrategy, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { CvService } from '../services/cv.service';
import { ListComponent } from '../list/list.component';
import { Cv } from '../model/cv';

@Component({
  selector: 'app-master-details-cv',
  templateUrl: './master-details-cv.component.html',
  styleUrls: ['./master-details-cv.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ListComponent, RouterOutlet],
})
export class MasterDetailsCvComponent {
  private cvService = inject(CvService);
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);

  private cvsResource = this.cvService.getCvsResource();

  readonly isLoading = this.cvsResource.isLoading;
  readonly cvs = computed(() =>
    this.cvsResource.error() ? this.cvService.getFakeCvs() : this.cvsResource.value()
  );

  readonly hasDetail = signal(false);

  onDetailClosed() {
    this.hasDetail.set(false);
    this.cvsResource.reload();
  }

  onSelectCv(cv: Cv) {
    this.router.navigate([cv.id], { relativeTo: this.activatedRoute });
  }
}
