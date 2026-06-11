import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Response<T> {
  success: boolean;
  data: T;
}

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, Response<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<Response<T>> {
    return next.handle().pipe(
      map(data => {
        // If data is already in { status: '...', results: ... } format like RecommendationService
        // We unpack it or standardise it.
        // Actually, the easiest is just wrapping it globally.
        // But recommendation service currently returns { status: 'SUCCESS', results: [...] }.
        // If we wrap it, it will be { success: true, data: { status: 'SUCCESS', results: [...] } }.
        return {
          success: true,
          data,
        };
      }),
    );
  }
}
