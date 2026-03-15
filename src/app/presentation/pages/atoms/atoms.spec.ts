import { Atoms } from './atoms';

describe('Atoms Component', () => {

  let component: Atoms;

  beforeEach(() => {
    component = new Atoms();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should contain input atoms', () => {
    expect(component.inputs.length).toBeGreaterThan(0);
  });

  it('should contain checkbox atoms', () => {
    expect(component.checkboxes.length).toBeGreaterThan(0);
  });

  it('should trigger button click', () => {
    const spy = jest.spyOn(window, 'alert').mockImplementation();
    
    component.onClick('testButton');

    expect(spy).toHaveBeenCalledWith('Click en el Boton testButton');

    spy.mockRestore();
  });

});