import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class CarsService {

  private cars=[
    {
      id: 1,
      brand: 'Toyota',
      model: 'Corolla',
      year: 2020
    },
    {
      id: 2,
      brand: 'BMW',
      model: 'X5',
      year: 2021
    },
    {
      id: 3,
      brand: 'Ford',
      model: 'Fiesta',
      year: 2019
    }
  ]

  findAll() {
    return `This action returns all cars`;
  }

  findOneById(id: number) {
    const car=this.cars.find(car => car.id === id);
    
    if(!car) 
      throw new NotFoundException(`Car with id '${id}' not found`);	

    return car;
  }
}
