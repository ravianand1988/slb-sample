import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard implements AfterViewInit {
  @ViewChild('slbCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  private ctx!: CanvasRenderingContext2D;

  ngAfterViewInit() {
    const canvas = this.canvasRef.nativeElement;
    const context = canvas.getContext('2d');

    if (!context) {
      return;
    }

    this.ctx = context;
    this.draw();
  }

  private draw() {
    this.ctx.fillStyle = '#e2e8f0';
    this.ctx.fillRect(0, 0, 800, 500);

    this.ctx.fillStyle = '#2563eb';
    this.ctx.fillRect(100, 100, 150, 100);

    this.ctx.fillStyle = '#111827';
    this.ctx.font = '18px Arial';
    this.ctx.fillText('Subsea Equipment', 100, 240);

    this.ctx.fillStyle = '#234212';
    this.ctx.arc(300, 200, 15, 0, 360);
  }
}
