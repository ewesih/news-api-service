import { Module } from '@nestjs/common';
import { HttpModule, HttpService } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';
import { NewsService } from './news/news.service';
import { NewsModule } from './news/news.module';

@Module({
  imports:[HttpModule,
    NewsModule, ConfigModule.forRoot({
      isGlobal: true,
    })],
  providers: [NewsService],
})
export class AppModule {}
