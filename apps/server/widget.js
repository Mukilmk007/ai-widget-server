(function(){console.log(`WIDGET SCRIPT LOADED`);var e=class{host;shadow;isBotResponding=!1;messages=[];isRecording=!1;recordingTimer=null;recordingSeconds=0;recognition=null;finalTranscript=``;existingText=``;showTypingIndicator(){let e=this.shadow.querySelector(`#chat-body`),t=document.createElement(`div`);t.id=`typing-indicator`,t.className=`typing-indicator`,t.innerHTML=`

          <span></span>
          <span></span>
          <span></span>

        `,e?.appendChild(t),e&&(e.scrollTop=e.scrollHeight)}removeTypingIndicator(){this.shadow.querySelector(`#typing-indicator`)?.remove()}config={color:`#2563eb`,font:`Arial`,logo:null,agentId:``,widgetName:`AI Assistant`,preview:!1};constructor(e){console.log(`WIDGET LOADED`),this.host=document.createElement(`div`),e?.color&&(this.config.color=e.color),e?.font&&(this.config.font=e.font),e?.logo&&(this.config.logo=e.logo),e?.agentId&&(this.config.agentId=e.agentId),e?.widgetName&&(this.config.widgetName=e.widgetName),console.log(`Initial Config:`,this.config),this.host.id=`ai-chat-widget`,this.host.style.cssText=`

      all:initial;

      position:fixed;

      bottom:0;

      right:0;

      z-index:999999;

    `,this.shadow=this.host.attachShadow({mode:`open`});let t=document.createElement(`style`);if(t.textContent=`:host{all:initial;font-family:inherit;display:block}#chat-button{background:var(--widget-color,#2563eb);color:#fff;cursor:pointer;border:none;border-radius:50%;width:56px;height:56px;font-size:24px;position:fixed;bottom:24px;right:24px;box-shadow:0 4px 12px #0003}#chat-window{background:#fff;border-radius:12px;flex-direction:column;width:350px;height:500px;display:none;position:fixed;bottom:92px;right:24px;overflow:hidden;box-shadow:0 8px 30px #0003}#chat-header{background:var(--widget-color,#2563eb);color:#fff;justify-content:space-between;align-items:center;height:56px;padding:0 16px;font-size:16px;font-weight:700;display:flex}#close-button{color:#fff;cursor:pointer;background:0 0;border:none;font-size:24px}#chat-body{background:#f8fafc;flex:1;padding:16px;overflow-y:auto}.welcome-message{background:#fff;border-radius:10px;width:fit-content;padding:10px 12px;box-shadow:0 1px 3px #0000001a}#chat-input-area{background:#fff;border-top:1px solid #e5e7eb;gap:8px;padding:12px;display:flex}#chat-input-area input{border:1px solid #d1d5db;border-radius:8px;outline:none;flex:1;padding:10px}#send-button{color:#fff;cursor:pointer;background:#2563eb;border:none;border-radius:8px;width:42px}#chat-body{flex-direction:column;align-items:flex-start;padding:10px;display:flex;overflow-y:auto}.user-message{color:#fff;background:#2563eb;border-radius:15px 15px 0;align-self:flex-end;max-width:70%;margin:6px;padding:10px 14px;font-family:inherit}.ai-message{color:#000;background:#e5e7eb;border-radius:15px 15px 15px 0;align-self:flex-start;max-width:70%;margin:6px;padding:10px 14px;font-family:inherit}.typing-indicator{background:#e5e7eb;border-radius:15px;align-self:flex-start;gap:5px;margin:6px;padding:10px 14px;display:flex}.typing-indicator span{background:#555;border-radius:50%;width:7px;height:7px;animation:1.2s infinite bounce}.typing-indicator span:nth-child(2){animation-delay:.2s}.typing-indicator span:nth-child(3){animation-delay:.4s}@keyframes bounce{0%,80%,to{transform:translateY(0)}40%{transform:translateY(-6px)}}#emoji-button{cursor:pointer;background:#e5e7eb;border:none;border-radius:8px;width:42px;font-size:20px}#emoji-picker{background:#fff;border-radius:10px;flex-wrap:wrap;gap:8px;width:220px;padding:10px;display:none;position:absolute;bottom:60px;left:10px;box-shadow:0 4px 12px #0003}#emoji-picker span{cursor:pointer;font-size:24px}#emoji-picker span:hover{transform:scale(1.2)}#mic-button{cursor:pointer;white-space:nowrap;background:#e5e7eb;border:none;border-radius:8px;min-width:42px;padding:0 6px;font-size:14px}#chat-input{resize:none;border:1px solid #d1d5db;border-radius:8px;outline:none;flex:1;padding:10px;font-family:inherit}#message-input-wrapper{flex:1;align-items:flex-end;display:flex;position:relative}#message-input-wrapper textarea{box-sizing:border-box;width:100%;padding:10px 40px 10px 42px}#attachment-button{cursor:pointer;z-index:2;background:0 0;border:none;font-size:20px;position:absolute;bottom:8px;left:8px}#file-preview{z-index:3;position:absolute;bottom:42px;left:42px;right:8px}.file-preview-item{background:#f1f5f9;border-radius:6px;align-items:center;gap:6px;padding:6px 8px;font-size:12px;display:flex}.file-name{text-overflow:ellipsis;white-space:nowrap;flex:1;overflow:hidden}#remove-file{cursor:pointer;background:0 0;border:none;font-size:16px}#file-upload-box{align-items:center;gap:10px;display:flex}`,this.shadow.appendChild(t),document.body.appendChild(this.host),this.config.agentId)this.loadAgentConfig(this.config.agentId).then(()=>{this.render(),this.attachEvents()});else if(this.render(),this.attachEvents(),this.config.preview){let e=this.shadow.querySelector(`#chat-window`),t=this.shadow.querySelector(`#chat-button`);e&&t&&(e.style.display=`flex`,t.style.visibility=`hidden`)}}async loadAgentConfig(e){try{console.log(`Fetching Agent:`,e);let t=await(await fetch(`https://ai-widget-server.onrender.com/api/agents/${e}`)).json();console.log(`Agent Data:`,t),t.widgetName&&!this.config.widgetName&&(this.config.widgetName=t.widgetName),(!this.config.color||this.config.color===`#2563eb`)&&t.color&&(this.config.color=t.color),(!this.config.font||this.config.font===`Arial`)&&t.font&&(this.config.font=t.font),this.config.logo||t.logo&&(this.config.logo=t.logo),console.log(`Loaded Agent Config:`,this.config)}catch(e){console.log(`Failed loading agent config`,e)}}destroy(){document.getElementById(`ai-chat-widget`)?.remove()}stopRecording(){this.isRecording=!1,this.recognition&&this.recognition.stop(),this.recordingTimer&&=(clearInterval(this.recordingTimer),null),this.recordingSeconds=0,this.finalTranscript=``;let e=this.shadow.querySelector(`#mic-button`);e&&(e.textContent=`🎤`)}render(){let e=document.createElement(`div`),t=this.config.logo?`
      <img
        src="${this.config.logo}"
        style="
        width:32px;
        height:32px;
        border-radius:50%;
        "
      />
      `:`💬`;e.innerHTML=`



    <button
      id="chat-button"
      style="
      background:${this.config.color};
      font-family:${this.config.font};
      "
    >

      ${t}

    </button>




    <div id="chat-window">


      <div 
        id="chat-header"
        style="
        background:${this.config.color};
        font-family:${this.config.font};
        "
        >


        <span style="
        font-family:${this.config.font};
        font-size:30px;
        ">

        ${this.config.widgetName}

        </span>



        <button id="close-button">

        ×

        </button>



      </div>





      <div id="chat-body">


        <div class="ai-message">

          👋 Hello! How can I help you?

          </div>



      </div>

              <div id="chat-input-area">


         <button id="emoji-button">
              😀
            </button>


            <div id="emoji-picker">

              <span>😀</span>
              <span>😂</span>
              <span>😍</span>
              <span>❤️</span>
              <span>👍</span>
              <span>👏</span>
              <span>🔥</span>
              <span>🚀</span>
              <span>🎉</span>
              <span>😊</span>

            </div>
            <div id="message-input-wrapper">

                <div id="file-preview"></div>

               <button
                  id="attachment-button"
                  type="button"
                >
                  📎
                </button>

                <textarea
                  id="chat-input"
                  placeholder="Type a message..."
                  rows="2"
                ></textarea>

              

          </div>

            <input
                id="file-input"
                type="file"
                accept=".pdf,.txt,.png,.jpg,.jpeg"
                style="display:none;"
              />

             <button id="mic-button">
                🎤
              </button>


         <button 
            id="send-button"
            style="
              background:${this.config.color};
            "
          >
            ➤
          </button>


        </div>




    </div>


    `,this.shadow.appendChild(e)}attachEvents(){let e=this.shadow.querySelector(`#chat-button`),t=this.shadow.querySelector(`#close-button`),n=this.shadow.querySelector(`#chat-window`),r=this.shadow.querySelector(`#chat-input`),i=this.shadow.querySelector(`#attachment-button`),a=this.shadow.querySelector(`#file-input`);i?.addEventListener(`click`,()=>{a?.click()}),a?.addEventListener(`change`,()=>{let e=a.files?.[0];e&&(console.log(`Selected file:`,e.name),o&&(o.innerHTML=`

                  <div class="file-preview-item">

                    <span>📄</span>

                    <span class="file-name">
                      ${e.name}
                    </span>

                    <button
                      id="remove-file"
                      type="button"
                    >
                      ×
                    </button>

                  </div>

                `))});let o=this.shadow.querySelector(`#file-preview`),s=this.shadow.querySelector(`#emoji-button`),c=this.shadow.querySelector(`#emoji-picker`);s?.addEventListener(`click`,()=>{c&&(c.style.display=c.style.display===`flex`?`none`:`flex`)});let l=this.shadow.querySelector(`#mic-button`),u=this.shadow.querySelector(`#send-button`);e?.addEventListener(`click`,()=>{n?.style.setProperty(`display`,`flex`),e.style.visibility=`hidden`}),t?.addEventListener(`click`,()=>{n&&(n.style.display=`none`),e&&(e.style.visibility=`visible`)}),c?.querySelectorAll(`span`).forEach(e=>{e.addEventListener(`click`,()=>{r&&(r.value+=e.textContent)})}),l?.addEventListener(`click`,()=>{if(this.isRecording){this.isRecording=!1,this.recognition&&this.recognition.stop(),this.recordingTimer&&=(clearInterval(this.recordingTimer),null),this.recordingSeconds=0,l.textContent=`🎤`;return}let e=window.SpeechRecognition||window.webkitSpeechRecognition;if(!e){alert(`Speech recognition is not supported in this browser.`);return}this.recognition=new e,this.recognition.lang=`en-US`,this.recognition.continuous=!0,this.recognition.interimResults=!0,this.isRecording=!0,this.recordingSeconds=0,this.finalTranscript=``,this.existingText=r?.value||``,this.recordingTimer=window.setInterval(()=>{this.recordingSeconds++;let e=this.recordingSeconds.toString().padStart(2,`0`);l.textContent=`🔴 00:${e}`},1e3),this.recognition.onstart=()=>{console.log(`Listening...`)},this.recognition.onresult=e=>{let t=``;for(let n=e.resultIndex;n<e.results.length;n++){let r=e.results[n][0].transcript;e.results[n].isFinal?this.finalTranscript+=r+` `:t+=r}r&&(r.value=this.existingText+` `+this.finalTranscript+t)},this.recognition.onerror=e=>{console.log(`Speech error:`,e.error)},this.recognition.start()}),u?.addEventListener(`click`,async()=>{if(!r||!r.value.trim()||this.isBotResponding)return;let e=r.value,t=a?.files?.[0];if(t&&t.size>10485760){this.addMessage(`ai`,`File is too large. Maximum file size is 10 MB.`),r.value=``,o&&(o.innerHTML=``),a&&(a.value=``);return}this.stopRecording(),this.addMessage(`user`,e),r.value=``,o&&(o.innerHTML=``),a&&(a.value=``),this.showTypingIndicator(),this.isBotResponding=!0,u.disabled=!0;try{let n=new FormData;n.append(`agentId`,this.config.agentId),n.append(`message`,e),t&&(console.log(`Sending file:`,t.name),n.append(`file`,t));let i=await fetch(`http://localhost:4000/api/chat`,{method:`POST`,body:n});if(!i.ok){let e=await i.json();throw Error(e.error||`File upload failed.`)}let a=await i.json();r.value=``,this.removeTypingIndicator(),this.addMessage(`ai`,a.reply)}catch(e){console.log(`Chat Error:`,e),this.removeTypingIndicator(),this.addMessage(`ai`,e instanceof Error?e.message:`Something went wrong.`)}this.isBotResponding=!1,u.disabled=!1,r.focus()}),r?.addEventListener(`keydown`,e=>{e.key===`Enter`&&u?.click()})}addMessage(e,t){this.messages.push({sender:e,text:t});let n=this.shadow.querySelector(`#chat-body`);if(!n)return;let r=document.createElement(`div`);r.className=e===`user`?`user-message`:`ai-message`,r.textContent=t,n.appendChild(r),n.scrollTop=n.scrollHeight}};window.AIChatWidget=new class{widget;init(t){this.widget&&this.widget.destroy(),this.widget=new e(t)}}})();