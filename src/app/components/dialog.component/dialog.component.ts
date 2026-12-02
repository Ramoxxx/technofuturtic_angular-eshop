import { Component, input, output, OutputEmitterRef } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-dialog',
  styleUrl: './dialog.component.scss',
  templateUrl: './dialog.component.html',
})
export class DialogComponent {

  productName = input.required<string>();
  confirm: OutputEmitterRef<boolean> = output<boolean>();

  confirmAction(confirm: boolean) {
    this.confirm.emit(confirm);
  }

}
