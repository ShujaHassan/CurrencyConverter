import { Component } from '@angular/core';
import { ConverterComponent } from './components/converter/converter';
import { HistoryComponent } from './components/history/history';
import { LoaderDirective } from './directives/loader';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ConverterComponent,
    HistoryComponent,
    LoaderDirective
  ],
  template: `
    <div class="app">
  <h1>Currency Converter App</h1>

  <div class="row">
    <div class="layout">  
      <div class="col">

          <app-converter></app-converter>
        </div>

        <div class="col">
          <app-history></app-history>
        </div>
      </div>  
  </div>
</div>
  `
})
export class AppComponent {}
