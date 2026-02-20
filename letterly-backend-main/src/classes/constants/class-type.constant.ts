export enum CLASS_TYPE {
  SUBSCRIPTION = 1,
  BOOT_CAMP = 2,
  ONE_TO_ONE = 3,
  CONTEST = 4,
}

export const CLASS_TYPE_LABELS = {
  [CLASS_TYPE.SUBSCRIPTION]: 'Subscription',
  [CLASS_TYPE.BOOT_CAMP]: 'Bootcamp',
  [CLASS_TYPE.ONE_TO_ONE]: '1:1 tutoring',
  [CLASS_TYPE.CONTEST]: 'Contest',
};
