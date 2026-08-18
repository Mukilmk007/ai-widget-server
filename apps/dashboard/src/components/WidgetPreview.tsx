import { useEffect } from "react";


interface Props {

  color: string;

  font: string;

  logo: string | null;

  agentId: string;

  widgetName: string;

}



declare global {

  interface Window {

    AIChatWidget?: {

      init: (config: {

        color: string;

        font: string;

        logo: string | null;

        agentId: string;

        widgetName: string;

      }) => void;

    };

  }

}



function WidgetPreview({

  color,

  font,

  logo,

  agentId,

  widgetName

}: Props) {


  useEffect(() => {


    const initWidget = () => {


      if (!window.AIChatWidget) {

        return;

      }


      window.AIChatWidget.init({

        color,

        font,

        logo,

        agentId,

        widgetName

      });


    };



    if (window.AIChatWidget) {


      initWidget();


    } else {


      const script =
        document.createElement("script");


      script.src =
        "https://ai-widget-server.onrender.com/widget.js"


      script.onload = initWidget;


      document.body.appendChild(script);


    }



    return () => {


      const widget =
        document.getElementById(
          "ai-chat-widget"
        );


      widget?.remove();


    };


  }, [
    color,
    font,
    logo,
    agentId,
    widgetName
  ]);



  return (

    <div>

    

    </div>

  );

}


export default WidgetPreview;