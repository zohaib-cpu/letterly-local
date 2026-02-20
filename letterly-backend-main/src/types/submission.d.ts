type TextNode = {
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
};

type Paragraph = {
  type: 'paragraph';
  children: TextNode[];
  fontSize?: string;
  fontFamily?: string;
};
