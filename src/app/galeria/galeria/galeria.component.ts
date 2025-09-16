import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { LugarService } from '../../lugares/lugar.service';
import { Lugar } from '../../lugares/lugar';
import { Categoria } from '../../categorias/categoria/categoria.models';
import { CategoriaService } from '../../categorias/categoria.service';

@Component({
  selector: 'app-galeria',
  standalone: false,
  templateUrl: './galeria.component.html',
  styleUrl: './galeria.component.scss'
})
export class GaleriaComponent implements OnInit{

  nomeFiltro: string = "";
  catFiltro: string = "";
  places: Array<Lugar> = new Array()
  filtercategories: Array<Categoria> = new Array()

  constructor(private placeService: LugarService, private serviceCat: CategoriaService) {}

  ngOnInit(): void {
      this.placeService.getPlaces().subscribe({
        next: (placesArray) => {
          this.places = placesArray;
        }
      })
      this.serviceCat.getCategories().subscribe({
        next: (categories) => {
          this.filtercategories = categories;
        }
      })
  }

  getTotalEstrelas(lugar: Lugar): string{
    return "&#9733".repeat(lugar.avaliacao || 0)
  }

  getByFilters() {
    this.placeService.filtrar(this.nomeFiltro, this.catFiltro).subscribe({
      next: (itens) => {
        this.places = itens;
      }
    })
  }

}
