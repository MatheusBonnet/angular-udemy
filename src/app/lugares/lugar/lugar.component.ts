import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from "@angular/forms";
import { Categoria } from '../../categorias/categoria/categoria.models';
import { CategoriaService } from '../../categorias/categoria.service';
import { LugarService } from '../lugar.service';

@Component({
  selector: 'app-lugar',
  standalone: false,
  templateUrl: './lugar.component.html',
  styleUrl: './lugar.component.scss'
})
export class LugarComponent implements OnInit{

  formsLugar: FormGroup;
  categorias: Array<Categoria> = new Array<Categoria>;

  constructor(private categoryService: CategoriaService
             ,private placeService: LugarService
  ){
    this.formsLugar = new FormGroup({
      nome: new FormControl("", Validators.required),
      categoria: new FormControl("", Validators.required),
      localizacao: new FormControl("", Validators.required),
      urlFoto: new FormControl("", Validators.required),
      avaliacao: new FormControl("", Validators.required)
    })
  }

  ngOnInit(): void {
      this.fillCategories();
  }

  savePlace(): void{
    this.formsLugar.markAllAsTouched();

    if(this.formsLugar.valid){
      this.placeService.savePlace(this.formsLugar.value).subscribe({
        next: (value) => {
          console.log(value)
          this.formsLugar.reset()
        },
        error(err) {
            console.log(err)
        },
      })
    }
  }

  fillCategories(): void{
    this.categoryService.getCategories().subscribe({
      next: (categorias) => {
         this.categorias = categorias;
      }
    })
  }

  isValidField(nome: string){
    const campo = this.formsLugar.get(nome)
    return campo?.invalid  && campo?.touched && campo.errors?.['required']
  }

}
