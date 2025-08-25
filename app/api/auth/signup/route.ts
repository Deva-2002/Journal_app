import { NextRequest, NextResponse } from "next/server";
import db from "../../../db/index"
import bcrypt from "bcrypt";

export async function POST(request:NextRequest) {
    
    try{
        
        const {name,email,password}=await request.json();

        if(!name || !email || !password){
            return NextResponse.json({error:"Missing fields"},{status:404});
        }


        const extUser = await db.user.findFirst({
            where:{
                email:email
            }
        })
                console.log("1");


        if(extUser){
            return NextResponse.json({error:"User already exists"},{status:400});
        }

                console.log("1");

        const hashed_Password=await bcrypt.hash(password,10);

        await db.user.create({
            data:{
                name:name,
                email:email,
                password:hashed_Password
            }
        })

        // redirect('/signin');

        return NextResponse.json({
        message:"User signed up"
    })

    }catch(e){
        return NextResponse.json({error:"Error while signing up"},{status:400});
    }
   
}