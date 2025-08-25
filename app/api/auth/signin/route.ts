// import { useRouter } from "next/navigation";
import db from "../../../db/index";
import bcrypt from "bcrypt";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request:NextRequest) {
   
    try{
        const {email,password}=await request.json();

        const extUser=await db.user.findFirst({
            where:{
                email:email
            }
        })

        if(!extUser){
            return NextResponse.json({error:"User doesnot exist, please sign up"},{status:404});
        }

        const hashed_Password=extUser?.password;

        let is_password=await bcrypt.compare(password,hashed_Password??"");

        if(!is_password){
            return NextResponse.json({error:"Password mismatch"},{status:400});
        }

        return NextResponse.json({
            message:"User exist"
        },{status:200});

    }catch(e){
        return NextResponse.json({error:"Error while signing up"},{status:400});
    }
}