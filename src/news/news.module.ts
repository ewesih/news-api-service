import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';
import { NewsService } from './news.service';
import { NewsController } from './news.controller';


@Module({
  imports: [ ConfigModule.forRoot(), HttpModule.registerAsync({
      useFactory: () => ({
         timeout: 5000,
         maxRedirects: 5,
         headers: {
          'x-api-key': process.env.API_KEY, 
        },
      }),
    }),],
  providers: [NewsService],
  controllers: [NewsController]
})
export class NewsModule {}
