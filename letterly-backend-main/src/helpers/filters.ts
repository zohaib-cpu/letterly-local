import { ASSIGNMENT_SORT_TYPE } from '../assignments/constants/assignment-sort.constant';
import { CLASS_SORT_TYPE } from '../classes/constants/class-sort.constant';
import { CLASS_TOPIC_SORT_TYPE } from '../classes/constants/class-topic-sort.constant';
import { EnumDto } from '../common/dto/enum.dto';

const getSortTypeFilters = (enumType: any): EnumDto[] => {
  return Object.keys(enumType)
    .filter((v) => isNaN(Number(v)))
    .map((key) => ({
      id: null,
      code: enumType[key],
      name: formatEnumKey(key),
      display: formatEnumKey(key),
    }));
};

const formatEnumKey = (key: string): string => {
  return (
    key.replace(/_/g, ' ').toLowerCase().charAt(0).toUpperCase() +
    key.replace(/_/g, ' ').toLowerCase().slice(1)
  );
};

export const getAssignmentSortTypeFilters = (): EnumDto[] => {
  return getSortTypeFilters(ASSIGNMENT_SORT_TYPE);
};

export const getClassesSortTypeFilters = (): EnumDto[] => {
  return getSortTypeFilters(CLASS_SORT_TYPE);
};

export const getClassTopicSortTypeFilters = (): EnumDto[] => {
  return getSortTypeFilters(CLASS_TOPIC_SORT_TYPE);
};
