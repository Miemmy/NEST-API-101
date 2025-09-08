import {Module} from '@nestjs/common'
import {StudentController} from './student.controller'
import { MongooseModule } from '@nestjs/mongoose';
import {StudentService} from './student.services'
import { Student,StudentSchema } from './schema/student.schema';

@Module({
    imports: [

        MongooseModule.forFeature([{ name: Student.name, schema: StudentSchema }]),
    ],// registering the schema so nest knows

    controllers:[StudentController],
    providers:[StudentService]

})
export class StudentsModule {}
