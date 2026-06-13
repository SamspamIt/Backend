import imagekit from "../config/imagekit.js";

export const uploadFile = async(req,res)=>{
    
    try{

        if(!req.file){
            return res.status(400).json({
                success: false,
                message:"please upload your file"
            })
        }
    const file= await imagekit.upload({
            file:req.file.buffer,
            fileName:`${Date.now()}-${req.file.originalname}`,
        })

        return res.status(200).json({
            success:true,
            message:"file uploaded successfully",
            fileURL: file.url
        })
    }catch(error){
        console.log(error.message)
        return res.status(500).json({
            success:false,
            message:"internal server error"
        })
    }
}