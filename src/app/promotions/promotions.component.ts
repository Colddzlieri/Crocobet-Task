import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-promotions',
  templateUrl: './promotions.component.html',
  styleUrls: ['./promotions.component.css']
})
export class PromotionsComponent implements OnInit {

  sectors = Array.from({ length: 10 }, (_, i) => i + 1);
  inputNumber: number | null = null;
  rotation = 0;
  spinning = false;
  errorMessage = '';

// liderboard

  leaderboard = [
    { name: 'User 1', points: 312 },
    { name: 'User 2', points: 531 },
    { name: 'User 3', points: 12 },
    { name: 'User 4', points: 56 },
    { name: 'User 5', points: 732 }
  ];

  ngOnInit(): void {
    this.sortLeaderboard();
  }

  sortLeaderboard() {
    this.leaderboard.sort((a, b) => b.points - a.points);
  }

  // spin wheel function

  spinWheel() {
    if (!this.inputNumber || this.inputNumber < 1 || this.inputNumber > 10) {
      this.errorMessage = 'This number is not in wheel';
      return;
    }

    this.errorMessage = '';
    this.spinning = true;

    const sectorAngle = 36; 
    const minRotations = 2; 

    const targetIndex = this.inputNumber - 1;

    // random section angle 
    const randomOffset = Math.floor(Math.random() * sectorAngle * 0.5);

    this.rotation = minRotations * 360 + (9 - targetIndex) * sectorAngle + sectorAngle/2 + randomOffset;

    setTimeout(() => this.spinning = false, 4000);
  }
}