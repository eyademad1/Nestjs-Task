import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Order, OrderDocument } from './schemas/order.schema';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@Injectable()
export class OrdersService {
  constructor(@InjectModel(Order.name) private orderModel: Model<OrderDocument>) {}

  async findAll(userId: string): Promise<Order[]> {
    return this.orderModel.find({ userId: new Types.ObjectId(userId) }).exec();
  }

  async findOne(userId: string, orderId: string): Promise<Order> {
    const order = await this.orderModel
      .findOne({ _id: orderId, userId: new Types.ObjectId(userId) })
      .exec();
    if (!order) {
      throw new NotFoundException(
        `Order with ID ${orderId} not found for user ${userId}`,
      );
    }
    return order;
  }

  async create(userId: string, createOrderDto: CreateOrderDto): Promise<Order> {
    const newOrder = new this.orderModel({
      ...createOrderDto,
      userId: new Types.ObjectId(userId),
    });
    return newOrder.save();
  }

  async update(
    userId: string,
    orderId: string,
    updateOrderDto: UpdateOrderDto,
  ): Promise<Order> {
    const order = await this.orderModel
      .findOneAndUpdate(
        { _id: orderId, userId: new Types.ObjectId(userId) },
        updateOrderDto,
        { new: true },
      )
      .exec();
    if (!order) {
      throw new NotFoundException(
        `Order with ID ${orderId} not found for user ${userId}`,
      );
    }
    return order;
  }

  async remove(userId: string, orderId: string): Promise<void> {
    const result = await this.orderModel
      .deleteOne({ _id: orderId, userId: new Types.ObjectId(userId) })
      .exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException(
        `Order with ID ${orderId} not found for user ${userId}`,
      );
    }
  }
}
