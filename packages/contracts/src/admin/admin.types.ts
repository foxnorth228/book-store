import { z } from "zod";
import { adminUsersListQuerySchema, adminUsersListResponseSchema } from "./admin.schema.js";

export type AdminUsersListQuery = z.infer<typeof adminUsersListQuerySchema>;
export type AdminUsersListRes = z.infer<typeof adminUsersListResponseSchema>;
export type AdminUsersListResItem = AdminUsersListRes["items"][0];
