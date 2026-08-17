import {Router} from "express";
import multer from "multer";

const router = Router();


const upload = multer({
    dest:"uploads/logos/"
});


router.post(
    "/logo",
    upload.single("logo"),
    async(req,res)=>{


        try{


            if(!req.file){

                return res.status(400).json({
                    error:"No logo uploaded"
                });

            }


            const logoUrl =
            `http://localhost:4000/uploads/logos/${req.file.filename}`;


            res.json({
                logo:logoUrl
            });


        }
        catch(error){

            res.status(500).json({
                error:"Upload failed"
            });

        }


    }
);


export default router;