export type MatrixDivision = {
  dateFrom: Date;
  dateTo: Date;
};

export type MatrixDivisionClassificationGroup = {
  classificationGroupId: number;
  knowledgePoints: MatrixDivisionKnowledgePoint[];
};

export type MatrixDivisionKnowledgePoint = {
  knowledgePointId: number;
  classificationGroupId: number;
  percentage: number | null;
  textColor: string;
  boxColor: string;
  dulled: boolean;
  lastPracticed: Date;
};
