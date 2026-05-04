import type { OpenAPIV3_1 } from "openapi-types";

import * as Aip from "./shared/aip.schema.ts";
import * as Books from "./books/books.schema.ts";

const schemas: Record<string, OpenAPIV3_1.SchemaObject> = {
  // Shared AIP-ish building blocks
  FieldMask: Aip.FieldMask,
  Status: Aip.Status,
  ListRequest: Aip.ListRequest,
  ListResponse: Aip.ListResponse,

  // Books domain
  PublisherName: Books.PublisherName,
  BookName: Books.BookName,
  Publisher: Books.Publisher,
  Book: Books.Book,
  GetBookResponse: Books.GetBookResponse,
  ListBooksResponse: Books.ListBooksResponse,
  CreateBookRequest: Books.CreateBookRequest,
  UpdateBookRequest: Books.UpdateBookRequest,
};

export default schemas;
