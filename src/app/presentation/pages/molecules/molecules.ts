import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { 
  ButtonGroupData, 
  ButtonGroupMolecule, 
  ContainerAtom, 
  NavLink, 
  NavLinkMolecule,
  ButtonAtom
} from '@brejcha13320/design-system-bootstrap';

import { FormFieldMolecule } from './interfaces/form-field-molecule.interface';
import { SearchFieldMolecule } from './interfaces/search-field-molecule.interface';

@Component({
  standalone: true,
  templateUrl: './molecules.html',
  imports: [
    CommonModule,
    ContainerAtom,
    ButtonGroupMolecule,
    NavLinkMolecule,
    ButtonAtom
  ],
})
export class Molecules {

  buttonsGroupData: ButtonGroupData[] = [
    { idButton: 'idButtonPrimary', type: 'primary', text: 'Text Primary' },
    { idButton: 'idButtonSecondary', type: 'secondary', text: 'Text Secondary' },
    { idButton: 'idButtonSuccess', type: 'success', text: 'Text Success' },
    { idButton: 'idButtonDanger', type: 'danger', text: 'Text Danger' },
    { idButton: 'idButtonWarning', type: 'warning', text: 'Text Warning' },
    { idButton: 'idButtonInfo', type: 'info', text: 'Text Info' },
    { idButton: 'idButtonLight', type: 'light', text: 'Text Light' },
    { idButton: 'idButtonDark', type: 'dark', text: 'Text Dark' },
  ];

  navLinks: NavLink[] = [
    { text: 'Link 1', url: '/atoms' },
    { text: 'Link 2', url: '/molecules' },
    { text: 'Link 3', url: '/organisms' },
  ];

  formFields: FormFieldMolecule[] = [
    {
      id: 'username',
      label: 'Username',
      placeholder: 'Enter username',
      checkboxLabel: 'Remember me'
    }
  ];

  searchFields: SearchFieldMolecule[] = [
    {
      id: 'search',
      placeholder: 'Search...',
      buttonId: 'searchButton'
    }
  ];

  onSearch(id: string) {
    alert(`Search triggered: ${id}`);
  }

  onClick(idButton: string){
    alert(`Click en el Boton de Grupo ${idButton}`);
  }

}