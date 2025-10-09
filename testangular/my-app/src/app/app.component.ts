import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'my-app';
  menuOpen = false;
  modalOpen = false;

  mapModalOpen = false;
  selectedCity: string | null = null;
  mapUrlSafe: SafeResourceUrl | null = null;

  constructor(private sanitizer: DomSanitizer) {}

  getLocalTime(timezone: string): string {
    try {
      return new Intl.DateTimeFormat('ro-RO', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: timezone
      }).format(new Date());
    } catch {
      return '-';
    }
  }

  openMapModal(city: string) {
    this.selectedCity = city;
    const cityMap: {[key: string]: string} = {
      'Paris': 'https://www.google.com/maps?q=Paris&output=embed',
      'New York': 'https://www.google.com/maps?q=New+York&output=embed',
      'Tokyo': 'https://www.google.com/maps?q=Tokyo&output=embed',
      'Sydney': 'https://www.google.com/maps?q=Sydney&output=embed',
      'Rio de Janeiro': 'https://www.google.com/maps?q=Rio+de+Janeiro&output=embed',
      'London': 'https://www.google.com/maps?q=London&output=embed',
      'Berlin': 'https://www.google.com/maps?q=Berlin&output=embed',
      'Rome': 'https://www.google.com/maps?q=Rome&output=embed',
      'Moscow': 'https://www.google.com/maps?q=Moscow&output=embed',
      'Madrid': 'https://www.google.com/maps?q=Madrid&output=embed',
      'Toronto': 'https://www.google.com/maps?q=Toronto&output=embed',
      'Beijing': 'https://www.google.com/maps?q=Beijing&output=embed',
      'Dubai': 'https://www.google.com/maps?q=Dubai&output=embed',
      'Bangkok': 'https://www.google.com/maps?q=Bangkok&output=embed',
      'Cape Town': 'https://www.google.com/maps?q=Cape+Town&output=embed',
      'București': 'https://www.google.com/maps?q=Bucharest&output=embed'
    };
    this.mapUrlSafe = this.sanitizer.bypassSecurityTrustResourceUrl(cityMap[city] || '');
    this.mapModalOpen = true;
  }

  closeMapModal() {
    this.mapModalOpen = false;
    this.selectedCity = null;
    this.mapUrlSafe = null;
  }
}
