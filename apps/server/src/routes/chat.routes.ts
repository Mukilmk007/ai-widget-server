import { Router } from "express";
import { prisma } from "../lib/prisma";
import { openrouter } from "../lib/openrouter";
import multer, { MulterError } from "multer";
import fs from "fs";
import { PDFParse } from "pdf-parse";

const router = Router();

const upload = multer({
  dest: "uploads/",

  limits: {
    fileSize: 10 * 1024 * 1024
  },

  fileFilter: (req, file, cb) => {

    const allowedTypes = [
      "application/pdf",
      "text/plain",
      "image/png",
      "image/jpeg"
    ];

    if (
      allowedTypes.includes(file.mimetype)
    ) {

      cb(null, true);

    }
    else {

      cb(
        new Error(
          "Unsupported file type. Please upload PDF, TXT, PNG or JPG."
        )
      );

    }

  }

});
router.post(
  "/",
  upload.single("file"),
  async (req, res) => {

    try {

      const {
        agentId,
        message
      } = req.body;

      const file = req.file;

      console.log(
        "Uploaded file:",
        file?.originalname
      );


      let fileContent = "";
      let imageDataUrl = "";


      // =========================
      // FILE PROCESSING
      // =========================

      if (file) {

        // PDF
        if (
          file.mimetype ===
          "application/pdf"
        ) {

          const buffer =
            fs.readFileSync(
              file.path
            );


          const parser =
            new PDFParse({
              data: buffer
            });


          const pdfData =
            await parser.getText();


          fileContent =
            pdfData.text;


          console.log(
            "PDF text extracted:",
            fileContent.length,
            "characters"
          );


          await parser.destroy();

        }


        // TXT
        else if (
          file.mimetype ===
          "text/plain"
        ) {

          fileContent =
            fs.readFileSync(
              file.path,
              "utf-8"
            );


          console.log(
            "TXT text extracted:",
            fileContent.length,
            "characters"
          );

        }


        // IMAGE
        else if (
          file.mimetype === "image/png" ||
          file.mimetype === "image/jpeg" ||
          file.mimetype === "image/jpg"
        ) {

          const imageBuffer =
            fs.readFileSync(
              file.path
            );


          const base64Image =
            imageBuffer.toString(
              "base64"
            );


          imageDataUrl =
            `data:${file.mimetype};base64,${base64Image}`;


          console.log(
            "Image converted to base64:",
            file.originalname
          );

        }

      }


      // =========================
      // VALIDATION
      // =========================

      if (
        !agentId ||
        !message
      ) {

        return res.status(400).json({

          error:
            "Agent ID and message required"

        });

      }


      // =========================
      // GET AGENT
      // =========================

      const agent =
        await prisma.agent.findUnique({

          where: {
            id: agentId
          }

        });


      if (!agent) {

        return res.status(404).json({

          error:
            "Agent not found"

        });

      }


      console.log(
        "Agent:",
        agent.name
      );


      console.log(
        "User Message:",
        message
      );


      // =========================
      // MODELS
      // =========================

      const models = [

        agent.model,

        "openrouter/free"

      ];


      // =========================
      // TEXT PROMPT
      // =========================

      let userPrompt = message;


      if (fileContent) {

        userPrompt = `
The user has uploaded a file.

Here is the content extracted from the file:

--- FILE CONTENT START ---

${fileContent}

--- FILE CONTENT END ---

User question:

${message}

Answer the user's question using the uploaded file content when relevant.

If the answer is not available in the file, clearly say that.
`;

      }


      // =========================
      // MODEL LOOP
      // =========================

      for (
        const model of models
      ) {

        try {

          console.log(
            "Trying model:",
            model
          );


          let userContent: any;


          // =========================
          // IMAGE MESSAGE
          // =========================

          if (imageDataUrl) {

            userContent = [

              {
                type: "text",

                text: message

              },

              {
                type: "image_url",

                image_url: {

                  url:
                    imageDataUrl

                }

              }

            ];

          }


          // =========================
          // NORMAL TEXT / PDF / TXT
          // =========================

          else {

            userContent =
              userPrompt;

          }


          const completion =
            await openrouter
              .chat
              .completions
              .create({

                model,

                messages: [

                  {
                    role: "system",

                    content:
                      agent.systemPrompt ||
                      agent.description ||
                      "You are a helpful assistant"

                  },


                  {
                    role: "user",

                    content:
                      userContent

                  }

                ]

              });


          const reply =
            completion
              .choices[0]
              .message
              .content;


          console.log(
            "Response generated using:",
            model
          );


          // =========================
          // DELETE UPLOADED FILE
          // =========================

          if (file) {

            fs.unlink(
              file.path,
              () => {}
            );

          }


          return res.json({

            reply

          });

        }


        catch (error: any) {

              console.log(
                `${model} failed`
              );

              console.log(
                "OpenRouter Error:",
                error?.response?.data ||
                error?.message ||
                error
              );

            }

      }


      // =========================
      // ALL MODELS FAILED
      // =========================

      if (file) {

        fs.unlink(
          file.path,
          () => {}
        );

      }


      return res.json({

        reply:
          "Sorry, AI service is temporarily unavailable."

      });

    }


    catch (error) {

      console.log(
        error
      );


      if (req.file) {

        fs.unlink(
          req.file.path,
          () => {}
        );

      }


      return res.status(500).json({

        error:
          "Chat failed"

        

      });
      

    }

  }
  
);
router.use(
  (
    error: any,
    req: any,
    res: any,
    next: any
  ) => {

    if (error instanceof MulterError) {

      if (error.code === "LIMIT_FILE_SIZE") {

        return res.status(400).json({
          error:
            "File is too large. Maximum file size is 10 MB."
        });

      }

      return res.status(400).json({
        error:
          "File upload failed."
      });

    }


    if (error) {

      return res.status(400).json({
        error:
          error.message ||
          "File upload failed."
      });

    }


    next();

  }
);


export default router;