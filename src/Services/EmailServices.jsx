import { Api } from "./Api";

export const sendEmail=async(formData)=>{
   try{
     const response=await Api.post("/user/sentEmail",formData)
     return({success:true,data:response.data})
   }
   catch(err){
    const errMsg=response.err?.data?.message
    return({success:false,message:errMsg})


   }

}
