import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';

import { IndexModule } from './pages/index/index-module';
import { PortfolioModule } from './pages/portfolio/portfolio-module';
import { MenuComponent } from './shared/menu/menu.component';

@NgModule({
  declarations: [App, MenuComponent],
  imports: [BrowserModule, AppRoutingModule, IndexModule, PortfolioModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
