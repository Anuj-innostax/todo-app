import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form.html',
  styleUrls: ['./form.css']
})
export class FormComponent {

  // Form fields
  name: string = '';
  email: string = '';
  age: number | null = null;

  submittedData: any = null;

   @Output() formSubmitted = new EventEmitter<any>();


  submitForm(formRef: any) {
    if (this.name && this.email && this.age) {
      this.submittedData = {
        name: this.name,
        email: this.email,
        age: this.age
      };
      console.log('Form submitted:', this.submittedData);

      this.formSubmitted.emit(this.submittedData);
      formRef.resetForm();

      // this.name = '';
      // this.email = '';
      // this.age = null;
    }
  }
}
