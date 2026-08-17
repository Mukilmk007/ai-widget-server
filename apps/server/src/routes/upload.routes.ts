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


      // Upload image to Cloudinary
      const result =
        await cloudinary.uploader.upload(
          req.file.path,
          {
            folder: "ai-widget/logos"
          }
        );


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
    catch(error) {

      console.log(
        "Cloudinary upload error:",
        error
      );


      res.status(500).json({

        error: "Upload failed"

      });

    }

  }
);


export default router;