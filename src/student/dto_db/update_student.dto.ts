import { PartialType } from '@nestjs/mapped-types';
import { CreateStudentDto } from './create_student.dto';

export class UpdateStudentDto extends PartialType(CreateStudentDto) {}
