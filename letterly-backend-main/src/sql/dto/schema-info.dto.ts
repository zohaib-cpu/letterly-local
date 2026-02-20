export class ColumnInfoDto {
  name: string;
  type: string;
  nullable: boolean;
  defaultValue?: string;
  comment?: string;
}

export class TableInfoDto {
  name: string;
  columns: ColumnInfoDto[];
  comment?: string;
}

export class SchemaInfoDto {
  tables: TableInfoDto[];
}
