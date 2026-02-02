import { Component, inject } from '@angular/core';
import { LanguageService } from '../../services/language';

@Component({
  selector: 'app-fund',
  imports: [],
  templateUrl: './fund.html',
  styleUrl: './fund.css',
})
export class Fund {
  langService = inject(LanguageService);
  t = this.langService.translations;
}
