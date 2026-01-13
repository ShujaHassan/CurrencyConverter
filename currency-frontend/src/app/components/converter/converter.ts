import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CurrencyService } from '../../services/currency';

@Component({
  selector: 'app-converter',
  standalone: true,
  imports: [CommonModule, FormsModule, MatSelectModule, MatProgressSpinnerModule],
  templateUrl: './converter.html',
  styleUrls: ['./converter.css']
})
export class ConverterComponent {
  currencies: any;
  fromCurrency = '';
  toCurrency = '';
  amount = 1;
  result: number | null = null;
  isLoading = false;
  date = new Date().toISOString().split('T')[0];

  constructor(private currencyService: CurrencyService) {
    this.loadCurrencies();
  }

  loadCurrencies() {
  this.currencyService.getCurrencies().subscribe({
    next: data => {
      console.log('FRONTEND DATA:', data);
      this.currencies = data;
      // Convert backend object to array of { code, rate }
      // this.currencies = Object.entries(data).map(([code, rate]: [string, any]) => ({
      //   code,
      //   rate
      // }));
    },
    error: err => console.error('Failed to load currencies:', err)
  });
}


  convert() {
    if (!this.fromCurrency || !this.toCurrency) return;

    this.isLoading = true;

    this.currencyService.convert(this.fromCurrency, this.toCurrency, this.amount, this.date)
      .subscribe({
        next: (res: number) => {
          this.result = res;
          console.log("Our Resuklt: ",res);
          console.log("Our Final Result: ",this.result);

          // Save history
          this.currencyService.saveHistory({
            from: this.fromCurrency,
            to: this.toCurrency,
            amount: this.amount,
            result: this.result,
            date: new Date()
          });

          this.isLoading = false;
        },
        error: () => {
          this.isLoading = false;
          alert('Conversion failed');
        }
      });
  }
}
