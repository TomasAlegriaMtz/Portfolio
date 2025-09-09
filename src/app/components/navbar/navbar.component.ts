import { Component, Injectable, signal, effect, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  private document = inject(DOCUMENT);
  isDarkMode = signal<boolean>(JSON.parse(localStorage.getItem('darkMode')||'false'));
  isEn = signal<boolean>(JSON.parse(localStorage.getItem('true')||'true'));
  changeTheme(){
    if(this.isDarkMode()){
      this.document.documentElement.classList.remove('dark-mode');
    }
    else{
      this.document.documentElement.classList.add('dark-mode');
    }
    localStorage.setItem('darkMode',JSON.stringify(this.isDarkMode()));
  }
  onClickSwitch(){
    this.isDarkMode.update((value) => !value);
    this.changeTheme();
  }

}
