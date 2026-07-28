import { EntitySchema } from "typeorm";

export const Task = new EntitySchema({
    name: "task",
    tableName: "tasks",
    columns: {
        id: {
            primary: true,
            type: "integer",
            generated: true,                             
            generationStrategy: "increment",
        },
        title: {
            type: "varchar",
            length: 255,
            nullable: false,
        },
        description: {
            type: "text",
            nullable: true,
        },
        status: {
            type: "varchar",
            length: 50,
            default: "Pending",
            nullable: false,
        },
        dueDate: {
            type: "datetime",
            nullable: true,
        },
        userId: {
            type: "integer",
            nullable: true,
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
