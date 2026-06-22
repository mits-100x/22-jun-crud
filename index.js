const express = require("express");
const jwt = require("jsonwebtoken");
const { SignupSchema, SigninSchema, CreateSubaccountSchema, CreateTodoSchema } = require("./types");

let CURRENT_USER_ID = 1;
let SUB_ACCOUNT_ID = 1;
let TODO_ID = 1;
const USERS = [];
const TODOS = [];
const SUB_ACCOUNTS = [];

const app = express()

app.use(express.json())

app.post("/signup", (req, res) => {
    const {success, data} = SignupSchema.safeParse(req.body);

    if (!success) {
        return res.status(411).json({
            message: "Incorrect inputs"
        })
    }

    const userExists = USERS.find(x => x.username === data.username);

    if (userExists) {
        return res.status(411).json({
            message: "User with this username already exists"
        })
    }


    USERS.push({username: data.username, password: data.password, id: CURRENT_USER_ID.toString()});
    CURRENT_USER_ID++;
    res.json({
        id: CURRENT_USER_ID - 1
    })
})

app.post("/signin", (req, res) => {
    const {data, success} = SigninSchema.safeParse(req.body);

    if (!success) {
        return res.status(411).json({
            message: "Incorrect inputs"
        })
    }

    const userExists = USERS.find(u => u.username === data.username && u.password === data.password)
    if (!userExists) {
        return res.status(403).json({
            message: "Incorrect credentials"
        })
    }

    res.json({
        token: jwt.sign(userExists.id, "123randomkirat")
    })
})

app.post("/subAccount", (req, res) => {
    const userId = jwt.verify(req.headers.token, "123randomkirat");

    if (!userId) {
        return res.status(403).json({
            message: "Incorrect token"
        })
    }

    const {success, data} = CreateSubaccountSchema.safeParse(req.body);
    if (!success) {
        return res.status(403).json({
            message: "Incorrect inputs"
        })
    }

    SUB_ACCOUNTS.push({
        name: data.name,
        id: SUB_ACCOUNT_ID.toString(),
        userId: userId
    })

    SUB_ACCOUNT_ID++;

    res.json({
        id: SUB_ACCOUNT_ID - 1
    })
})

app.get("/subAccounts", (req, res) => {
    
})

app.delete("/subAccount", (req, res) => {
    
})

app.post("/todo", (req, res) => {
    const token = req.headers.token;
    const subAccountId = req.headers.subaccountid; // 1

    const userId = jwt.verify(token, "123randomkirat");

    if (!userId) {
        return res.status(403).json({
            message: "Incorrect token"
        })
    }

    if (!SUB_ACCOUNTS.find(x => x.userId == userId && x.id == subAccountId)) {
        return res.status(403).json({
            message: "User is trying to access a subaccount which is not theirs"
        })
    }

    const {success, data} = CreateTodoSchema.safeParse(req.body);

    if (!success) {
        return res.status(411).json({
            message: "Incorrect inputs"
        })
    }

    TODOS.push({
        id: TODO_ID.toString(),
        title: data.title,
        subAccountId: subAccountId
    })

    TODO_ID++;
    res.json({
        id: TODO_ID - 1
    })

})

app.get("/todos", (req, res) => {
    const token = req.headers.token;
    const subAccountId = req.headers.subaccountid;

    const userId = jwt.verify(token, "123randomkirat");

    if (!userId) {
        return res.status(403).json({
            message: "Incorrect token"
        })
    }

    if (!SUB_ACCOUNTS.find(x => x.userId == userId && x.id == subAccountId)) {
        return res.status(403).json({
            message: "User is trying to access a subaccount which is not theirs"
        })
    }

    res.json({
        todos: TODOS.filter(x => x.subAccountId === subAccountId)
    })
})

app.delete("/todo", (req, res) => {
    
})

app.listen(3000);


