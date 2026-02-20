interface CommentData {
  text: string;
  commentText: string;
  knowledgePoint: string;
  knowledgePointId: number;
  id: string;
  score: number;
}

interface TextNode {
  text: string;
  [key: string]: any;
}

interface SlateNode {
  type: string;
  children: (SlateNode | TextNode)[];
  commentText?: string;
  knowledgePoint?: string;
  id?: string;
  [key: string]: any;
}
