import Credentials from "next-auth/providers/credentials";
import { getUserFromDb } from "./users";
import { verifyPassword } from "./verifyUsers";
import { JWT } from "next-auth/jwt";
import Google from "next-auth/providers/google";
import { NextAuthConfig } from "next-auth";



    export const authOptions:NextAuthConfig={
    providers:[Credentials({
        credentials:{
            email:{type:"email",label:"Email",placeholder:"Enter your email"},
            password:{type:"password",label:"Password",placeholder:"Enter your password"},
        },
        authorize:async (credentials)=>{
           const {email,password}=credentials as {email:string,password:string}
           const user=await getUserFromDb(email)
           if (!user) {
             throw new Error("User not found")
           }
           const passwordVerify=verifyPassword(password,user?.salt,user?.hash)
           if (!passwordVerify) {
            throw new Error("Password is wrong or invalid")
           }
            return user
        },
        
    }),Google({
        authorization:{
            params:{
                prompt:"consent",
                access_type:"offline",
                response_type:"code"
            }
        }
    })],
    callbacks:{
      async   jwt({token,user,account}){
             if (user) {
                 token.id=user.id
                 token.name=user.name
                 token.email=user.email
                 if ('displayPhoto' in user) {
                     token.picture = user.displayPhoto as string;
                    }
                }
                if (account?.provider==="google") {
                    token.accessToken=account.access_token
                    token.refreshToken=account.refresh_token
                    token.expiresAt = Date.now() + (account.expires_at as number) * 1000
                }

                   if (token.refreshToken && Date.now() > (token.expiresAt as number)) {
        return await refreshAccessToken(token)
      }
            return token
        },
        async session({session,token}:{session:any, token:JWT}){
            if (token) {
                session.user={
                    name:token.name as string,
                    email:token.email as string,
                    image: token.picture as string,
                    id: token.id as string,
                    emailVerified:null
                }
            }
            return session
        }
    }
}

async function refreshAccessToken(token: JWT): Promise<JWT> {
  try {
    const url =
      "https://oauth2.googleapis.com/token?" +
      new URLSearchParams({
        client_id: process.env.AUTH_CLIENT_ID!,
        client_secret: process.env.AUTH_CLIENT_SECRET!,
        grant_type: "refresh_token",
        refresh_token: token.refreshToken as string,
      })

    const response = await fetch(url, {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      method: "POST",
    })

    const refreshedTokens = await response.json()

    if (!response.ok) throw refreshedTokens

    return {
      ...token,
      accessToken: refreshedTokens.access_token,
      expiresAt: Date.now() + refreshedTokens.expires_in * 1000,
      refreshToken: refreshedTokens.refresh_token ?? token.refreshToken, // reuse old refreshToken if new one not provided
    }
  } catch (error) {
    console.error("Error refreshing access token", error)
    return { ...token, error: "RefreshAccessTokenError" }
  }
}