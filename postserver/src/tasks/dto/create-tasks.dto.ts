import { IsEnum, IsNotEmpty, IsString } from "class-validator";

export enum Priority {
    LOW = 'low',
    MEDIUM = 'medium',
    HIGH = 'high'
}

export class CreateTaskDto{
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsEnum(Priority)
    priority: Priority;
 
}