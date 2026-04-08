import { Injectable } from '@nestjs/common';
import { db } from 'src/db';
import { CreateTaskDto } from './dto/create-tasks.dto';
import { UpdateTaskDto } from './dto/update-tasks.dto';


@Injectable()
export class TasksService {
    async getTasks() {
        const res = await db.query("select * from tasks");
        return res.rows;
    }

    async addTask(body: CreateTaskDto) {
        const { title, priority } = body;

        await db.query(
            `insert into tasks(title, priority) values ($1, $2)`,
            [title, priority]
        );

        return { message: "Task Added Successfully" };
    }

    async updateTasks(id: number, body: UpdateTaskDto) {

        await db.query(`update tasks set completed = $1,updated_at = CURRENT_TIMESTAMP 
            where id = $2`, [body.completed, id]);

        return { message: "Task updated successfully" };
    }

    async deleteTasks(id: number) {
        await db.query("delete from tasks where id = $1", [id]);

        return { message: "Task deleted successfully" };
    }
}
