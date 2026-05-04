import type { OpenAPIV3_1 } from "openapi-types";

const errorResponse = {
  description: "Error",
  content: {
    "application/json": {
      schema: { $ref: "#/components/schemas/Status" },
    },
  },
} as const;

const paths = {
  "/v1/{name}": {
    get: {
      operationId: "getBook",
      summary: "Get a book",
      parameters: [
        {
          name: "name",
          in: "path",
          required: true,
          schema: { $ref: "#/components/schemas/BookName" },
          description: "Book resource name.",
        },
      ],
      responses: {
        "200": {
          description: "Success",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/GetBookResponse" },
            },
          },
        },
        "404": errorResponse,
        "400": errorResponse,
        "500": errorResponse,
      },
    },
    patch: {
      operationId: "updateBook",
      summary: "Update a book",
      parameters: [
        {
          name: "name",
          in: "path",
          required: true,
          schema: { $ref: "#/components/schemas/BookName" },
          description: "Book resource name.",
        },
      ],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/UpdateBookRequest" },
          },
        },
      },
      responses: {
        "200": {
          description: "Success",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/GetBookResponse" },
            },
          },
        },
        "400": errorResponse,
        "404": errorResponse,
        "500": errorResponse,
      },
    },
    delete: {
      operationId: "deleteBook",
      summary: "Delete a book",
      parameters: [
        {
          name: "name",
          in: "path",
          required: true,
          schema: { $ref: "#/components/schemas/BookName" },
        },
      ],
      responses: {
        "204": { description: "Deleted" },
        "400": errorResponse,
        "404": errorResponse,
        "500": errorResponse,
      },
    },
  },

  "/v1/{parent}/books": {
    get: {
      operationId: "listBooks",
      summary: "List books under a publisher",
      parameters: [
        {
          name: "parent",
          in: "path",
          required: true,
          schema: { $ref: "#/components/schemas/PublisherName" },
          description: "Publisher resource name.",
        },
        {
          name: "pageSize",
          in: "query",
          required: false,
          schema: { type: "integer", format: "int32", minimum: 0 },
        },
        {
          name: "pageToken",
          in: "query",
          required: false,
          schema: { type: "string" },
        },
      ],
      responses: {
        "200": {
          description: "Success",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ListBooksResponse" },
            },
          },
        },
        "400": errorResponse,
        "404": errorResponse,
        "500": errorResponse,
      },
    },
    post: {
      operationId: "createBook",
      summary: "Create a book under a publisher",
      parameters: [
        {
          name: "parent",
          in: "path",
          required: true,
          schema: { $ref: "#/components/schemas/PublisherName" },
        },
      ],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/CreateBookRequest" },
          },
        },
      },
      responses: {
        "200": {
          description: "Created",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/GetBookResponse" },
            },
          },
        },
        "400": errorResponse,
        "404": errorResponse,
        "500": errorResponse,
      },
    },
  },
} satisfies OpenAPIV3_1.PathsObject;

export default paths;
