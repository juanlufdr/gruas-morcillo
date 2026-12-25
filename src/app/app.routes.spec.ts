import { provideHttpClient, withXhr } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { About } from './about/about';
import { routes } from './app.routes';
import { Contact } from './contact/contact';
import { CookiePolicy } from './cookie-policy/cookie-policy';
import { Fleet } from './fleet/fleet';
import { Home } from './home/home';
import { LegalNotice } from './legal-notice/legal-notice';
import { PrivacyPolicy } from './privacy-policy/privacy-policy';

interface Page {
  url: string;
  component: Type<unknown>;
  title: string;
  description: string;
  canonical: string;
}

const PAGES: Page[] = [
  {
    url: '/home',
    component: Home,
    title: 'Grúas Morcillo | Transporte de vehículos en Extremadura',
    description:
      'Servicios 24/7 de grúas, transporte de vehículos y auxilio en carretera en Don Benito, Badajoz y toda Extremadura.',
    canonical: 'https://gruasmorcillo.com',
  },
  {
    url: '/about-us',
    component: About,
    title: 'Grúas Morcillo | ¿Quiénes somos?',
    description:
      'Conoce la historia de Grúas Morcillo, nuestra experiencia desde 2010 y cómo ayudamos a conductores y aseguradoras en Extremadura.',
    canonical: 'https://gruasmorcillo.com/#/about-us',
  },
  {
    url: '/contact',
    component: Contact,
    title: 'Grúas Morcillo | Contacto y atención 24h',
    description:
      'Contacta con Grúas Morcillo para solicitar presupuestos, asistencia urgente o información sobre transporte de vehículos en Extremadura.',
    canonical: 'https://gruasmorcillo.com/#/contact',
  },
  {
    url: '/fleet',
    component: Fleet,
    title: 'Grúas Morcillo | Flota de vehículos',
    description:
      'Descubre la flota portavehículos y camiones grúa con los que operamos para cubrir rescates y transporte especializado en Extremadura.',
    canonical: 'https://gruasmorcillo.com/#/fleet',
  },
  {
    url: '/legal-notice',
    component: LegalNotice,
    title: 'Grúas Morcillo | Aviso legal',
    description:
      'Consulta el aviso legal de Grúas Morcillo: datos fiscales, condiciones de uso de la web y obligaciones del usuario.',
    canonical: 'https://gruasmorcillo.com/#/legal-notice',
  },
  {
    url: '/privacy-policy',
    component: PrivacyPolicy,
    title: 'Grúas Morcillo | Política de privacidad',
    description:
      'Información sobre el tratamiento de datos personales, finalidades y derechos de los usuarios de Grúas Morcillo.',
    canonical: 'https://gruasmorcillo.com/#/privacy-policy',
  },
  {
    url: '/cookie-policy',
    component: CookiePolicy,
    title: 'Grúas Morcillo | Política de cookies',
    description:
      'Conoce cómo utiliza Grúas Morcillo las cookies para mejorar la experiencia de navegación y cómo gestionarlas.',
    canonical: 'https://gruasmorcillo.com/#/cookie-policy',
  },
];

describe('routes', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        provideHttpClient(withXhr()),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpTestingController);

    // El documento se comparte entre tests: sin valores de la página anterior.
    document.title = '';
    document.head
      .querySelectorAll('meta[name="description"], link[rel="canonical"]')
      .forEach((element) => element.remove());
  });

  /** La portada pide sus servicios al abrirse. */
  function answerPendingRequests(): void {
    http.match(() => true).forEach((request) => request.flush([]));
    http.verify();
  }

  async function visit(url: string, component: Type<unknown>): Promise<void> {
    const harness = await RouterTestingHarness.create();
    // Falla si la dirección muestra otro componente.
    await harness.navigateByUrl(url, component);
    answerPendingRequests();
  }

  it('should redirect the empty address to the home page', async () => {
    await visit('/', Home);

    expect(TestBed.inject(Router).url).toBe('/home');
  });

  it.each(PAGES)('should show the page at $url', async ({ url, component }) => {
    await visit(url, component);

    expect(TestBed.inject(Router).url).toBe(url);
  });

  it.each(PAGES)(
    'should set the SEO of $url',
    async ({ url, component, title, description, canonical }) => {
      await visit(url, component);

      expect(document.title).toBe(title);
      expect(
        document.head.querySelector('meta[name="description"]')?.getAttribute('content'),
      ).toBe(description);
      expect(
        document.head.querySelector('link[rel="canonical"]')?.getAttribute('href'),
      ).toBe(canonical);
    },
  );
});
