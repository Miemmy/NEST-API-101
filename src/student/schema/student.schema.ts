import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';


export enum Department {
    Mechanical = 'Mechanical',
    Electrical = 'Electrical',
    Civil = 'Civil',
    Chemical = 'Chemical',
    Computer = 'Computer',
    Other = 'Other',
}
@Schema({ timestamps: true })
export class Student {
    @Prop({ required: true })
    firstName: string;
    @Prop({ required: true })
    lastName: string;
    @Prop({ required: true, unique: true, lowercase: true})
    email: string;
    @Prop({ required: true, unique: true, trim: true })
    matricNo: string;
    @Prop({ enum: Department, default: Department.Other })
    department: Department;
    @Prop({ min: 100, max: 700 })
    level: number;
    @Prop({ min: 0, max: 5 })
    gpa?: number;

}

export const StudentSchema = SchemaFactory.createForClass(Student);