import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { TasksService } from './tasks.service';

@Controller('tasks')
export class TasksController {
    constructor(private services: TasksService) {}

    @Get()
    getAll(){
        return this.services.getTasks();
    }

    @Post()
    createTask(@Body() body: any){
        return this.services.addTasks(body);
    }

    @Delete(':id')
    deleteTask(@Body() body: any){
        return this.services.deleteTasks(body);
    }

    @Put(':id')
    updateTask(@Param('id') id: number, @Body() body: any){
        return this.services.updateTasks(id,body);
    }
}
