import { Injectable, NotFoundException } from '@nestjs/common';
import { LoggerService } from './user.logger';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

interface User {
  id: number;
  name: string;
}
@Injectable()
export class UserService {
  constructor(private readonly loggerService: LoggerService) {}

  private users: User[] = [
    { id: 1, name: 'thai' },
    { id: 2, name: 'thai 2' },
  ];

  findAllUsers(name: string = '') {
    this.loggerService.log('Finding all users');
    return this.users.filter((user) =>
      user.name.toLowerCase().includes(name.toLowerCase()),
    );
  }

  findUserById(id: number) {
    this.loggerService.log('Finding user by id:' + id);
    const user = this.users.find((user) => user.id === id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  createUser(data: CreateUserDto) {
    this.loggerService.log('Creating user name:' + data.name);

    return {
      data: { data },
      message: 'User created successfully!',
    };
  }

  updateUser(id: number, data: UpdateUserDto) {
    this.loggerService.log(
      'Updating user id: ' + id + ' with data: ' + JSON.stringify(data),
    );

    return {
      data: { id, data },
      message: 'User updated successfully!',
    };
  }

  deleteUser(id: number) {
    this.loggerService.log('Deleting user id: ' + id);

    return {
      message: `User with id: ${id} deleted successfully!`,
    };
  }
}
