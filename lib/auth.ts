import CredentialsProvider from 'next-auth/providers/credentials';
import type { NextAuthOptions } from 'next-auth';
import bcrypt from 'bcryptjs';
import prisma from './prisma';

type AuthUser = { id: string; name?: string | null; email?: string | null };
type TokenType = { user?: AuthUser } & Record<string, any>;


export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                email: { label: 'Email', type: 'text' },
                password: { label: 'Password', type: 'password' },
            },
            async authorize(credentials: Record<string, any> | undefined): Promise<AuthUser | null> {
                if (!credentials?.email || !credentials?.password) return null;
                const user = await prisma.user.findUnique({ where: { email: String(credentials.email) } });
                if (!user) return null;
                const valid = await bcrypt.compare(String(credentials.password), String(user.password));
                if (!valid) return null;
                return { id: user.id.toString(), name: user.name || null, email: user.email || null };
            },
        }),
    ],
    session: { strategy: 'jwt' },
    callbacks: {
        async jwt({ token, user }: { token: TokenType; user?: AuthUser | undefined }): Promise<TokenType> {
            if (user) token.user = user;
            return token;
        },
        async session({ session, token }: { session: any; token: TokenType }): Promise<any> {
            if (token.user) session.user = token.user;
            return session;
        },
    },
};
