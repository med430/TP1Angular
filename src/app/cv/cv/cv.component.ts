import { Component, ChangeDetectionStrategy, inject } from "@angular/core";
import { LoggerService } from "../../services/logger.service";
import { ToastrService } from "ngx-toastr";
import { CvService } from "../services/cv.service";
import { Cv } from "../model/cv";
import { ListComponent } from "../list/list.component";
import { CvCardComponent } from "../cv-card/cv-card.component";
import { EmbaucheComponent } from "../embauche/embauche.component";
import { UpperCasePipe, DatePipe } from "@angular/common";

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

  readonly cvs = this.cvService.cvs;
  readonly selectedCv = this.cvService.selectedCv;
  readonly isLoading = this.cvService.isLoading;

  date = new Date();

  constructor() {
    this.logger.logger("je suis le cvComponent");
    this.toastr.info("Bienvenu dans notre CvTech");
  }

  selectCv(cv: Cv) {
    this.cvService.selectCv(cv);
  }
}