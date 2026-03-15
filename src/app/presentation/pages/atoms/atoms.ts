import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import { InputAtom } from './interface/input-atom.interface';
import { CheckboxAtom } from './interface/checkbox-atom.interface';

import {
  BadgeAtom,
  BadgeType,
  BadgeTypeText,
  ButtonAtom,
  ButtonType,
  ContainerAtom,
  IconAtom,
} from '@brejcha13320/design-system-bootstrap';

@Component({
  standalone: true,
  templateUrl: './atoms.html',
  imports: [
    BadgeAtom,
    ButtonAtom,
    IconAtom,
    ContainerAtom,
    CommonModule,
  ],
})
export class Atoms {

  badges: { type: BadgeType, typeText: BadgeTypeText }[] = [
    { type: 'primary', typeText: 'text-white' },
    { type: 'secondary', typeText: 'text-white' },
    { type: 'success', typeText: 'text-white' },
    { type: 'danger', typeText: 'text-white' },
    { type: 'warning', typeText: 'text-dark' },
    { type: 'info', typeText: 'text-dark' },
    { type: 'light', typeText: 'text-dark' },
    { type: 'dark', typeText: 'text-white' },
  ];

  buttons: { type: ButtonType, idButton: string }[] = [
    { type: 'primary', idButton: 'idButttonPrimary' },
    { type: 'secondary', idButton: 'idButttonSecondary' },
    { type: 'success', idButton: 'idButttonSuccess' },
    { type: 'danger', idButton: 'idButttonDanger' },
    { type: 'warning', idButton: 'idButttonWarning' },
    { type: 'info', idButton: 'idButttonInfo' },
    { type: 'light', idButton: 'idButttonLight' },
    { type: 'dark', idButton: 'idButttonDark' },
  ];

  icons: { name: string, size: number }[] = [
    { name: 'bootstrap', size: 1 },
    { name: 'apple', size: 2 },
    { name: 'bell', size: 3 },
    { name: 'android', size: 4 },
    { name: 'ban', size: 5 },
  ];

  // ÁTOMO INPUT
  inputs: InputAtom[] = [
    {
      id: 'username',
      label: 'Username',
      placeholder: 'Enter username'
    }
  ];

  // ÁTOMO CHECKBOX
  checkboxes: CheckboxAtom[] = [
    {
      id: 'remember',
      label: 'Remember me'
    }
  ];

  onClick(idButton: string) {
    alert(`Click en el Boton ${idButton}`);
  }

}