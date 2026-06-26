import { Component, OnInit } from '@angular/core';
import { WeatherService } from 'src/app/services/weather.service';

@Component({
  selector: 'app-weather',
  templateUrl: './weather.component.html',
  styleUrls: ['./weather.component.css'],
})
export class WeatherComponent implements OnInit {
  weatherData: any;

  city = 'Delhi';

  constructor(private weatherService: WeatherService) {}

  ngOnInit() {
    this.loadWeather();
  }
  loadWeather() {
    if (!this.city.trim()) {
      return;
    }

    this.weatherService.getWeather(this.city).subscribe({
      next: (res) => {
        this.weatherData = res;
      },
      error: () => {
        alert('City not found. Please try again.');
      },
    });
  }
}
