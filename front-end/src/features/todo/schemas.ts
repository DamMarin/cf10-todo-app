import { z } from "zod"

export const todoTextSchema = z
    .string()
    .trim()
    .min(1, "Add at least one character")
    .max(255,"Up to 255 characters")

export const todoFormSchema = z.object({
    text: todoTextSchema
})

export const todoSchema = z.object({
    id: z.number().int(),
    text: z.string(),
    completed: z.boolean(),
    owner_id: z.string(),
    created_at: z.iso.datetime({offset: true}),// 2026-12-18T14:55:23.747261Z
    updated_at: z.iso.datetime({offset: true})
})

export const todoUpdateSchema = z.object({
    text: todoTextSchema.optional(),
    completed: z.boolean().optional()
})

export type Todo = z.infer<typeof todoSchema>;
export type TodoFormValues = z.infer<typeof todoFormSchema>;
export type TodoUpdate = z.infer<typeof todoUpdateSchema>;