import { EntitySchema } from "typeorm";

export const User = new EntitySchema({
    name: "user",
    tableName: "users",
    columns: {
        id: {
            primary: true,
            type: "integer",
            generated: true,
            generationStrategy: "increment",
        },
        username: {
            type: "varchar",
            length: 255,
            unique: true,
            nullable: false,
        },
        email: {
            type: "varchar",
            length: 255,
            nullable: false,
        },
        password: {
            type: "varchar",
            length: 500,
            nullable: false,
        },
        createdAt: {
            type: "datetime",
            createDate: true,
        },
        updatedAt: {
            type: "datetime",
            updateDate: true,
        },
    },
});
