import Credentials from "next-auth/providers/credentials";
import { getUserFromDb } from "./users";
import { verifyPassword } from "./verifyUsers";
import { JWT } from "next-auth/jwt";



    export const authOptions={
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
        
    })],
    callbacks:{
         jwt({token,user}:{token:JWT,user:any}){
             if (user) {
                 token.id=user.id
                 token.name=user.name
                 token.email=user.email
                 if ('displayPhoto' in user) {
                     token.picture = user.displayPhoto as string;
                    }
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
