import { pbkdf2Sync, randomBytes } from "crypto"

export const verifyPassword=(password:string,salt:string,hash:string):boolean=>{
const hashedBuffer=pbkdf2Sync(password,salt,10000,64,"sha512").toString('hex')
return hashedBuffer === hash
}

export const saltAndHashPassword=(password:string):{salt:string,hash:string} => {
    const salt=randomBytes(16).toString('hex')
    const hash=pbkdf2Sync(password,salt,10000,64,"sha512").toString('hex')
    return {salt,hash}
}