import {Injectable} from '@nestjs/common'
import {InjectModel} from '@nestjs/mongoose'
import {CreateStudentDto} from './dto_db/create_student.dto'
import {UpdateStudentDto} from './dto_db/update_student.dto'
import {Model} from "mongoose"
import {Student} from "./schema/student.schema"

@Injectable()
export class StudentService {
    constructor(@InjectModel(Student.name) private studentModel: Model<Student>
    ) {}

    async createStudent(NewStudent:CreateStudentDto){
        const new_student=this.studentModel.create(NewStudent)
        return new_student

    }//post


    async getAllStudents(page: number, limit: number, query: any) {
        const skip = (page - 1) * limit;

        const students = await this.studentModel
            .find(query)
            .skip(skip)
            .limit(limit)
            .exec();

        const total = await this.studentModel.countDocuments(query);

        return {
            data: students,
            total,
            page,
            limit,
        };
    }
//get



    async getStudentById(id: string){
        const student=await this.studentModel.findById(id)
        return student

    }//get2

    async removeStudent(id: string){
        const deleted_student= this.studentModel.findByIdAndDelete(id)
        return deleted_student

    }//delete


    async updateStudent(id: string, updateStudentDto: UpdateStudentDto) {
        const updatedStudent = await this.studentModel.findByIdAndUpdate(
            id,
            updateStudentDto,
            { new: true }, // return the updated student data instead of the old one
        );
        return updatedStudent;
    }



}
