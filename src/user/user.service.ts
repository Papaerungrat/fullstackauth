import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { InjectModel } from '@nestjs/sequelize';

@Injectable()
export class UserService {

  constructor(
    @InjectModel(User)
    private readonly userModel: typeof User,
  ) {}

  create(createUserDto: CreateUserDto) {
    const { fullName, age, email, role, password } = createUserDto;
    return this.userModel.create({ 
      fullName: fullName, 
      age: age, 
      email: email, 
      role: role ,
      password: password
    });
  }

  findAll() {
    return this.userModel.findAll();
  }

  findOne(id: number) {
    const user = this.userModel.findOne({ where: { id } });
    if (user) {
      return user;
    } else {
      throw new Error('User not found');
    }
  }

  findOneByEmail(email: string) {
    const user = this.userModel.findOne({ where: { email } });
    if (user) {
      return user;
    } else {
      throw new Error('User not found');
    }
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.findOne(id);
    return user?.update(updateUserDto);
  }

  async remove(id: number) {
    const user = await this.findOne(id);
    return user?.destroy();
  }
}
