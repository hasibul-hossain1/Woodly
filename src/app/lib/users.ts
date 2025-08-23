import { dbConnect } from "./db"


export type User={
    id?:string;
    displayPhoto:string;
    name:string;
    email:string;
    hash:string;
    salt:string
}

export const getUserFromDb=async (email:string):Promise<User | null>=>{
    const userCollection=await dbConnect('users')
    const user=await userCollection.findOne({email})
    if (!user) return null
    return {
        id:user._id.toString(),
        name:user.name,
        email:user.email,
        hash:user.hash,
        salt:user.salt,
        displayPhoto:user.displayPhoto
    }
}