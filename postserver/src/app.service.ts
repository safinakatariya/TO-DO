import { Injectable } from '@nestjs/common';
import { db } from './db';

@Injectable()
export class AppService {
  async getHello(){
    const res = await db.query('SELECT NOW()');
    return res.rows;
  }
}
