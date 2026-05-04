import type { OpenAPIV3_1 } from "openapi-types";

export const PublisherName: OpenAPIV3_1.SchemaObject = {
  type: "string",
  description: "Publisher resource name: `publishers/{publisherId}`.",
  pattern: "^publishers/[^/]+$",
};

export const BookName: OpenAPIV3_1.SchemaObject = {
  type: "string",
  description: "Book resource name: `publishers/{publisherId}/books/{bookId}`.",
  pattern: "^publishers/[^/]+/books/[^/]+$",
};

export const Publisher: OpenAPIV3_1.SchemaObject = {
  type: "object",
  description: "A publisher of books.",
  required: ["name", "displayName"],
  properties: {
    name: { $ref: "#/components/schemas/PublisherName" },
    displayName: { type: "string" },
    createTime: {
      type: "string",
      format: "date-time",
      description: "Output only. Server-defined create timestamp.",
      readOnly: true,
    },
  },
  additionalProperties: false,
};

export const Book: OpenAPIV3_1.SchemaObject = {
  type: "object",
  description: "A book resource.",
  required: ["name", "title"],
  properties: {
    name: { $ref: "#/components/schemas/BookName" },
    title: { type: "string" },
    author: { type: "string" },
    isbn: { type: "string", description: "Optional ISBN-10/13 string." },
    createTime: {
      type: "string",
      format: "date-time",
      description: "Output only. Server-defined create timestamp.",
      readOnly: true,
    },
    updateTime: {
      type: "string",
      format: "date-time",
      description: "Output only. Server-defined update timestamp.",
      readOnly: true,
    },
  },
  additionalProperties: false,
};

export const GetBookResponse: OpenAPIV3_1.SchemaObject = {
  type: "object",
  required: ["book"],
  properties: {
    book: { $ref: "#/components/schemas/Book" },
  },
  additionalProperties: false,
};

export const ListBooksResponse: OpenAPIV3_1.SchemaObject = {
  type: "object",
  required: ["books"],
  properties: {
    books: { type: "array", items: { $ref: "#/components/schemas/Book" } },
    nextPageToken: { type: "string" },
  },
  additionalProperties: false,
};

export const CreateBookRequest: OpenAPIV3_1.SchemaObject = {
  type: "object",
  description:
    "Create request. Mirrors the AIP pattern: `POST {parent}/books` with optional `bookId`.",
  required: ["book"],
  properties: {
    bookId: {
      type: "string",
      description:
        "Optional client-chosen id. If provided, becomes the final segment of `book.name`.",
    },
    book: { $ref: "#/components/schemas/Book" },
  },
  additionalProperties: false,
};

export const UpdateBookRequest: OpenAPIV3_1.SchemaObject = {
  type: "object",
  required: ["book"],
  properties: {
    book: { $ref: "#/components/schemas/Book" },
    updateMask: { $ref: "#/components/schemas/FieldMask" },
  },
  additionalProperties: false,
};
