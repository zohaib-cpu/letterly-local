export type KnowledgePointClassification = {
  classificationGroupId: number;
  classificationGroupName: string;
  knowledgePoints: {
    knowledgePointId: number;
    knowledgePointName: string;
  }[];
};

export type KnowledgePointClassifications = {
  [key: string]: KnowledgePointClassification;
};
