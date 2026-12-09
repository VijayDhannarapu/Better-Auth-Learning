import { UserRole } from "@/generated/prisma/enums";
import { createAccessControl } from "better-auth/plugins/access";
import { adminAc, defaultStatements, userAc } from "better-auth/plugins/admin/access";

const statements = {
    ...defaultStatements,
    user: [...defaultStatements.user, "delete:own"],
    posts: ["create", "read", "update", "delete", "delete:own", "update:own"]
} as const

export const ac = createAccessControl(statements)

export const roles = {
    [UserRole.USER]: ac.newRole({
        user: ["delete","delete:own"],
        posts: ["create", "read", "update:own", "delete:own",]
    }),
    [UserRole.ADMIN]: ac.newRole({
        ...adminAc.statements,
        posts: ["create", "read", "update", "delete", "update:own", "delete:own"]
    })
}