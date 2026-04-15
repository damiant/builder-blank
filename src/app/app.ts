import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DOCUMENT } from '@angular/common';
import { inject } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('builder-blank');
  private doc = inject(DOCUMENT);
  protected readonly currentUrl = signal(this.doc.defaultView?.location.href ?? '');
}
