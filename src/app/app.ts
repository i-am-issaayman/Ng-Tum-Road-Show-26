import { Component } from '@angular/core';
import { TrackerComponent } from './tracker/tracker';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TrackerComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  title = 'tum-class-tracker';
}