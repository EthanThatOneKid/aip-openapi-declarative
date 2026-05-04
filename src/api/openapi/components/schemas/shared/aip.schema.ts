import type { OpenAPIV3_1 } from "openapi-types";

export const FieldMask: OpenAPIV3_1.SchemaObject = {
  type: "object",
  description:
    "A set of field paths. Mirrors `google.protobuf.FieldMask` at the wire level.",
  properties: {
    paths: {
      type: "array",
      items: { type: "string" },
      description:
        "Field paths, e.g. `title` or `author.displayName`. Paths are relative to the resource.",
    },
  },
  additionalProperties: false,
};

export const Status: OpenAPIV3_1.SchemaObject = {
  type: "object",
  description:
    "Error status payload inspired by `google.rpc.Status` (simplified).",
  required: ["code", "message"],
  properties: {
    code: {
      type: "integer",
      format: "int32",
      description: "Stable, machine-readable error code.",
    },
    message: { type: "string", description: "Human-readable error message." },
    details: {
      type: "array",
      description: "Optional structured error details.",
      items: { type: "object", additionalProperties: true },
    },
  },
  additionalProperties: false,
};

export const ListRequest: OpenAPIV3_1.SchemaObject = {
  type: "object",
  properties: {
    pageSize: {
      type: "integer",
      format: "int32",
      minimum: 0,
      description:
        "Maximum number of resources to return. If unspecified or 0, the server chooses a default.",
    },
    pageToken: {
      type: "string",
      description:
        "Opaque page token from a previous list call. Provide to retrieve the next page.",
    },
  },
  additionalProperties: false,
};

export const ListResponse: OpenAPIV3_1.SchemaObject = {
  type: "object",
  properties: {
    nextPageToken: {
      type: "string",
      description:
        "Token that can be sent as `pageToken` to retrieve the next page.",
    },
  },
  additionalProperties: false,
};
