import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { LanguageContext } from '../services/language-context.service';

export const Lang = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const languageContext = request.scope.resolve(LanguageContext);
    return languageContext.getLanguage();
  },
);
