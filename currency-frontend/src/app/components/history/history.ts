import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CurrencyService } from '../../services/currency';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './history.html',
  styleUrls: ['./history.css']
})
export class HistoryComponent {
  history: any[] = [];

  constructor(private currencyService: CurrencyService) {
    this.history = this.currencyService.getHistory();
  }
}
