import { provideHttpClient, withXhr } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { byText, visibleText } from '../../testing/dom';
import { Home } from './home';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;
  let http: HttpTestingController;
  let page: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideHttpClient(withXhr()), provideHttpClientTesting()],
    })
    .compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    page = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  function servicesRequest() {
    return http.expectOne((request) =>
      request.url.endsWith('assets/jsons/services.json'),
    );
  }

  it('should create', () => {
    servicesRequest().flush([]);
    http.verify();

    expect(component).toBeTruthy();
  });

  it('should show every service once the data arrives', () => {
    const services = [
      { title: 'Primer servicio', description: 'Primera descripción', icon: 'a' },
      { title: 'Segundo servicio', description: 'Segunda descripción', icon: 'b' },
    ];

    servicesRequest().flush(services);
    fixture.detectChanges();
    http.verify();

    for (const service of services) {
      expect(visibleText(page)).toContain(service.title);
      expect(visibleText(page)).toContain(service.description);
    }
  });

  describe('contact controls', () => {
    /** Número marcado, sin contar otros datos como el texto del mensaje. */
    function phoneNumberOf(destination: string): string {
      const url = new URL(destination);
      const number =
        url.hostname === 'api.whatsapp.com'
          ? (url.searchParams.get('phone') ?? '')
          : url.pathname;
      return number.replace(/\D/g, '');
    }

    /** A dónde lleva un control, sea un enlace o un botón. */
    function destinationOf(label: string): string {
      const control = byText(page, label);
      const link = control.closest('a[href]');
      if (link) {
        return link.getAttribute('href') ?? '';
      }

      const open = vi.spyOn(window, 'open').mockReturnValue(null);
      const location = { href: '' };
      vi.stubGlobal('location', location);
      control.click();
      return String(open.mock.calls[0]?.[0] ?? location.href);
    }

    beforeEach(() => {
      servicesRequest().flush([]);
      http.verify();
    });

    it('should call the main phone number', () => {
      const destination = destinationOf('Contactar por teléfono');

      expect(destination).toMatch(/^tel:/);
      expect(phoneNumberOf(destination)).toBe('34637143694');
    });

    it('should open WhatsApp with the main phone number', () => {
      const destination = destinationOf('Contactar por WhatsApp');

      expect(destination).toMatch(/^https:\/\/(wa\.me|api\.whatsapp\.com)\//);
      expect(phoneNumberOf(destination)).toBe('34637143694');
    });
  });
});
