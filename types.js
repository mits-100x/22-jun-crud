const z = require("zod");

const SignupSchema = z.object({
    username: z.string(),
    password: z.string()
})


const SigninSchema = z.object({
    username: z.string(),
    password: z.string()
})

const CreateSubaccountSchema = z.object({
    name: z.string()
})

const CreateTodoSchema = z.object({
    title: z.string()
})

module.exports = {
    SignupSchema: SignupSchema,
    SigninSchema: SigninSchema,
    CreateSubaccountSchema: CreateSubaccountSchema,
    CreateTodoSchema: CreateTodoSchema
}