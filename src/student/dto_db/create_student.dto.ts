import { IsMongoId,IsString, IsEmail, IsEnum, IsNumber, IsOptional, Min, Max } from 'class-validator';
import { Department } from '../schema/student.schema';


export class CreateStudentDto {
    @IsString()
    @IsMongoId()
    firstName: string;

    @IsString()
    lastName: string;

    @IsEmail()
    email: string;

    @IsString()
    matricNo: string;

    @IsEnum(Department)
    department: Department;

    @IsNumber()
    @Min(100)
    @Max(700)
    level: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    @Max(5)
    gpa?: number;
}
