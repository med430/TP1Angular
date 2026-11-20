import {Component, ChangeDetectionStrategy, inject, effect, computed} from "@angular/core";
import { LoggerService } from "../../services/logger.service";
import { ToastrService } from "ngx-toastr";
import { CvService } from "../services/cv.service";
import { Cv } from "../model/cv";
import { ListComponent } from "../list/list.component";
import { CvCardComponent } from "../cv-card/cv-card.component";
import { EmbaucheComponent } from "../embauche/embauche.component";
import { UpperCasePipe, DatePipe } from "@angular/common";
import {EmbaucheService} from "../services/embauche.service";

@Component({
  selector: "app-cv",
  templateUrl: "./cv.component.html",
  styleUrls: ["./cv.component.css"],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ListComponent, CvCardComponent, EmbaucheComponent, UpperCasePipe, DatePipe],
})
export class CvComponent {
  private logger = inject(LoggerService);
  private toastr = inject(ToastrService);
  private cvService = inject(CvService);

  private embaucheService = inject(EmbaucheService);
  readonly hasEmbauchees = computed(() => this.embaucheService.embauchees().length > 0);

  private cvsResource = this.cvService.getCvsResource();

  readonly isLoading = this.cvsResource.isLoading;
  readonly cvs = computed(() =>
    this.cvsResource.error() ? this.cvService.getFakeCvs() : this.cvsResource.value()
  );
  readonly selectedCv = this.cvService.selectedCv;

  date = new Date();

  constructor() {
    effect(() => {
      if (this.cvsResource.error()) {
        this.toastr.error(`
          Attention!! Les données sont fictives, problème avec le serveur.
          Veuillez contacter l'admin.`);
      }
    });

    this.logger.logger("je suis le cvComponent");
    this.toastr.info("Bienvenu dans notre CvTech");
  }

  selectCv(cv: Cv) {
    this.cvService.selectCv(cv);
  }
}
