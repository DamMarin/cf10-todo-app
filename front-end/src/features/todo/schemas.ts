import { z } from "zod"

export const todoTextSchema = z
    .string()
    .trim()
    .min(1, "")
    .max(255,"Up tp 255 chars")

export const todoFormSchema = z.object({
    text: todoTextSchema
})