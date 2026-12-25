import { provideRouter, Router } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { allByText } from '../../testing/dom';
import { routes } from '../app.routes';
import { Header } from './header';

/** La hamburguesa no tiene texto ni nombre accesible. */
const MENU_TOGGLE = '.header-mobile-navbar__menu';

const OPTIONS = [
  { label: 'Sobre nosotros', url: '/about-us' },
  { label: 'Flota', url: '/fleet' },
  { label: 'Contacto', url: '/contact' },
];

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;
  let page: HTMLElement;

  beforeEach(async () => {
    // El menú escribe en consola al abrirse y cerrarse.
    vi.spyOn(console, 'log').mockImplementation(() => {});

    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [provideRouter(routes)],
    })
    .compileComponents();

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    page = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  // jsdom no aplica los estilos: las opciones de escritorio siempre están,
  // así que las del menú móvil son las que aparecen de más.
  function openMenu(): void {
    page.querySelector<HTMLElement>(MENU_TOGGLE)?.click();
    fixture.detectChanges();
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it.each(OPTIONS)(
    'should open the mobile menu, go to $label and close it',
    async ({ label, url }) => {
      const desktop = OPTIONS.map((option) => allByText(page, option.label));
      desktop.forEach((elements) => expect(elements).toHaveLength(1));

      openMenu();
      for (const option of OPTIONS) {
        expect(allByText(page, option.label)).toHaveLength(2);
      }
      const added = allByText(page, label).find(
        (element) => !desktop.flat().includes(element),
      )!;

      added.click();
      await fixture.whenStable();
      fixture.detectChanges();

      expect(TestBed.inject(Router).url).toBe(url);
      expect(allByText(page, label)).toHaveLength(1);
    },
  );
});
