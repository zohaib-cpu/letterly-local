import { Transform } from 'class-transformer';

export const TransformBooleanString = () => {
  return Transform(({ obj, key }) => {
    return obj[key] === 'true';
  });
};
