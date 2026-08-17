import { Router } from "express";
import multer from "multer";
import cloudinary from "../lib/cloudinary";
import fs from "fs";

const router = Router();


const upload = multer({
  dest: "uploads/logos/"
});


router.post(
  "/logo",
  upload.single("logo"),
  async (req, res) => {

    try {

      if (!req.file) {

        return res.status(400).json({
          error: "No logo uploaded"
        });

      }
      console.log({
            cloud:
                process.env.CLOUDINARY_CLOUD_NAME,

            key:
                process.env.CLOUDINARY_API_KEY ? "FOUND" : "MISSING",

            secret:
                process.env.CLOUDINARY_API_SECRET ? "FOUND" : "MISSING"
            });


      // Upload image to Cloudinary
     const result =
            await cloudinary.uploader.upload(
                req.file.path,
                {
                folder: "ai-widget/logos",
                resource_type: "image"
                }
            );

            console.log("Cloudinary upload success:", result.secure_url);


      // Delete temporary local file
      fs.unlink(
        req.file.path,
        () => {}
      );


      console.log(
        "Cloudinary URL:",
        result.secure_url
      );


      res.json({

        logo: result.secure_url

      });


    }
   catch(error:any) {

        console.log("Cloudinary full error:");
        console.log(JSON.stringify(error, null, 2));

        return res.status(500).json({
            error: error.message
        });

        }

  }
);


export default router;