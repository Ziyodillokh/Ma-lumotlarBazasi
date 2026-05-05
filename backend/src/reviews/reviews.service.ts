import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './review.entity';
import { CreateReviewDto } from './dto/create-review.dto';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private reviewsRepository: Repository<Review>,
  ) {}

  async findAll(): Promise<Review[]> {
    return this.reviewsRepository.find({
      relations: ['student', 'course'],
      order: { sana: 'DESC' },
    });
  }

  async create(dto: CreateReviewDto): Promise<Review> {
    const review = this.reviewsRepository.create(dto);
    return this.reviewsRepository.save(review);
  }

  async remove(id: number): Promise<void> {
    const result = await this.reviewsRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Izoh ID=${id} topilmadi`);
    }
  }
}
