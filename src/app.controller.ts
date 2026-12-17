
import { Controller, Get, Post, Body } from '@nestjs/common';

@Controller()
export class AppController {

  @Get()
  getHello(): string {
    return 'Hello Worldss!';
  }

  @Get('welcome')
  getWelcome(): string {
    return 'Welcome home. bankinf!';
  }

  @Get('welcomes')
  getWelcomes(): string {
    return 'ka ho rajau dsadcjbsfcxcxsadsfsdfdcsadsdsfsdfdvxvcdfdfhasjuuuuuuuhfdbjhjhbjbhccs!';
  }

  // POST API - Insert record into external API
  @Post('records')
  async insertRecord(@Body() body: any) {

    const response = await fetch(
      'https://jsonplaceholder.typicode.com/posts',
      {
        method: 'POST',
        body: JSON.stringify({
          title: body.title,
          body: body.body,
          userId: body.userId,
        }),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      },
    );
    
    // console.log('Response from external API:', response);

    const data = await response.json();

    return {
      success: response.ok,
      statusCode: response.status,
      message: 'Record submitted successfully',
      data: data,
    };
  }
}
