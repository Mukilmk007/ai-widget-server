  import WidgetPreview from "./components/WidgetPreview";
  import { useEffect, useState } from "react";


  function App() {


    const [agents, setAgents] = useState<any[]>([]);

    const [selectedAgent, setSelectedAgent] = useState("");

    const [agentName, setAgentName] = useState("");

    const [agentId, setAgentId] = useState("");

    const [currentWidgetName, setCurrentWidgetName] = useState("");

    const [newWidgetName, setNewWidgetName] = useState("");

    const [widgetNameError, setWidgetNameError] = useState("");

    const [agentDescription, setAgentDescription] = useState("");

    const [currentDescription, setCurrentDescription] = useState("");


    const [color, setColor] = useState("#2563eb");

    const [font, setFont] = useState("Arial");

    const [logo, setLogo] = useState<string | null>(null);


    const [loaded, setLoaded] = useState(false);

    const [agentIdError, setAgentIdError] = useState("");

    const [agentNameError, setAgentNameError] = useState("");

   const [model, setModel] = useState("");

   const [modelError, setModelError] = useState("");

   const [embedScript, setEmbedScript] = useState("");



    // Load all agents
    useEffect(() => {


      const loadAgents = async () => {

        try {

          const response = await fetch(
            "https://ai-widget-server.onrender.com/api/agents"
          );


          const data = await response.json();


          setAgents(data);


          if(data.length > 0){

            setSelectedAgent(data[0].id);

          }


        }
        catch(error){

          console.log(
            "Failed to load agents",
            error
          );

        }


      };


      loadAgents();


    },[]);




    // Load selected agent configuration
    useEffect(() => {


      if(!selectedAgent) return;

      setEmbedScript("");



      const loadAgent = async()=>{


        try{


          const response = await fetch(
            `https://ai-widget-server.onrender.com/api/agents/${selectedAgent}`
          );


          const data = await response.json();



          setColor(
            data.color || "#2563eb"
          );


          setFont(
            data.font || "Arial"
          );


          setLogo(
            data.logo || null
          );
          setModel(
              data.model || ""
            );

          setCurrentWidgetName(
              data.widgetName || ""
            );

          setCurrentDescription(
            data.description || ""
          );

         

          setLoaded(true);


        }
        catch(error){

          console.log(
            "Failed loading agent",
            error
          );

        }


      };


      loadAgent();


    },[selectedAgent]);





    // Save current agent
    const saveConfiguration = async()=>{


      const response = await fetch(

        `https://ai-widget-server.onrender.com/api/agents/${selectedAgent}`,

        {

          method:"PUT",

          headers:{
            "Content-Type":"application/json"
          },


          body:JSON.stringify({

            color,
            font,
            logo,
            description: currentDescription
            

          })

        }

      );
     


      const data = await response.json();

      setLogo(data.logo);

      setColor(data.color);

      setFont(data.font);


      console.log(
        "Saved Agent:",
        data
      );


      alert(
        "Configuration saved!"
      );


    };

     const generateEmbedScript = () => {

          const script = `
        <script src="https://ai-widget-server.onrender.com/widget.js"></script>

        <script>

        AIChatWidget.init({

          agentId:"${selectedAgent}"

        });

        </script>
        `;

          setEmbedScript(script);

        };
    const deleteAgent = async () => {

    if(!selectedAgent){
      return;
    }


    const confirmDelete = window.confirm(
      "Are you sure you want to delete this agent?"
    );


    if(!confirmDelete){
      return;
    }


    try {

      await fetch(
        `https://ai-widget-server.onrender.com/api/agents/${selectedAgent}`,
        {
          method:"DELETE"
        }
      );


      // remove from dropdown
      const updatedAgents = agents.filter(
        (agent) => agent.id !== selectedAgent
      );


      setAgents(updatedAgents);


      // select another agent
      if(updatedAgents.length > 0){

        setSelectedAgent(
          updatedAgents[0].id
        );

      }
      else{

        setSelectedAgent("");

      }


      alert("Agent deleted");


    }
    catch(error){

      console.log(
        "Delete failed",
        error
      );

    }

  };






    // Create new agent
  const createAgent = async()=>{

    try {


      let hasError = false;

      if(!model){

           setModelError(
            "AI Model is required"
          );


          hasError = true;

        }
        else{

          setModelError("");

        }

      if(!agentId.trim()){

        setAgentIdError(
          "Agent ID is required"
        );

        hasError = true;

      }
      else{

        setAgentIdError("");

      }



      if(!agentName.trim()){

        setAgentNameError(
          "Agent Name is required"
        );

        hasError = true;

      }
      else{

        setAgentNameError("");

      }
          if(!newWidgetName.trim()){

          setWidgetNameError(
            "Widget Name is required"
          );

          hasError = true;

        }
        else{

          setWidgetNameError("");

        }



      if(hasError){

        return;

      }




      const response = await fetch(

          "https://ai-widget-server.onrender.com/api/agents",

        {

          method:"POST",

          headers:{
            "Content-Type":"application/json"
          },


          body:JSON.stringify({

            id:agentId.trim(),

            name:agentName.trim(),
            widgetName: newWidgetName.trim(),

           description:agentDescription.trim(), 

            color:"#2563eb",

            font:"Arial",

            logo:null,

            llmProvider:"openrouter",

            model:model

          })

        }

      );





      if(!response.ok){

        const error =
          await response.json();


        console.log(
          "Create failed:",
          error
        );


        return;

      }





      const newAgent =
        await response.json();



      console.log(
        "Created Agent:",
        newAgent
      );



      setAgents(prev=>[

        ...prev,

        newAgent

      ]);



      setSelectedAgent(
        newAgent.id
      );



      setAgentId("");

      setAgentName("");
      setNewWidgetName("");

      setAgentDescription("");

      setModel("");


      setAgentIdError("");

      setAgentNameError("");



    }
    catch(error){


      console.log(
        "Create Agent Error:",
        error
      );


    }

  };





    if(!loaded){

      return(
        <div className="min-h-screen flex items-center justify-center">

          Loading...

        </div>
      );

    }





    return (

      <div className="min-h-screen bg-gray-300 p-8">


        <h1 className="text-3xl font-bold mb-8">

          AI Chat Widget Dashboard

        </h1>




        <div className="grid grid-cols-2 gap-8">





          <div>


            {/* Agent Management */}

            <div className="bg-white rounded-xl shadow p-6 mb-6">


              <h2 className="text-xl font-semibold mb-4">

                Agents

              </h2>



              <select

                value={selectedAgent}

                onChange={(e)=>
                  setSelectedAgent(e.target.value)
                }

                className="border p-2 w-full"

              >


                {
                  agents.map((agent)=>(

                    <option
                      key={agent.id}
                      value={agent.id}
                    >

                      {agent.name}

                    </option>

                  ))
                }


              </select>

                  <button

                      onClick={deleteAgent}

                      className="
                      bg-red-600
                      text-white
                      px-4
                      py-2
                      rounded
                      mt-4
                      "

                      >

                      Delete Agent

                    </button>



            </div>





            {/* Create Agent */}


            <div className="bg-white rounded-xl shadow p-6 mb-6">


              <h2 className="text-xl font-semibold mb-4">

                Create New Agent

              </h2>



            <input

                placeholder="Agent ID *"

                value={agentId}

                onChange={(e)=>{

                  setAgentId(e.target.value);

                  if(e.target.value.trim()){
                    setAgentIdError("");
                  }

                }}

                className="border p-2 w-full mt-2"

                />
                {agentIdError && (

                    <p className="text-red-500 text-sm mt-1">

                    ⚠ {agentIdError}

                    </p>

                    )}



                  <input

                      placeholder="Agent Name *"

                      value={agentName}

                      onChange={(e)=>{

                        setAgentName(e.target.value);

                        if(e.target.value.trim()){
                          setAgentNameError("");
                        }

                      }}

                      className="border p-2 w-full mt-2"

                      />
                      {agentNameError && (

                            <p className="text-red-500 text-sm mt-1">

                            ⚠ {agentNameError}

                            </p>

                            )}

                      <input

                            placeholder="Chat Widget Name *"

                            value={newWidgetName}

                            onChange={(e)=>{

                              setNewWidgetName(e.target.value);

                              if(e.target.value.trim()){

                                setWidgetNameError("");

                              }

                            }}

                            className="border p-2 w-full mt-2"

                            />


                            {widgetNameError && (

                            <p className="text-red-500 text-sm mt-1">

                            ⚠ {widgetNameError}

                            </p>

                            )}

              <textarea

                  placeholder="What should this chatbot do?"

                  value={agentDescription}

                  onChange={(e)=>
                    setAgentDescription(e.target.value)
                  }

                  className="border p-2 w-full mb-3 mt-2"

                  />


            <label className="font-semibold">
              AI Model
            </label>


            <select

                  value={model}

                  onChange={(e)=>{

                    setModel(e.target.value);

                    if(e.target.value){

                      setModelError("");

                    }

                  }}

                  className="border p-2 w-full mt-2"

                >

                  <option value="">
                    Select a model
                  </option>


                  <option value="openai/gpt-oss-120b:free">
                    OpenAI GPT OSS 120B (Free)
                  </option>


                  <option value="nvidia/nemotron-3-ultra:free">
                    NVIDIA Nemotron 3 Ultra (Free)
                  </option>


                  <option value="poolside/laguna-xs-2.1:free">
                    Poolside Laguna XS 2.1 (Free)
                  </option>


                  <option value="liquid/lfm2.5-2.6b:free">
                    Liquid LFM 2.5 2.6B (Free)
                  </option>


                </select>


                {modelError && (

                <p className="text-red-500 text-sm mt-1">

                  ⚠ {modelError}

                </p>

                )}


              <button

                onClick={createAgent}

                className="
                bg-green-600
                text-white
                px-4
                py-2
                rounded
                "

              >

                Create Agent

              </button>



            </div>


          </div>

              



         <div
          
          >
            <div className="bg-white rounded-xl shadow p-6">


              <h2 className="text-xl font-semibold mb-6">

                Widget Configuration

              </h2>





              <label className="font-semibold">

                Widget Color

              </label>


              <input

                type="color"

                value={color}

                onChange={(e)=>
                  setColor(e.target.value)
                }

                className="block mb-5"

              />





              <label className="font-semibold">

                Font

              </label>


              <select

                value={font}

                onChange={(e)=>
                  setFont(e.target.value)
                }

                className="border p-2 w-full mb-5"

              >

                <option>
                  Arial
                </option>

                <option>
                  Impact
                </option>

                <option>
                  Courier New
                </option>

                <option>
                  Georgia
                </option>

                <option>
                  Verdana
                </option>


              </select>





         <label className="font-semibold">
              Logo
            </label>


            <input

              type="file"

              accept="image/*"

              onChange={async(e)=>{


                const file =
                  e.target.files?.[0];


                if(!file){
                  return;
                }


                const formData =
                  new FormData();


                formData.append(
                  "logo",
                  file
                );


                const response =
                  await fetch(
                    "https://ai-widget-server.onrender.com/api/upload/logo",
                    {
                      method:"POST",
                      body:formData
                    }
                  );


                const data =
                  await response.json();
                  console.log("Uploaded logo response:", data);


                setLogo(
                  data.logo
                );


              }}

            className="block mb-5"

            />





              <button

                onClick={saveConfiguration}

                className="
                bg-blue-600
                text-white
                px-5
                py-2
                rounded
                "

              >

                Save Configuration

              </button>
              <button

                onClick={generateEmbedScript}

                className="
                bg-purple-600
                text-white
                px-5
                py-2
                rounded
                ml-3
                "

                >

                Generate Embed Script

                </button>
                {
  embedScript && (

    <div className="mt-6">

      <div className="flex justify-between items-center mb-2">

        <h3 className="font-semibold">
          Embed Script
        </h3>


        <button

                onClick={() => {

                  navigator.clipboard.writeText(embedScript);

                  alert("Script copied!");

                }}

                className="
                bg-gray-800
                text-white
                px-3
                py-1
                rounded
                text-sm
                "

              >

                Copy

              </button>


            </div>


            <textarea

              value={embedScript}

              readOnly

              className="
              border
              w-full
              h-40
              p-3
              font-mono
              text-sm
              "

            />


          </div>

        )
      }



            </div>


          </div>

            <WidgetPreview

              color={color}
              font={font}
              logo={logo}
              agentId={selectedAgent}
              widgetName={currentWidgetName}

            />

          </div>




        </div>



      

    );

  }


  export default App;