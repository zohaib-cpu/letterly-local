export const all_promise_settled = async (promises: {
  [key: string]: Promise<any>;
}): Promise<{ [key: string]: any }> => {
  const responses = await Promise.allSettled(Object.values(promises));

  const data = Object.keys(promises).reduce<{ [key: string]: any }>(
    (acc, key, index) => {
      const response = responses[String(index)] as PromiseSettledResult<any>;
      const isFulfilled = response.status === 'fulfilled';

      if (!isFulfilled) {
        console.warn(response.reason);
      }

      acc[String(key)] = isFulfilled ? response.value : null;

      return acc;
    },
    {},
  );

  return data;
};
