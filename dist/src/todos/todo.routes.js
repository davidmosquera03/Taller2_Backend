"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.todoRouter = void 0;
const express_1 = require("express");
const todo_service_1 = require("./todo.service");
exports.todoRouter = (0, express_1.Router)();
exports.todoRouter.get("/", (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = yield (0, todo_service_1.listTodos)();
    res.json(data);
}));
exports.todoRouter.get("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = Number(req.params.id);
    const todo = yield (0, todo_service_1.getTodo)(id);
    if (!todo)
        return res.status(404).json({ error: "Not found" });
    res.json(todo);
}));
exports.todoRouter.post("/", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { title } = req.body;
    if (!title)
        return res.status(400).json({ error: "title is required" });
    const todo = yield (0, todo_service_1.createTodo)(title);
    res.status(201).json(todo);
}));
exports.todoRouter.put("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = Number(req.params.id);
    const { title, done } = req.body;
    const todo = yield (0, todo_service_1.updateTodo)(id, title, done);
    if (!todo)
        return res.status(404).json({ error: "Not found" });
    res.json(todo);
}));
exports.todoRouter.delete("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = Number(req.params.id);
    const ok = yield (0, todo_service_1.deleteTodo)(id);
    if (!ok)
        return res.status(404).json({ error: "Not found" });
    res.status(204).send();
}));
