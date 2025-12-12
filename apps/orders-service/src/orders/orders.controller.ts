/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Controller, Inject } from '@nestjs/common';
import { ClientProxy, MessagePattern } from '@nestjs/microservices';

import { MICROSERVICES } from '../constants';

@Controller('orders')
export class OrdersController {
  constructor(
    @Inject(MICROSERVICES.PRODUCT_REDIS_CLIENT)
    private readonly productRedisClient: ClientProxy,
  ) {}
  @MessagePattern('create_order')
  createOrder(order: any) {
    console.log({
      message: 'order received in the order microservices',
      order,
    });

    this.productRedisClient.emit('order.created', order);
    // return { message: 'Order Created', order };
    return this.productRedisClient.send('get_product', {});
  }
}
