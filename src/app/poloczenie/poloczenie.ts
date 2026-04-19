import { Component } from '@angular/core';
import {ref,set} from 'firebase/database';
import { database } from '../firebase';

@Component({
  selector: 'app-poloczenie',
  imports: [],
  templateUrl: './poloczenie.html',
  styleUrl: './poloczenie.css',
})
export class Poloczenie {

  async test() {
    await set(ref(database, 'test/message2'), {
      text: 'Firebase działa!',
      czas: new Date().toISOString()
    });
    alert('Dane zostały zapisane w Firebase!');
  }
}
