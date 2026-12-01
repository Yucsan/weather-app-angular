import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService, WeatherData, ForecastData } from '../services/weather';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './weather.component.html',
  styleUrls: ['./weather.component.scss']
})
export class WeatherComponent implements OnInit {
  // Propiedades existentes
  weatherData: WeatherData | null = null;
  city: string = '';
  loading: boolean = false;
  error: string = '';

  // NUEVAS propiedades para funcionalidad extendida
  forecastData: ForecastData | null = null;
  loadingForecast: boolean = false;
  showDetailedView: boolean = false;
  showForecast: boolean = false;
  selectedDay: number = 0; // Para navegación entre días del pronóstico
  isAutoLocating: boolean = false; // Para distinguir carga automática de manual
  currentCoords: {lat: number, lon: number} | null = null; // Para guardar coordenadas cuando se usa geolocalización

  constructor(private weatherService: WeatherService) {}

  ngOnInit(): void {
    this.isAutoLocating = true;
    this.getCurrentLocation();
  }

  // Método existente mejorado
  searchWeather(): void {
    if (!this.city.trim()) {
      this.error = 'Por favor ingresa una ciudad';
      return;
    }

    this.loading = true;
    this.error = '';
    this.isAutoLocating = false; // This is a manual search
    this.currentCoords = null; // Limpiar coordenadas al buscar por ciudad
    
    // Limpiar datos anteriores
    this.weatherData = null;
    this.forecastData = null;

    this.weatherService.getWeather(this.city).subscribe({
      next: (data: WeatherData) => {
        this.weatherData = data;
        this.loading = false;
        
        // Automáticamente cargar pronóstico si se obtiene el clima actual
        if (this.showForecast) {
          this.loadForecast();
        }
      },
      error: (err) => {
        this.error = 'Error al obtener el clima. Verifica el nombre de la ciudad.';
        this.loading = false;
        console.error('Error:', err);
      }
    });
  }

  // NUEVO: Método para cargar pronóstico detallado
  loadForecast(): void {
    if (!this.city.trim()) return;

    this.loadingForecast = true;
    this.weatherService.getForecast(this.city).subscribe({
      next: (data: ForecastData) => {
        this.forecastData = data;
        this.loadingForecast = false;
      },
      error: (err) => {
        console.error('Error loading forecast:', err);
        this.loadingForecast = false;
      }
    });
  }

  // Método existente mejorado
  getCurrentLocation(): void {
    if (navigator.geolocation) {
      // If this is a manual call (button click), reset the auto-locating flag
      if (!this.isAutoLocating) {
        this.isAutoLocating = false;
      }
      this.loading = true;
      this.error = '';
      this.weatherData = null;
      this.forecastData = null;
      
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          this.currentCoords = {lat, lon}; // Guardar coordenadas
          this.getWeatherByCoords(lat, lon);
        },
        (error) => {
          console.error('Error obteniendo ubicación:', error);
          this.error = 'No se pudo obtener tu ubicación';
          this.loading = false;
          this.isAutoLocating = false;
        }
      );
    } else {
      this.error = 'La geolocalización no está disponible en este navegador';
      this.isAutoLocating = false;
    }
  }

  // Método existente mejorado
  getWeatherByCoords(lat: number, lon: number): void {
    this.loading = true;
    this.weatherData = null;
    this.forecastData = null;

    this.weatherService.getCurrentWeather(lat, lon).subscribe({
      next: (data: WeatherData) => {
        this.weatherData = data;
        this.loading = false;
        this.isAutoLocating = false;

        // Si está activado el pronóstico, cargarlo por coordenadas
        if (this.showForecast) {
          this.loadForecastByCoords(lat, lon);
        }
      },
      error: (err) => {
        this.error = 'Error al obtener el clima de tu ubicación';
        this.loading = false;
        this.isAutoLocating = false;
        console.error('Error:', err);
      }
    });
  }

  // NUEVO: Cargar pronóstico por coordenadas
  loadForecastByCoords(lat: number, lon: number): void {
    this.loadingForecast = true;
    this.weatherService.getForecastByCoords(lat, lon).subscribe({
      next: (data: ForecastData) => {
        this.forecastData = data;
        this.loadingForecast = false;
      },
      error: (err) => {
        console.error('Error loading forecast by coords:', err);
        this.loadingForecast = false;
      }
    });
  }

  // Método existente
  clearSearch(): void {
    this.city = '';
    this.weatherData = null;
    this.forecastData = null;
    this.error = '';
    this.showDetailedView = false;
    this.showForecast = false;
    this.selectedDay = 0;
    this.isAutoLocating = false;
    this.currentCoords = null; // Limpiar coordenadas guardadas
  }

  // NUEVOS: Métodos para controlar vistas
  toggleDetailedView(): void {
    this.showDetailedView = !this.showDetailedView;
  }

  toggleForecast(): void {
    this.showForecast = !this.showForecast;
    
    if (this.showForecast && this.weatherData && !this.forecastData) {
      // Cargar pronóstico si no está cargado
      if (this.city.trim()) {
        // Si tenemos nombre de ciudad, usar método por ciudad
        this.loadForecast();
      } else if (this.currentCoords) {
        // Si tenemos coordenadas pero no ciudad, usar método por coordenadas
        this.loadForecastByCoords(this.currentCoords.lat, this.currentCoords.lon);
      }
    }
  }

  // NUEVO: Navegar entre días del pronóstico
  selectDay(dayIndex: number): void {
    this.selectedDay = dayIndex;
  }

  // NUEVOS: Métodos auxiliares para el template
  getWindDescription(): string {
    if (!this.weatherData) return '';
    
    let description = `${this.weatherData.windSpeed} km/h`;
    if (this.weatherData.windDirection) {
      description += ` ${this.weatherData.windDirection}`;
    }
    if (this.weatherData.windGust) {
      description += ` (ráfagas ${this.weatherData.windGust} km/h)`;
    }
    return description;
  }

  getVisibilityText(): string {
    if (!this.weatherData?.visibility) return 'N/A';
    return `${this.weatherData.visibility} km`;
  }

  getPressureText(): string {
    if (!this.weatherData?.pressure) return 'N/A';
    return `${this.weatherData.pressure} hPa`;
  }

  // NUEVO: Obtener día seleccionado del pronóstico
  getSelectedDayForecast() {
    if (!this.forecastData?.dailySummary) return null;
    return this.forecastData.dailySummary[this.selectedDay] || null;
  }

  // Hora actual de la ciudad consultada, para leer con los métodos UTC de Date.
  // El desfase se obtiene comparando la hora local del pronóstico con su timestamp.
  private getCityNow(): Date {
    const hour = this.forecastData?.hourlyForecast?.[0];
    const offset = hour
      ? Date.parse(hour.dateTime.replace(' ', 'T') + 'Z') - hour.timestamp * 1000
      : -new Date().getTimezoneOffset() * 60000;
    return new Date(Date.now() + offset);
  }

  // NUEVO: Formatear fecha para mostrar
  formatDate(dateString: string): string {
    const cityNow = this.getCityNow();
    const today = cityNow.toISOString().slice(0, 10);
    const tomorrow = new Date(cityNow.getTime() + 86400000).toISOString().slice(0, 10);

    if (dateString === today) {
      return 'Hoy';
    } else if (dateString === tomorrow) {
      return 'Mañana';
    } else {
      return new Date(dateString).toLocaleDateString('es-ES', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        timeZone: 'UTC'
      });
    }
  }

  // NUEVO: Formatear hora para mostrar (solo HH:mm)
  formatHour(dateTime: string): string {
    if (dateTime.includes('T')) {
      // Para formato ISO (new Date().toISOString())
      return dateTime.split('T')[1].substring(0, 5);
    }
    // Para formato normal "YYYY-MM-DD HH:mm:ss"
    return dateTime.split(' ')[1].substring(0, 5);
  }

  // NUEVO: Obtener horas filtradas del día seleccionado (filtrar horas pasadas para hoy)
  getFilteredHours() {
    const selectedDay = this.getSelectedDayForecast();
    if (!selectedDay?.hourlyData) return [];
    
    // Ocultar las horas ya pasadas; se mantiene la hora en curso
    const oneHourAgo = Date.now() / 1000 - 3600;
    return selectedDay.hourlyData.filter(hour => hour.timestamp > oneHourAgo);
  }

  // NUEVO: Estadísticas rápidas del día
  getDayStats() {
    const hours = this.getFilteredHours();
    if (hours.length === 0) return null;
    
    const temps = hours.map(h => h.temperature);
    const winds = hours.map(h => h.windSpeed);
    const humidity = hours.map(h => h.humidity);
    
    return {
      tempMin: Math.min(...temps),
      tempMax: Math.max(...temps),
      avgWind: Math.round(winds.reduce((a, b) => a + b, 0) / winds.length),
      maxWind: Math.max(...winds),
      avgHumidity: Math.round(humidity.reduce((a, b) => a + b, 0) / humidity.length)
    };
  }

  // NUEVO: Obtener hora actual formateada
  getCurrentHour(): string {
    return this.getCityNow().toISOString().slice(11, 16);
  }

  // NUEVO: Obtener mensaje de carga apropiado
  getLoadingMessage(): string {
    if (this.isAutoLocating) {
      return 'Detectando tu ubicación...';
    }
    return 'Cargando información del clima...';
  }
}