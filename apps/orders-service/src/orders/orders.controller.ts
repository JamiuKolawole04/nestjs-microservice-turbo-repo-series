/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller('orders')
export class OrdersController {
  @MessagePattern('create_order')
  createOrder(order: any) {
    console.log({
      message: 'order received in the order microservices',
      order,
    });

    return { message: 'Order Created', order };
  }
}
