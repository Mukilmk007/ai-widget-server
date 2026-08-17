import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { generateSystemPrompt } from "../lib/promptGenerator";

const router = Router();


// Create Agent
router.post("/", async (req, res) => {

  try {

    const agent = await prisma.agent.create({

                data:{

                ...req.body,

                systemPrompt:
                generateSystemPrompt(
                req.body.description,
                req.body.name
                )

                }

                });


    res.json(agent);


  } catch(error) {

    console.log("CREATE AGENT ERROR:", error);


    res.status(500).json({
      error: "Failed to create agent"
    });

  }

});




// Get all agents
router.get("/", async (req, res) => {

  try {

    const agents = await prisma.agent.findMany();


    res.json(agents);


  } catch(error) {

    console.log("FETCH ALL AGENTS ERROR:", error);


    res.status(500).json({
      error: "Failed to fetch agents"
    });

  }

});




// Get single Agent
router.get("/:id", async (req, res) => {

  try {

    const agent = await prisma.agent.findUnique({

      where:{
        id:req.params.id
      }

    });


    if(!agent){

      return res.status(404).json({
        error:"Agent not found"
      });

    }


    res.json(agent);


  } catch(error) {

    console.log("FETCH AGENT ERROR:", error);


    res.status(500).json({
      error:"Failed to fetch agent"
    });

  }

});




// Update Agent
router.put("/:id", async (req, res) => {

  try {


    const agent = await prisma.agent.update({

      where:{
        id:req.params.id
      },

      data:req.body

    });


    res.json(agent);


  } catch(error) {


    console.log("UPDATE AGENT ERROR:", error);


    res.status(500).json({
      error:"Failed to update agent"
    });

  }

});




// Delete Agent
router.delete("/:id", async (req, res) => {

  try {


    const agent = await prisma.agent.delete({

      where:{
        id:req.params.id
      }

    });


    res.json(agent);


  } catch(error) {


    console.log("DELETE AGENT ERROR:", error);


    res.status(500).json({
      error:"Failed to delete agent"
    });

  }

});


export default router;