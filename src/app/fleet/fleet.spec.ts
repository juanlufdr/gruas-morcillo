import { ComponentFixture, TestBed } from '@angular/core/testing';

import { byText } from '../../testing/dom';
import { Fleet } from './fleet';

const PREVIOUS = '❮';
const NEXT = '❯';

describe('Fleet', () => {
  let component: Fleet;
  let fixture: ComponentFixture<Fleet>;
  let page: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Fleet]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Fleet);
    component = fixture.componentInstance;
    page = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  // Solo el nombre: las miniaturas pueden usar ficheros de otra carpeta.
  function fileName(image: Element): string {
    return image.getAttribute('src')!.split('/').pop()!;
  }

  // La primera imagen es la foto grande; las demás, las miniaturas.
  function photo(): string {
    return fileName(page.querySelectorAll('img')[0]);
  }

  function thumbnails(): HTMLImageElement[] {
    return Array.from(page.querySelectorAll('img')).slice(1);
  }

  /** Foto de la miniatura en esa posición; -1 es la última. */
  function thumbnailPhoto(index: number): string {
    return fileName(thumbnails().at(index)!);
  }

  function click(element: HTMLElement): void {
    element.click();
    fixture.detectChanges();
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should move to the next and the previous photo', () => {
    expect(thumbnailPhoto(0)).not.toBe(thumbnailPhoto(1));
    expect(photo()).toBe(thumbnailPhoto(0));

    click(byText(page, NEXT));
    expect(photo()).toBe(thumbnailPhoto(1));

    click(byText(page, PREVIOUS));
    expect(photo()).toBe(thumbnailPhoto(0));
  });

  it('should go round from the first photo to the last and back', () => {
    expect(thumbnailPhoto(-1)).not.toBe(thumbnailPhoto(0));

    click(byText(page, PREVIOUS));
    expect(photo()).toBe(thumbnailPhoto(-1));

    click(byText(page, NEXT));
    expect(photo()).toBe(thumbnailPhoto(0));
  });

  it('should show the chosen thumbnail and continue from it', () => {
    click(thumbnails()[4]);
    expect(photo()).toBe(thumbnailPhoto(4));

    click(byText(page, NEXT));
    expect(photo()).toBe(thumbnailPhoto(5));
  });
});
