// =============================
// Elements
// =============================

const chatBox = document.getElementById("chat-box");
const input = document.getElementById("message");
const sendBtn = document.getElementById("send-btn");
const quickButtons = document.querySelectorAll(".quick-actions button");

const suggestions = [

    "What services do you provide?",

    "Do you build websites?",

    "Do you offer AI solutions?",

    "Do you build mobile apps?",

    "Tell me about SafeX",

    "How can I contact you?",

    "Do you provide cybersecurity?",

    "Do you offer internships?"

];

function showSuggestions() {

    const container = document.createElement("div");

    container.className = "suggestions";

    container.innerHTML = "<strong>💡 Suggested Questions</strong><br><br>";

    suggestions.forEach(question => {

        const btn = document.createElement("button");

        btn.textContent = question;

        btn.onclick = () => {

            input.value = question;

            sendMessage();

        };

        container.appendChild(btn);

    });

    chatBox.appendChild(container);

    scrollBottom();

}

// =============================
// Current Time
// =============================

function currentTime() {
    const now = new Date();

    return now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });
}

// =============================
// Create Message
// =============================

function createMessage(sender, text) {

    const message = document.createElement("div");

    message.className = `message ${sender}`;

    const icon =
        sender === "user"
            ? '<i class="fa-solid fa-user"></i>'
            : '<i class="fa-solid fa-robot"></i>';

    const name =
        sender === "user"
            ? "You"
            : "SafeX Assistant";

    message.innerHTML = `

        <div class="avatar">
            ${icon}
        </div>

        <div class="content">

            <div class="name">
                ${name}
            </div>

            <div class="bubble">
                ${text}
            </div>

            <div class="time">
                ${currentTime()}
            </div>

        </div>

    `;

    chatBox.appendChild(message);

    scrollBottom();
}

// =============================
// Scroll
// =============================

function scrollBottom(){

    chatBox.scrollTo({

        top:chatBox.scrollHeight,

        behavior:"smooth"

    });

}

// =============================
// Typing Animation
// =============================

function showTyping(){

    const typing=document.createElement("div");

    typing.className="message bot";

    typing.id="typing";

    typing.innerHTML=`

        <div class="avatar">

            <i class="fa-solid fa-robot"></i>

        </div>

        <div class="content">

            <div class="name">

                SafeX Assistant

            </div>

            <div class="bubble typing">

                <span></span>
                <span></span>
                <span></span>

            </div>

        </div>

    `;

    chatBox.appendChild(typing);

    scrollBottom();

}

function removeTyping(){

    const typing=document.getElementById("typing");

    if(typing){

        typing.remove();

    }

}

// =============================
// Send Message
// =============================

async function sendMessage(){

    const message=input.value.trim();

    if(message==="") return;

    createMessage("user",message);

    input.value="";

    input.focus();

    sendBtn.disabled=true;

    showTyping();

    try{

        const response=await fetch("/chat",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                message:message

            })

        });

        const data=await response.json();

        removeTyping();

        createMessage("bot",data.response);

    }

    catch(error){

        removeTyping();

        createMessage(

            "bot",

            "⚠️ Sorry, I couldn't connect to the server."

        );

    }

    sendBtn.disabled=false;

}

// =============================
// Events
// =============================

sendBtn.addEventListener("click",sendMessage);

input.addEventListener("keydown",function(e){

    if(e.key==="Enter"){

        sendMessage();

    }

});

// =============================
// Quick Buttons
// =============================

quickButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        input.value=button.innerText.trim();

        sendMessage();

    });

});

// =============================
// Initial Message
// =============================

window.onload=()=>{

    chatBox.innerHTML="";

    createMessage(

        "bot",

        `👋 Hello!<br><br>

        Welcome to <b>SafeX Solutions</b>.

        I'm your AI assistant.

        Ask me about:

        <ul>

        <li>Services</li>

        <li>Website Development</li>

        <li>AI Solutions</li>

        <li>Cybersecurity</li>

        <li>Contact Information</li>

        </ul>`

    );
    showSuggestions(); 

};