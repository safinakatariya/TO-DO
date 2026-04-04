import { Injectable } from '@nestjs/common';
import { db } from 'src/db';


@Injectable()
export class TasksService {
    async getTasks() {
        const res = await db.query("select * from tasks");
        return res.rows;
    }

    async addTasks(body: any) {
        const { title, priority } = body;
        await db.query("insert into tasks(title, priority, completed) values ($1, $2, false)", [title, priority]);

        return { message: "Task added successfully" };
    }

    async updateTasks(id: number, body: any) {
        await db.query("update tasks set completed = $1 where id = $2", [body.completed, id]);

        return { message: "Task updated successfully" };
    }

    async deleteTasks(id: number) {
        await db.query("delete from tasks where id = $1", [id]);

        return { message: "Task deleted successfully" };
    }
}
