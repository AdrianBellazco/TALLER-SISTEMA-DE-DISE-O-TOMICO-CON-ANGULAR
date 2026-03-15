import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Organisms } from './organisms';

describe('Organisms Component', () => {

  let component: Organisms;
  let fixture: ComponentFixture<Organisms>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [Organisms]
    }).compileComponents();

    fixture = TestBed.createComponent(Organisms);
    component = fixture.componentInstance;
    fixture.detectChanges();

  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should contain navbar configuration', () => {

    expect(component.navbarConfig).toBeDefined();

    expect(component.navbarConfig.title)
      .toBe('Taller Sistema de Diseño');

  });

  it('should have navigation links', () => {

    expect(component.navbarConfig.navLinks.length)
      .toBeGreaterThan(0);

  });

  it('should contain user form data', () => {

    expect(component.userForms.length)
      .toBeGreaterThan(0);

    expect(component.userForms[0].usernameId)
      .toBe('username');

  });

  it('should call onSubmit correctly', () => {

    const spy = jest.spyOn(window, 'alert').mockImplementation();

    component.onSubmit('submitButton');

    expect(spy).toHaveBeenCalledWith('Form submitted: submitButton');

  });

});