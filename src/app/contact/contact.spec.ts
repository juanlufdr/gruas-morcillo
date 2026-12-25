import { provideRouter } from '@angular/router';
import { provideHttpClient, withXhr } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { byField, byText, visibleText } from '../../testing/dom';
import { Contact } from './contact';

const ERRORS = [
  'El nombre es obligatorio.',
  'El email es obligatorio.',
  'El mensaje es obligatorio.',
  'Debes aceptar la política de privacidad.',
];
const INVALID_EMAIL_ERROR = 'El email no es válido.';
const MESSAGE =
  'Mensaje de prueba: necesito una grúa para trasladar mi coche desde Mérida hasta un taller de Don Benito.';

describe('Contact', () => {
  let component: Contact;
  let fixture: ComponentFixture<Contact>;
  let http: HttpTestingController;
  let page: HTMLElement;

  beforeEach(async () => {
    // El componente escribe en consola los datos y la respuesta del envío.
    vi.spyOn(console, 'log').mockImplementation(() => {});
    vi.spyOn(console, 'error').mockImplementation(() => {});

    await TestBed.configureTestingModule({
      imports: [Contact],
      providers: [provideRouter([]), provideHttpClient(withXhr()), provideHttpClientTesting()],
    })
    .compileComponents();

    fixture = TestBed.createComponent(Contact);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    page = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  function type(name: string, value: string): void {
    const field = byField(page, name);
    field.value = value;
    field.dispatchEvent(new Event('input'));
  }

  function fillForm(email = 'visitante@example.com'): void {
    type('name', 'Ana Visitante');
    type('email', email);
    type('message', MESSAGE);
    byField(page, 'privacyPolicyAccepted').click();
  }

  function send(): void {
    byText(page, 'Enviar').click();
    fixture.detectChanges();
  }

  function sentRequest() {
    return http.expectOne((request) =>
      request.url.startsWith('https://formsubmit.co/'),
    );
  }

  function expectFilledForm(): void {
    expect(byField(page, 'name').value).toBe('Ana Visitante');
    expect(byField(page, 'email').value).toBe('visitante@example.com');
    expect(byField(page, 'message').value).toBe(MESSAGE);
    expect((byField(page, 'privacyPolicyAccepted') as HTMLInputElement).checked).toBe(true);
  }

  it('should create', () => {
    expect(component).toBeTruthy();
    http.verify();
  });

  it('should show the main phone number', () => {
    expect(visibleText(page)).toMatch(/(?<!\d)637143694(?!\d)/);
    http.verify();
  });

  it('should show the required errors and not send an empty form', () => {
    for (const error of ERRORS) {
      expect(visibleText(page)).not.toContain(error);
    }

    send();

    for (const error of ERRORS) {
      expect(visibleText(page)).toContain(error);
    }
    http.expectNone(() => true);
    http.verify();
  });

  it('should not send a badly written email', () => {
    fillForm('correo-mal-escrito');

    send();

    expect(visibleText(page)).toContain(INVALID_EMAIL_ERROR);
    http.expectNone(() => true);
    http.verify();
  });

  it('should send the data once and empty the form', () => {
    fillForm();

    send();

    const request = sentRequest();
    expect(request.request.method).toBe('POST');
    expect(request.request.url).toMatch(/\/manuel_mv@hotmail\.es$/);
    const body = new URLSearchParams(String(request.request.body));
    expect(body.get('nombre')).toBe('Ana Visitante');
    expect(body.get('email')).toBe('visitante@example.com');
    expect(body.get('mensaje')).toBe(MESSAGE);

    request.flush('OK');
    fixture.detectChanges();

    for (const name of ['name', 'email', 'message']) {
      expect(byField(page, name).value).toBe('');
    }
    expect((byField(page, 'privacyPolicyAccepted') as HTMLInputElement).checked).toBe(false);
    for (const error of [...ERRORS, INVALID_EMAIL_ERROR]) {
      expect(visibleText(page)).not.toContain(error);
    }
    http.verify();
  });

  it('should keep the data and allow retrying when sending fails', () => {
    fillForm();
    send();

    sentRequest().flush('Error', { status: 500, statusText: 'Server Error' });
    fixture.detectChanges();

    expectFilledForm();

    send();
    sentRequest().flush('OK');
    http.verify();
  });
});
