import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class CurrencyService {
  private apiUrl = 'https://open.er-api.com/v6/latest';

  constructor(private http: HttpService) {}

  async getCurrencies(): Promise<string[]> {
  try {
    const response: any = await firstValueFrom(
      this.http.get(`${this.apiUrl}/PKR`) // ya USD, jaisa base chahiye
    );

    console.log('API response:', response.data); // ✅ console me dekho data

    // check karo ki response.data.rates exist karta hai
    if (!response.data || !response.data.rates) {
      console.warn('Rates not found in API response');
      return [];
    }

    // Object.keys se array of currency codes milega
    return Object.keys(response.data.rates);

  } catch (err) {
    console.error('Error fetching currencies:', err.message);
    return [];
  }
}



  async convert(from: string, to: string, amount: number): Promise<number | null> {
  try {
    // Get latest rates for the "from" currency
    const response: any = await firstValueFrom(
      this.http.get(`${this.apiUrl}/${from}`)
    );

    // Fetch the target currency rate
    const rate: number | undefined = response.data.rates[to];

    if (rate === undefined) {
      console.warn(`Rate not found for ${to}`);
      return null;
    }

    return rate * amount;

  } catch (err) {
    console.error('Error converting currency:', err.message);
    return null;
  }
}
}


