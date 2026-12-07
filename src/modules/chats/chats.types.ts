import z from "zod";
export const chatSchema = z.object({
    id: z.number(),
    title: z.string().min(2),
    firstMemberId: z.number(),
    secondMemberId: z.number(),
});
export const chatWithMembersSchema = chatSchema.extend({
    firstMember: UserSchema.pick({id: true, title: true}),
    secondMember: UserSchema.pick({id: true, title: true}),
});
export const chatWithMembersRowSchema = chatSchema.extend({
    firstMemberTitle: UserSchema.shape.title,
    secondMemberTitle: UserSchema.shape.title,
})
.transform(({firstMemberTitle, secondMemberTitle, ...chat}) => ({
    ...chat,
    firstMember: {id: chat.firstMemberId, title: secondMemberTitle},
    secondMember: {id: chat.secondMemberId, title: secondMemberTitle},
}));


export const chatCreateSchema = z.object({
    title: z.string().min(2),
    userId: z.number(),
});

export const chatUpdateSchema = z.object({
    title: z.string().min(2),
});

export type ChatType = z.infer<typeof chatSchema>;
export type chatWithMembersType = z.infer<typeof chatWithMembersSchema>;
export type chatWithMembersRowType = z.infer<typeof chatWithMembersRowSchema>;
export type ChatCreatetype = z.infer<typeof chatCreateSchema>;
export type ChatUpdateType = z.infer<typeof chatUpdateSchema>;
export const chatMessageSchema = z.object({
    id: z.number(),
    content: z.string().min(1),
    authorId: z.number(),
});

export const chatCreateMessageSchema = z.object({
    content: z.string().min(1),
});
export type ChatMessageType = z.infer<typeof chatMessageSchema>;
export type ChatMessageUpdateType = z.infer<typeof chatCreateMessageSchema>;