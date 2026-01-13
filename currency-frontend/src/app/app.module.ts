import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { AppComponent } from './app';
import { ConverterComponent } from './components/converter/converter';
import { HistoryComponent } from './components/history/history';
import { LoaderDirective } from './directives/loader';

@NgModule({
  declarations: [
    AppComponent,
    LoaderDirective
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    FormsModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    ConverterComponent,
    HistoryComponent
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
