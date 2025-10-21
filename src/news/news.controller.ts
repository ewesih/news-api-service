import { Controller, Get, Param, Query } from '@nestjs/common';
import { NewsService } from './news.service';


@Controller('news')
export class NewsController {
    constructor(private readonly newsService: NewsService) {}

    @Get('country')
    async get(@Query('country') country?: string, @Query('category') category?: string) {
        return this.newsService.getTopNewsCountry(country, category);
    }

    @Get('sources')
    async getAllImageBreed(@Query('sources') sources: string) {
        return this.newsService.getNewsBySources(sources);
    }
  
}

