import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-tasks.dto';
import { UpdateTaskDto } from './dto/update-tasks.dto';

@Controller('tasks')
export class TasksController {
    constructor(private services: TasksService) {}

    @Get()
    getAll(){
        return this.services.getTasks();
    }

    @Post()
    createTask(@Body() body: CreateTaskDto){
        return this.services.addTask(body);
    }

    @Delete(':id')
    deleteTask(@Param('id') id: string){
        return this.services.deleteTasks(Number(id));
    }

    @Put(':id')
    updateTask(@Param('id') id: string, @Body() body: UpdateTaskDto){
        return this.services.updateTasks(Number(id),body);
    }
}
