import { ArgumentsHost, Catch, HttpStatus } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';

@Catch()
export class PrismaClientExceptionFilter extends BaseExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    if (exception && exception.name === 'PrismaClientKnownRequestError') {
      const ctx = host.switchToHttp();
      const response = ctx.getResponse();

      let status = HttpStatus.INTERNAL_SERVER_ERROR;
      let message = 'An unexpected database error occurred';

      switch (exception.code) {
        case 'P2002':
          status = HttpStatus.CONFLICT;
          message = 'A record with this unique attribute already exists.';
          break;
        case 'P2025':
          status = HttpStatus.NOT_FOUND;
          message = 'The requested record could not be found.';
          break;
        case 'P2003':
          status = HttpStatus.BAD_REQUEST;
          message = 'A foreign key constraint failed.';
          break;
        default:
          message = exception.message.replace(/\n/g, '');
          break;
      }

      response.status(status).json({
        statusCode: status,
        error: 'Database Error',
        message: message,
      });
      return;
    }

    // Pass down to default handler if not a known Prisma error
    super.catch(exception, host);
  }
}
