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
exports.listTodos = listTodos;
exports.getTodo = getTodo;
exports.createTodo = createTodo;
exports.updateTodo = updateTodo;
exports.deleteTodo = deleteTodo;
const db_1 = require("../db");
function listTodos() {
    return __awaiter(this, void 0, void 0, function* () {
        const r = yield db_1.pool.query("SELECT id, title, done, created_at FROM todos ORDER BY id DESC");
        return r.rows;
    });
}
function getTodo(id) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        const r = yield db_1.pool.query("SELECT id, title, done, created_at FROM todos WHERE id=$1", [id]);
        return (_a = r.rows[0]) !== null && _a !== void 0 ? _a : null;
    });
}
function createTodo(title) {
    return __awaiter(this, void 0, void 0, function* () {
        const r = yield db_1.pool.query("INSERT INTO todos (title) VALUES ($1) RETURNING id, title, done, created_at", [title]);
        return r.rows[0];
    });
}
function updateTodo(id, title, done) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        const r = yield db_1.pool.query(`UPDATE todos
     SET title = COALESCE($2, title),
         done  = COALESCE($3, done)
     WHERE id = $1
     RETURNING id, title, done, created_at`, [id, title !== null && title !== void 0 ? title : null, typeof done === "boolean" ? done : null]);
        return (_a = r.rows[0]) !== null && _a !== void 0 ? _a : null;
    });
}
function deleteTodo(id) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        const r = yield db_1.pool.query("DELETE FROM todos WHERE id=$1", [id]);
        return ((_a = r.rowCount) !== null && _a !== void 0 ? _a : 0) > 0;
    });
}
