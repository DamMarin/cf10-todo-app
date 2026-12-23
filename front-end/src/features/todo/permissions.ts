import { keycloak } from "@/shared/keycloak.ts";
import type { Todo } from "@/features/todo/schemas.ts";

export const canManage = () => keycloak.hasResourceRole("todos:manage");

export const isMine = (todo: Todo) => todo.owner_id === keycloak.subject;

export const canChange = (todo: Todo) =>
  keycloak.hasResourceRole("todos:manage-all") || (canManage() && isMine(todo));
