import { Component } from '@angular/core';
import { Categoria } from './categoria.models';
import { FormControl, FormGroup, Validators } from "@angular/forms";
import { CategoriaService } from '../categoria.service';

@Component({
  selector: 'app-categoria',
  standalone: false,
  templateUrl: './categoria.component.html',
  styleUrl: './categoria.component.scss'
})
export class CategoriaComponent {

  camposForm: FormGroup;

  constructor(private categoryService: CategoriaService){
    this.camposForm = new FormGroup({
      nome: new FormControl('', Validators.required),
      descricao: new FormControl('', Validators.required)
    })
  }

  salvar(){
    this.camposForm.markAllAsTouched();

    if(this.camposForm.valid){
      this.categoryService.saveCategory(this.camposForm.value).subscribe({
        next: (value) => {
            console.log(value)
            this.camposForm.reset()
        },
        error: (err) => {
            console.log(err)
        },
      }).unsubscribe
    }
  }

  isValidField(nome: string){
    const campo = this.camposForm.get(nome)
    return campo?.invalid  && campo?.touched && campo.errors?.['required']
  }

}
