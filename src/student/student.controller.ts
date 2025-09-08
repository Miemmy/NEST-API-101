import {Controller} from '@nestjs/common'
import {ValidateObjectIdPipe} from './custom_pipes/valid_objectId.pipe'
import { Post, Body, Get, Patch ,Query,Delete,Param,ParseIntPipe,DefaultValuePipe} from '@nestjs/common';
import { StudentService } from './student.services'
import {UpdateStudentDto} from './dto_db/update_student.dto'
import { CreateStudentDto } from './dto_db/create_student.dto'

@Controller('student')
export class StudentController {
    constructor(private readonly studentService: StudentService) {}

    @Post()
    async create(@Body() createStudentDto: CreateStudentDto) {
        return this.studentService.createStudent(createStudentDto);
    }

    @Get()
    async getAllStudents(
        @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
        @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
        @Query('department') department?: string,
    ) {
        const query = {};

        if (department) {
            query['department'] = department;
        }

        return this.studentService.getAllStudents(page, limit, query);
    }

    @Delete(':id')
    async removeStudent(@Param('id',ValidateObjectIdPipe) id:string ){
        return this.studentService.removeStudent(id)
    }

    @Get(':id')
    async getStudentById(@Param('id',ValidateObjectIdPipe) id:string){
        return this.studentService.getStudentById(id)

    }

    @Patch(':id')
    async updateStudent(@Param('id',ValidateObjectIdPipe)id:string,
                        @Body() updateStudentDto:UpdateStudentDto){
        return this.studentService.updateStudent(id, updateStudentDto);

}
}