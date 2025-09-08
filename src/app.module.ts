import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { StudentsModule } from './student/student.module';


@Module({
  imports: [
      // Load environment variables globally
      ConfigModule.forRoot({ isGlobal: true }),

      // Connect to MongoDB
      MongooseModule.forRootAsync({
          inject: [ConfigService],
          useFactory: (configService: ConfigService) => ({
              uri: configService.get<string>('MONGODB_URL'),
              dbName: configService.get<string>('MONGODB_DB'),
          }),
      }),

      StudentsModule
  ],
    providers: [],
    controllers:[]
})


export class AppModule {}
