// i need a custom class to validate student id since parseInt won't just cut it
 import {PipeTransform,Injectable,BadRequestException} from '@nestjs/common'
 import {isValidObjectId} from 'mongoose';

@Injectable()
export class ValidateObjectIdPipe implements PipeTransform<string>{
    transform(value:string){
        if (!isValidObjectId(value)){
            throw new BadRequestException('Invalid ObjectId');
        }
        return value;
    }

}