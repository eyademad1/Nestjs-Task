import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  async findAll(@Request() req) {
    const orders = await this.ordersService.findAll(req.user._id.toString());
    return {
      message: 'Orders retrieved successfully',
      data: orders,
    };
  }

  @Get(':orderId')
  @UseGuards(JwtAuthGuard)
  async findOne(@Request() req, @Param('orderId') orderId: string) {
    const order = await this.ordersService.findOne(
      req.user._id.toString(),
      orderId,
    );
    return {
      message: 'Order retrieved successfully',
      data: order,
    };
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(@Request() req, @Body() createOrderDto: CreateOrderDto) {
    const newOrder = await this.ordersService.create(
      req.user._id.toString(),
      createOrderDto,
    );
    return {
      message: 'Order created successfully',
      data: newOrder,
    };
  }

  @Patch(':orderId')
  @UseGuards(JwtAuthGuard)
  async update(
    @Request() req,
    @Param('orderId') orderId: string,
    @Body() updateOrderDto: UpdateOrderDto,
  ) {
    const updatedOrder = await this.ordersService.update(
      req.user._id.toString(),
      orderId,
      updateOrderDto,
    );
    return {
      message: 'Order updated successfully',
      data: updatedOrder,
    };
  }

  @Delete(':orderId')
  @UseGuards(JwtAuthGuard)
  async remove(@Request() req, @Param('orderId') orderId: string) {
    await this.ordersService.remove(req.user._id.toString(), orderId);
    return {
      message: 'Order deleted successfully',
    };
  }
}
