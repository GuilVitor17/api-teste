"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = register;
exports.login = login;
const prisma_1 = require("../config/prisma");
const hash_1 = require("../utils/hash");
const jwt_1 = require("../utils/jwt");
async function register(data) {
    const hashed = await (0, hash_1.hashPassword)(data.password);
    const user = await prisma_1.prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            password: hashed,
        },
    });
    return user;
}
async function login(data) {
    const user = await prisma_1.prisma.user.findUnique({
        where: { email: data.email },
    });
    if (!user)
        throw new Error("User not found");
    const valid = await (0, hash_1.comparePassword)(data.password, user.password);
    if (!valid)
        throw new Error("Invalid password");
    const token = await (0, jwt_1.generateToken)({ userId: user.id });
    return { user, token };
}
