import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormComponent } from '../form/form';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [CommonModule, FormComponent],
  templateUrl: './parent.html',
  styleUrls: ['./parent.css']
})
export class ParentComponent {
  receivedData: any = null;


  handleFormData(data: any) {
    this.receivedData = data;
    console.log('Received from child:', data);
  }
}
