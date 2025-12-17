import { Controller, Get, Post, Body, Patch, Param, Delete, Put, NotFoundException } from '@nestjs/common';
import { EtudiantService } from './etudiant.service';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto';
import { Etudiant } from './entities/etudiant.entity';

@Controller('etudiant')
export class EtudiantController {
  constructor(private readonly etudiantService: EtudiantService) {}

@Post()
create(@Body() createEtudiantDto: CreateEtudiantDto): Promise<Etudiant> {
   return this.etudiantService.create(createEtudiantDto);
}

  @Get()
  findAll(): Promise<Etudiant []> {
    return this.etudiantService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Etudiant> {

    const etudiant = await this.etudiantService.findOne(+id)

    if(!etudiant){
      throw new NotFoundException('Etudiant not found');
    }
    return etudiant;
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateEtudiantDto: UpdateEtudiantDto): Promise<Etudiant> {
    return this.etudiantService.update(+id, updateEtudiantDto);
  }

  @Put(':id')
  put(@Param('id') id: number, @Body() UpdateEtudiantDto: UpdateEtudiantDto): Promise<Etudiant> {
    return this.etudiantService.update(+id, UpdateEtudiantDto)
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.etudiantService.remove(+id);
  }
}
