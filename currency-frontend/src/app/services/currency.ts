import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CurrencyService {
  private apiUrl = 'https://YOUR-BACKEND.onrender.com/currency'; // 👈 NestJS backend URL
  private historyKey = 'currency_history';

  constructor(private http: HttpClient) {}

  // Get all available currencies
  getCurrencies(): Observable<{ code: string, rate: number }[]> {
  return this.http.get<Record<string, number>>(`${this.apiUrl}/currencies`)
    .pipe(
      map(res => Object.entries(res).map(([code, rate]) => ({ code, rate })))
    );
}

  // Convert currency
  convert(from: string, to: string, amount: number, date: string): Observable<number> {
    return this.http.get<{ result: number }>(
      `${this.apiUrl}/convert?from=${from}&to=${to}&amount=${amount}&date=${date}`
    ).pipe(map(res => res.result));
  }

  // Save conversion history in localStorage
  saveHistory(record: any) {
    const history = JSON.parse(localStorage.getItem(this.historyKey) || '[]');
    history.unshift(record);
    localStorage.setItem(this.historyKey, JSON.stringify(history));
  }

  // Get saved history
  getHistory(): any[] {
    return JSON.parse(localStorage.getItem(this.historyKey) || '[]');
  }
}
