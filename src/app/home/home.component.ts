import { Component, OnInit } from '@angular/core';
import { ScreenShotService } from '../services/screen-shot.service';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  isCapturing: boolean = false;

  constructor(private screenshotService: ScreenShotService) { }

  ngOnInit(): void {
    //test API call
    this.screenshotService.getResponseFromApi().subscribe({
      next: (response) => {
        console.log('API Response:', response);
      },
      error: (error) => {
        console.error('Error fetching API response:', error);
      }
    });
  }

  captureScreenshot(): void {
    this.isCapturing = true;

    // Dynamically extract HTML content from DOM
    const htmlContent = this.extractHtmlContent();

    // Dynamically extract CSS content
    const cssContent = this.extractCssContent();

    console.log('Extracted HTML:', htmlContent);
    console.log('Extracted CSS:', cssContent);

    // Call the service to capture screenshot on backend
    this.screenshotService.captureScreenShot(htmlContent, cssContent, '.my-container').subscribe({
      next: (response) => {
        if (response.success) {
          console.log('Screenshot captured successfully!');
          alert('screenshot captured successfully!');
        }
        this.isCapturing = false;
      },
      error: (error) => {
        console.error('Error capturing screenshot:', error);
        this.isCapturing = false;
      }
    });
  }

  private extractHtmlContent(): string {
    const containerElement = document.querySelector('.my-container');

    if (!containerElement) {
      console.error('Container element not found');
      return '';
    }

    // Get the outer HTML of the container
    // This includes all the current state, including form values
    let htmlContent = containerElement.outerHTML;

    return htmlContent;
  }

  private extractCssContent(): string {
    const stylesheets = Array.from(document.styleSheets);
    let css = '';

    stylesheets.forEach((sheet) => {
      try {
        if (sheet.href) return; // skip Bootstrap CDN — backend loads that
        const rules = Array.from(sheet.cssRules);
        rules.forEach((rule) => {
          css += rule.cssText + '\n';
        });
      } catch (e) { }
    });

    return css;
  }
}
