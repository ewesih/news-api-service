import { HttpService } from '@nestjs/axios';
import { Injectable, Logger } from '@nestjs/common';
import { AxiosError } from 'axios';
import { catchError, firstValueFrom } from 'rxjs';

@Injectable()
export class NewsService {
    constructor(private readonly httpService: HttpService) {}

    private readonly logger = new Logger(NewsService.name);
    private readonly topNewsUrl = `https://newsapi.org/v2/top-headlines`;

     async getTopNewsCountry(country?: string, category?: string){
       const params: any = { country };
       if (category) params.category = category;
       const {data} = await firstValueFrom(
        this.httpService.get(this.topNewsUrl, {
            params
        }).pipe(
            catchError((error: AxiosError) => {
                this.logger.error(error.response.data);
                throw 'An error happend';
            })
        )
       )
       return data;
    }

    async getNewsBySources(sources: string){
       const {data} = await firstValueFrom(
        this.httpService.get(this.topNewsUrl, {
            params: {
                sources: sources,
            }
        }).pipe(
            catchError((error: AxiosError) => {
                this.logger.error(error.response.data);
                throw 'An error happend';
            })
        )
       )
       return data; 
    }


    
}
