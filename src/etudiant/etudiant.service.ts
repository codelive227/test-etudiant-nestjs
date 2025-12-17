import { Injectable, NotFoundException } from '@nestjs/common';
import { Etudiant } from './entities/etudiant.entity';
import { promises } from 'dns'
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

  @Injectable()
  export class EtudiantService {
    constructor(@InjectRepository(Etudiant) private etudiantRepository: Repository<Etudiant>) {}

    async create(etudiantData: Partial<Etudiant>): Promise<Etudiant> {

      const newEtudiant = this.etudiantRepository.create(etudiantData)
      return this.etudiantRepository.save(newEtudiant);
    }

    async findAll(): Promise<Etudiant[]> {
      return this.etudiantRepository.find()
    }

    findOne(id: number): Promise<Etudiant | null> {
      return this.etudiantRepository.findOneBy({ id })
    }

      async update(id: number, etudiantData: Partial<Etudiant>): Promise<Etudiant> {

      const updateResult = await this.etudiantRepository.update(id, etudiantData)
      if(updateResult.affected === 0){
        throw new NotFoundException(`Etudiant avec id ${id} introuvable et ne peut pas modifier.`)
      }
      const updateEtudiant = await this.etudiantRepository.findOneBy({ id })
      if(! updateEtudiant){
        throw new NotFoundException(`Etudiant avec id ${id} introuvable apres updater`)
      }
      return updateEtudiant
      }

    async remove(id: number): Promise<void> {
    const deleteResult = await this.etudiantRepository.delete(id)
    if(deleteResult.affected === 0){
      throw new NotFoundException(`Etudiant avec ID ${id} introuvable et ne peut pas supprimer.`)
    }
    }
  }
