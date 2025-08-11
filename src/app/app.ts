import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppHeader } from "./app-header/app-header";
import { AppFooter } from "./app-footer/app-footer";

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [RouterOutlet, AppHeader, AppFooter]
})
export class App {
  protected readonly title = signal('SkillForge');
}
