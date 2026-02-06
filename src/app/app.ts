import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "../shared/components/navbar/navbar";
import { Footer } from "../shared/components/footer/footer";
import { WhatsappButton } from "../Components/whatsapp-button/whatsapp-button";
import { FourLocationWidget } from "../Components/four-location-widget/four-location-widget";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, Footer, WhatsappButton, FourLocationWidget],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('thefourquarter');
}
