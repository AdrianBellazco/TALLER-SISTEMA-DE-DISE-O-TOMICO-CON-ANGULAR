import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  ContainerAtom,
  NavbarConfig,
  NavbarOrganism,
  ButtonAtom
} from '@brejcha13320/design-system-bootstrap';

import { UserFormOrganism } from './interfaces/user-form-organism.interface';

@Component({
  selector: 'app-organisms',
  standalone: true,
  templateUrl: './organisms.html',
  imports: [
    CommonModule,
    NavbarOrganism,
    ContainerAtom,
    ButtonAtom
  ],
})
export class Organisms {

  navbarConfig: NavbarConfig = {
    title: 'Taller Sistema de Diseño',
    iconConfig: {
      icon: 'bootstrap',
      size: 2
    },
    navLinks: [
      { text: 'Átomos', url: '/atoms' },
      { text: 'Moléculas', url: '/molecules' },
      { text: 'Organismos', url: '/organisms' },
    ]
  };

  userForms: UserFormOrganism[] = [
    {
      usernameId: 'username',
      usernameLabel: 'Username',
      usernamePlaceholder: 'Enter username',
      rememberLabel: 'Remember me',
      searchPlaceholder: 'Search...',
      buttonId: 'submitButton'
    }
  ];

  onSubmit(id: string) {
    alert(`Form submitted: ${id}`);
  }

}