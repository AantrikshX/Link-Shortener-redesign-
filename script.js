const extend = document.querySelector(".motion");
const append = document.querySelector(".extcrd1");
const section1 = document.querySelector(".section1")

let shrtcard = null;
let hideTimeout = null;

function showCard() {
    if (!shrtcard) {
        shrtcard = document.createElement("div");
        shrtcard.style.height = "auto";
        shrtcard.style.width = "12vw";
        shrtcard.style.backgroundColor = "white";
        shrtcard.style.opacity = "0";
        shrtcard.style.transition = "opacity 0.3s ease";
        shrtcard.style.position = "absolute";
        shrtcard.style.zIndex = "2";
        shrtcard.style.top = "0vw";
        shrtcard.style.right = "1vw";
        shrtcard.style.left = "auto";
        shrtcard.style.transform = "none";
        shrtcard.style.display = "flex";
        shrtcard.style.flexDirection = "column";
        shrtcard.style.alignItems = "flex-start";
        shrtcard.style.padding = "0.5vw";
        shrtcard.style.gap = "0.5vw";
        shrtcard.style.border = "1px solid #ccc";
        shrtcard.style.borderRadius = "5px";
        shrtcard.style.boxShadow = "none";

        const baseBtnStyle = `
            background: none;
            border: none;
            color: #333;
            font-size: 1vw;
            cursor: pointer;
            padding: 0.5vw 0.5vw;
            font-weight: 500;
            text-align: left;
            width: 100%;
        `;


        const shortenBtn = document.createElement("button");
        shortenBtn.textContent = "Shorten Link";
        shortenBtn.style.cssText = baseBtnStyle;
        shortenBtn.addEventListener("mouseenter", () => {
            shortenBtn.style.textDecoration = "underline";
        });
        shortenBtn.addEventListener("mouseleave", () => {
            shortenBtn.style.textDecoration = "none";
        });
        shortenBtn.addEventListener("click", () => {
        document.querySelector("#hhhhead").scrollIntoView({ behavior: "smooth" });
       
    
        });

        const qrBtn = document.createElement("button");
        qrBtn.textContent = "Generate QR";
        qrBtn.style.cssText = baseBtnStyle;
        qrBtn.addEventListener("mouseenter", () => {
            qrBtn.style.textDecoration = "underline";
        });
        qrBtn.addEventListener("mouseleave", () => {
            qrBtn.style.textDecoration = "none";
        });
        qrBtn.addEventListener("click", () => {
        document.querySelector("#hhhhead").scrollIntoView({ behavior: "smooth" });

        });

        shrtcard.appendChild(shortenBtn);
        shrtcard.appendChild(qrBtn);

        shrtcard.addEventListener("mouseenter", () => {
            clearTimeout(hideTimeout);
        });

        shrtcard.addEventListener("mouseleave", () => {
            hideCard();
        });

        append.appendChild(shrtcard);

        requestAnimationFrame(() => {
            shrtcard.style.opacity = "1";
        });
    }
}

function hideCard() {
    if (shrtcard) {
        shrtcard.style.opacity = "0";
        hideTimeout = setTimeout(() => {
            if (shrtcard) {
                shrtcard.remove();
                shrtcard = null;
            }
        }, 300);
    }
}

extend.addEventListener("mouseenter", () => {
    clearTimeout(hideTimeout);
    showCard();
});

extend.addEventListener("mouseleave", () => {
    hideTimeout = setTimeout(() => {
        hideCard();
    }, 100);
});

const shrtbtn = document.querySelector(".shrurl")
const QRbtn = document.querySelector(".qrcode")
const featcard = document.querySelector(".featcard")
const QRtxt1 = document.querySelector(".featcardhead")
const QRtxt2 = document.querySelector(".featcardhead2")
const inputbox = document.querySelector(".card-input")
const inputdiv = document.querySelector(".featcardinput")
const cardbtn = document.querySelector(".cardbutton")
const qrbtnimg = document.querySelector(".cardqrimg")
const QRbtntxt = document.querySelector(".qrtxt")
const linkbtntxt = document.querySelector(".linktxt")

 
QRbtn.addEventListener('click', function(){

    QRbtn.style.backgroundColor = "white"
    QRbtntxt.style.color = "#351a52"
    shrtbtn.style.backgroundColor = "transparent"
 
    linkbtntxt.style.color = "white"
    QRtxt1.textContent = "Create a QR Code"
    QRtxt2.textContent = " Enter your QR Code destination"
    if (window.innerWidth >= 500) {
    inputbox.style.width = "30vw";
    inputdiv.style.width = "31vw";
    cardbtn.style.width = "20vw";
  }
    qrbtnimg.style.backgroundColor = "#EEEAE3"
    qrbtnimg.style.border = "2px solid rgb(214, 211, 205) "
    qrbtnimg.style.backgroundImage = "url('icons/final%20edited%20qr.png')";
    qrbtnimg.style.backgroundSize = "280px 280px"
    qrbtnimg.style.backgroundPosition = "center";    
    qrbtnimg.style.backgroundRepeat = "no-repeat";
    cardbtn.value = "Get your QR code for free"

    
})


shrtbtn.addEventListener('click', function(){
    shrtbtn.style.backgroundColor = "white"
    linkbtntxt.style.color = "#351a52"
     QRbtn.style.backgroundColor = "transparent"
     QRbtntxt.style.color = "white"
    //  shrtbtn.classList.remove("shrurl");
    QRtxt1.textContent = "Shorten a long link"
     QRtxt2.textContent = "Paste your long link here"
     if (window.innerWidth >= 500) {
     inputbox.style.width = "52.5vw"
     cardbtn.style.width = "17vw"
     }
     qrbtnimg.style.backgroundColor = "white"
     qrbtnimg.style.border = "none "
     qrbtnimg.style.backgroundImage = "none"
    cardbtn.value = "Get your link for free"
})

//next DAy

const logincrdactiv = document.querySelector(".login")
const logincrd = document.querySelector(".logincrd")

let logvalue = 0
let signupvalue =0;

let loginhere;
let signuphere;

logincrdactiv.addEventListener('click', function () {
    if (logvalue == 0) {
        loginhere = document.createElement("div")
        loginhere.style.width = "300px"
        loginhere.style.padding = "20px"
        loginhere.style.backgroundColor = "#fff"
        loginhere.style.borderRadius = "12px"
        loginhere.style.boxShadow = "0 4px 20px rgba(0,0,0,0.2)"
        loginhere.style.display = "flex"
        loginhere.style.flexDirection = "column"
        loginhere.style.gap = "12px"
        loginhere.style.fontFamily = "Arial"
        
        
        const title = document.createElement("h2")
        title.textContent = "Login"
        title.style.margin = "0"
        title.style.color = "#333"
        title.style.textAlign = "center"
        loginhere.appendChild(title)

        
        const userInput = document.createElement("input")
        userInput.type = "text"
        userInput.placeholder = "Username"
        userInput.style.padding = "10px"
        userInput.style.border = "1px solid #ccc"
        userInput.style.borderRadius = "6px"
        loginhere.appendChild(userInput)

        
        const passInput = document.createElement("input")
        passInput.type = "password"
        passInput.placeholder = "Password"
        passInput.style.padding = "10px"
        passInput.style.border = "1px solid #ccc"
        passInput.style.borderRadius = "6px"
        loginhere.appendChild(passInput)

        
        const loginBtn = document.createElement("button")
        loginBtn.textContent = "Login"
        loginBtn.style.padding = "10px"
        loginBtn.style.backgroundColor = "#6A5ACD"
        loginBtn.style.color = "#fff"
        loginBtn.style.border = "none"
        loginBtn.style.borderRadius = "6px"
        loginBtn.style.cursor = "pointer"
        loginBtn.style.fontWeight = "bold"
        loginhere.appendChild(loginBtn)

        // OR separator
        const orDivider = document.createElement("div");
        orDivider.textContent = "or";
        orDivider.style.textAlign = "center";
        orDivider.style.color = "#888";
        orDivider.style.fontSize = "14px";
        loginhere.appendChild(orDivider);

    // Google button
    const googleBtn = document.createElement("button");
    googleBtn.textContent = "Continue with Google";
    googleBtn.style.padding = "10px";
    googleBtn.style.border = "1px solid #ccc";
    googleBtn.style.backgroundColor = "#fff";
    googleBtn.style.display = "flex";
    googleBtn.style.alignItems = "center";
    googleBtn.style.justifyContent = "center";
    googleBtn.style.gap = "10px";
    googleBtn.style.borderRadius = "6px";
    googleBtn.style.cursor = "pointer";
    googleBtn.style.fontWeight = "500";

    // Google icon (emoji fallback)
    const googleIcon = document.createElement("img");
    googleIcon.src = "https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"; // Official Google logo
    googleIcon.style.width = "18px";
    googleIcon.style.height = "18px";
    googleIcon.style.objectFit = "contain";
    googleIcon.alt = "Google logo";

    googleBtn.prepend(googleIcon);
    loginhere.appendChild(googleBtn);

//     const emailBtn = document.createElement("button");
//     emailBtn.textContent = "Continue with Email";
//     emailBtn.style.padding = "10px";
//     emailBtn.style.border = "1px solid #ccc";
//     emailBtn.style.backgroundColor = "#fff";
//     emailBtn.style.display = "flex";
//     emailBtn.style.alignItems = "center";
//     emailBtn.style.justifyContent = "center";
//     emailBtn.style.gap = "10px";
//     emailBtn.style.borderRadius = "6px";
//         emailBtn.style.cursor = "pointer";
//     emailBtn.style.fontWeight = "500";

// // Email icon
//     const emailIcon = document.createElement("img");
//     emailIcon.src = "https://upload.wikimedia.org/wikipedia/commons/4/4e/Mail_%28iOS%29.svg"; // Email SVG logo
//     emailIcon.style.width = "18px";
//     emailIcon.style.height = "18px";
//     emailIcon.style.objectFit = "contain";
//     emailIcon.alt = "Email logo";

//     emailBtn.prepend(emailIcon);

// // Add to login card
//     loginhere.appendChild(emailBtn);

    const signupText = document.createElement("p");
    signupText.innerHTML = `Don't have an account? <span id="signup-link" style="color:#6A5ACD; cursor:pointer; font-weight:500;">Sign up</span>`;
    signupText.style.textAlign = "center";
    signupText.style.fontSize = "14px";
    signupText.style.color = "#666";
    signupText.style.margin = "0";

    loginhere.appendChild(signupText);


        logincrd.appendChild(loginhere)
        logvalue = 1

        if (signupvalue === 1 && signuphere) {
            signuphere.remove();
            signupvalue = 0;
            }
    } else {
        loginhere.remove()
        logvalue = 0
    }
})




const signupcrd = document.querySelector(".signupcrd")
const signupcrdactiv = document.querySelector(".signup")



signupcrdactiv.addEventListener('click', function () {
    if (signupvalue == 0) {
        signuphere = document.createElement('div');
        signuphere.style.width = "320px";
        signuphere.style.padding = "25px";
        signuphere.style.backgroundColor = "#fff";
        signuphere.style.borderRadius = "16px";
        signuphere.style.boxShadow = "0 6px 30px rgba(0, 0, 0, 0.15)";
        signuphere.style.display = "flex";
        signuphere.style.flexDirection = "column";
        signuphere.style.gap = "14px";
        signuphere.style.fontFamily = "Segoe UI, sans-serif";

        // Title
        const title = document.createElement("h2");
        title.textContent = "Create Account";
        title.style.textAlign = "center";
        title.style.marginBottom = "10px";
        title.style.color = "#333";
        signuphere.appendChild(title);

        // Name input
        const nameInput = document.createElement("input");
        nameInput.type = "text";
        nameInput.placeholder = "Full Name";
        nameInput.style.cssText = inputStyles();
        signuphere.appendChild(nameInput);

        // Email input
        const emailInput = document.createElement("input");
        emailInput.type = "email";
        emailInput.placeholder = "Email";
        emailInput.style.cssText = inputStyles();
        signuphere.appendChild(emailInput);

        // Password input
        const passInput = document.createElement("input");
        passInput.type = "password";
        passInput.placeholder = "Password";
        passInput.style.cssText = inputStyles();
        signuphere.appendChild(passInput);

        // Confirm password
        const confirmInput = document.createElement("input");
        confirmInput.type = "password";
        confirmInput.placeholder = "Confirm Password";
        confirmInput.style.cssText = inputStyles();
        signuphere.appendChild(confirmInput);

        // Sign up button
        const signupBtn = document.createElement("button");
        signupBtn.textContent = "Sign Up";
        signupBtn.style.padding = "12px";
        signupBtn.style.backgroundColor = "#6A5ACD";
        signupBtn.style.color = "#fff";
        signupBtn.style.border = "none";
        signupBtn.style.borderRadius = "8px";
        signupBtn.style.fontWeight = "bold";
        signupBtn.style.cursor = "pointer";
        signupBtn.style.fontSize = "15px";
        signuphere.appendChild(signupBtn);

        // Already have account
       const loginText = document.createElement("p");
        loginText.innerHTML = `Already have an account? <span id="login-link" style="color:#6A5ACD; cursor:pointer; font-weight:500;">Login</span>`;
        loginText.style.textAlign = "center";
        loginText.style.fontSize = "14px";
        loginText.style.color = "#666";
        loginText.style.margin = "0";
        signuphere.appendChild(loginText);


        // OR Divider
        const orText = document.createElement("div");
        orText.textContent = "or";
        orText.style.textAlign = "center";
        orText.style.color = "#888";
        orText.style.fontSize = "14px";
        signuphere.appendChild(orText);

// Google button
        const googleBtn = document.createElement("button");
        googleBtn.textContent = "Continue with Google";
        googleBtn.style.padding = "10px";
        googleBtn.style.border = "1px solid #ccc";
        googleBtn.style.backgroundColor = "#fff";
        googleBtn.style.display = "flex";
        googleBtn.style.alignItems = "center";
        googleBtn.style.justifyContent = "center";
        googleBtn.style.gap = "10px";
        googleBtn.style.borderRadius = "6px";
        googleBtn.style.cursor = "pointer";
        googleBtn.style.fontWeight = "500";

// Google icon
        const googleIcon = document.createElement("img");
        googleIcon.src = "https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg";
        googleIcon.style.width = "18px";
        googleIcon.style.height = "18px";
        googleIcon.style.objectFit = "contain";
        googleIcon.alt = "Google logo";

        googleBtn.prepend(googleIcon);
        signuphere.appendChild(googleBtn);


        signupcrd.appendChild(signuphere);
        signupvalue = 1;


        if (logvalue === 1 && loginhere) {
            loginhere.remove();
            logvalue = 0;
            }
    } else {
        signuphere.remove();
        signupvalue = 0;
    }
});

// ✅ Input style generator function
function inputStyles() {
    return `
        padding: 10px;
        border: 1px solid #ccc;
        border-radius: 6px;
        font-size: 14px;
        outline: none;
        transition: border-color 0.3s;
    `;
}


document.addEventListener("click", function (e) {
    if (e.target.id === "login-link") {
        // Close signup card if open
        if (signupvalue === 1 && signuphere) {
            signuphere.remove();
            signupvalue = 0;
        }

        // Open login card if not already open
        if (logvalue === 0) {
            logincrdactiv.click(); // Simulates clicking the .login button
        }
    }
});


document.addEventListener("click", function (e) {
    if (e.target.id === "signup-link") {
        // Close login card if open
        if (logvalue === 1 && loginhere) {
            loginhere.remove();
            logvalue = 0;
        }

        // Open signup card if not already open
        if (signupvalue === 0) {
            signupcrdactiv.click(); // Simulates clicking the .signup button
        }
    }
});

const blogbtnofnav = document.querySelector(".blog")

blogbtnofnav.addEventListener("click" , function(){
    document.querySelector("#section2").scrollIntoView({ behavior: "smooth" });
})



document.querySelector(".navconta").addEventListener("click", function () {
  document.querySelector("footer").scrollIntoView({ behavior: "smooth" });
});




// document.addEventListener("DOMContentLoaded", () => {
//   if (window.innerWidth < 400) {
//     const navfeaList = document.querySelector(".navfea1");
//     if (navfeaList) {
//       navfeaList.remove();
//     }
//   }
// });

window.addEventListener("load", () => {
  const navfea1 = document.querySelector(".navfea1");
  console.log("Width:", window.innerWidth);
  console.log("Found .navfea1:", !!navfea1);

  if (window.innerWidth < 500 && navfea1) {
    navfea1.remove();
    console.log("✅ .navfea1 removed");
  } else {
    console.log("❌ Condition not met or element not found");
  }
});

window.addEventListener("load", () => {
  const navfea2 = document.querySelector(".navfea2");
  console.log("Width:", window.innerWidth);
  console.log("Found .navfea2:", !!navfea2);

  if (window.innerWidth < 500 && navfea2) {
    navfea2.remove();
    console.log("✅ .navfea2 removed");
  } else {
    console.log("❌ Condition not met or element not found");
  }
});

window.addEventListener("load", () => {
  const bttxtElements = document.querySelectorAll(".bttxt");
  console.log("Width:", window.innerWidth);
  console.log("Found .bttxt:", bttxtElements.length);

  if (window.innerWidth < 500 && bttxtElements.length) {
    bttxtElements.forEach(el => el.remove());
    console.log("✅ All .bttxt elements removed");
  } else {
    console.log("❌ Condition not met or no .bttxt elements found");
  }
});


window.addEventListener("load", () => {
  const cardqrimg = document.querySelector(".cardqrimg");
  console.log("Width:", window.innerWidth);
  console.log("Found .cardqrimg:", !!cardqrimg);

  if (window.innerWidth < 500 && cardqrimg) {
    cardqrimg.remove();
    console.log("✅ .cardqrimg removed");
  } else {
    console.log("❌ Condition not met or element not found");
  }
});


window.addEventListener("load", () => {
  const br = document.querySelector("br");
  console.log("Width:", window.innerWidth);
  console.log("Found br", !!br);

  if (window.innerWidth < 500 && br) {
    br.remove();
    console.log("✅ br removed");
  } else {
    console.log("❌ Condition not met or element not found");
  }
});


window.addEventListener("load", () => {
  const r1sidesscbr = document.querySelector(".r1sidesscbr");
  console.log("Width:", window.innerWidth);
  console.log("Found r1sidesscbr", !!r1sidesscbr);

  if (window.innerWidth < 500 && r1sidesscbr) {
    r1sidesscbr.remove();
    console.log("✅ r1sidesscbr removed");
  } else {
    console.log("❌ Condition not met or element not found");
  }
});



window.addEventListener("load", () => {
  const adsbox = document.querySelector(".ads-box");
  console.log("Width:", window.innerWidth);
  console.log("Found adsbox", !!adsbox);

  if (window.innerWidth < 500 && adsbox) {
    adsbox.remove();
    console.log("✅ adsbox removed");
  } else {
    console.log("❌ Condition not met or element not found");
  }
});


window.addEventListener("load", () => {
  const r1side = document.querySelector(".r1side");
  console.log("Width:", window.innerWidth);
  console.log("Found r1side", !!r1side);

  if (window.innerWidth < 500 && r1side) {
    r1side.remove();
    console.log("✅ r1side removed");
  } else {
    console.log("❌ Condition not met or element not found");
  }
});



if (window.innerWidth < 500) {
    const mobilemenulogo = document.querySelector(".mobileMenulogo");
    const mobilemenucont = document.querySelector(".mobilemenucont");
    const mobilemenu = document.querySelector(".mobilemenu");

    let mobilemenuvalue = 0;

    mobilemenulogo.addEventListener("click", function () {
        console.log("Clicked");

        if (mobilemenuvalue === 0) {
            document.querySelector("body").style.position = "relative";

            // Overlay container
            mobilemenucont.style.position = "fixed";
            mobilemenucont.style.zIndex = "5";
            mobilemenucont.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
            mobilemenucont.style.backdropFilter = "blur(10px)";
            mobilemenucont.style.webkitBackdropFilter = "blur(20px)";
            mobilemenucont.style.borderTop = "1px solid rgba(255, 255, 255, 0.1)";

            // Menu box
            mobilemenu.style.backgroundColor = "white";
            mobilemenu.style.borderRadius = "15px";
            mobilemenu.style.position = "fixed";
            mobilemenu.style.zIndex = "6";
            mobilemenu.style.border = "2px solid transparent";
            mobilemenu.style.background = "linear-gradient(white, white) padding-box, linear-gradient(135deg, #ffffff, #7f5af0) border-box";
                const style = document.createElement("style");
                    style.innerHTML = `
                        @keyframes whiteGlow {
                        0% { box-shadow: 0 0 12px rgba(255, 255, 255, 0.4); }
                        50% { box-shadow: 0 0 24px rgba(255, 255, 255, 0.8); }
                        100% { box-shadow: 0 0 12px rgba(255, 255, 255, 0.4); }
                         }
                        `;
                            document.head.appendChild(style);

            mobilemenu.style.animation = "whiteGlow 2s ease-in-out infinite";
            
                

            // Menu logo
            mobilemenulogo.style.position = "fixed";
            mobilemenulogo.style.zIndex = "6";
            mobilemenulogo.style.height = "25px";
            mobilemenulogo.style.width = "45px";
            mobilemenulogo.style.backgroundSize = "contain";
            mobilemenulogo.style.right = "1px";

            const shrttm = document.createElement("div")
            shrttm.innerHTML = "Sh-rt Link"
            shrttm.style.position = "absolute"
            shrttm.style.top = "10px"
            shrttm.style.left ="20px"
            shrttm.style.fontSize = "25px"
            shrttm.style.color = "#ab63f2"
            shrttm.style.fontFamily = "'ArialRounded', sans-serif"
            mobilemenu.appendChild(shrttm)

            // Helper function to create menu items
            function createMenuItem(top, text, svgPaths, clickTargetSelector) {
                const item = document.createElement("div");
                item.style.position = "absolute";
                item.style.top = top + "px";
                item.style.left = "35px";
                item.style.fontSize = "20px";
                item.style.fontFamily = "'Poppins', sans-serif";
                item.style.display = "flex";
                item.style.width = "75%";
                item.style.alignItems = "center";
                item.style.gap = "15px";
                item.style.borderBottom = "1px solid #ccc";

                const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
                icon.setAttribute("width", "24");
                icon.setAttribute("height", "24");
                icon.setAttribute("viewBox", "0 0 24 24");
                icon.setAttribute("fill", "none");
                icon.setAttribute("stroke", "currentColor");
                icon.setAttribute("stroke-width", "2");
                icon.setAttribute("stroke-linecap", "round");
                icon.setAttribute("stroke-linejoin", "round");

                svgPaths.forEach(d => {
                    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
                    path.setAttribute("d", d);
                    icon.appendChild(path);
                });

                item.appendChild(icon);
                item.appendChild(document.createTextNode(text));

                item.addEventListener("click", () => {
                    mobilemenucont.removeAttribute("style");
                    mobilemenu.removeAttribute("style");
                    mobilemenulogo.removeAttribute("style");
                    document.querySelector(clickTargetSelector).scrollIntoView({ behavior: "smooth" });
                });

                return item;
            }

            // Add items
            const home = createMenuItem(65, "Home", [
                "M3 9L12 2L21 9V20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z"
            ], ".section1");

            const shorten = createMenuItem(115, "Shorten", [
                "M10 13a5 5 0 0 1 7.07 0l1.41 1.41a5 5 0 0 1-7.07 7.07l-1.41-1.41",
                "M14 11a5 5 0 0 0-7.07 0l-1.41 1.41a5 5 0 0 0 7.07 7.07l1.41-1.41"
            ], ".section1");

            const blogs = createMenuItem(170, "Blogs", [
                "M4 4h16v16H4z"
            ], "#section2");

            const contact = createMenuItem(225, "Contact", [
            "M22 16.92V21a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.12 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 1 4.18 2 2 0 0 1 3 2h4.09a2 2 0 0 1 2 1.72c.12.81.3 1.6.54 2.36a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.72-1.72a2 2 0 0 1 2.11-.45c.76.24 1.55.42 2.36.54a2 2 0 0 1 1.72 2z"
            ], "#footer");

            // Add blog lines
            const line1 = document.createElementNS("http://www.w3.org/2000/svg", "line");
            line1.setAttribute("x1", "8");
            line1.setAttribute("y1", "8");
            line1.setAttribute("x2", "16");
            line1.setAttribute("y2", "8");
            blogs.querySelector("svg").appendChild(line1);

            const line2 = document.createElementNS("http://www.w3.org/2000/svg", "line");
            line2.setAttribute("x1", "8");
            line2.setAttribute("y1", "12");
            line2.setAttribute("x2", "16");
            line2.setAttribute("y2", "12");
            blogs.querySelector("svg").appendChild(line2);

            

            // Append all to menu
            [home, shorten, blogs, contact].forEach(el => mobilemenu.appendChild(el));

           // Login btn
            const logm = document.createElement("div");
            logm.innerHTML = "Login";
            logm.style.position = "absolute";
            logm.style.fontSize = "20px";
            logm.style.fontFamily = "'Poppins', sans-serif";
            logm.style.color = "blue";
            logm.style.bottom = "55px";
            logm.style.left = "20%";
            mobilemenu.appendChild(logm);

            // Separator
            const sep = document.createElement("div");
            sep.innerHTML = "|";
            sep.style.position = "absolute";
            sep.style.bottom = "55px";
            sep.style.left = "46%";
            sep.style.transform = "translateX(-50%)";
            sep.style.fontSize = "20px";
            sep.style.color = "#888";
            sep.style.fontFamily = "'Poppins', sans-serif";
            mobilemenu.appendChild(sep);
            
            // Sign Up btn
            const signm = document.createElement("div");
            signm.innerHTML = "Sign Up";
            signm.style.position = "absolute";
            signm.style.fontSize = "20px";
            signm.style.fontFamily = "'Poppins', sans-serif";
            signm.style.color = "blue";
            signm.style.bottom = "55px";
            signm.style.right = "20%";
            mobilemenu.appendChild(signm);


            logm.addEventListener('click', function () {
            logm.style.color = "#0d47a1";

            // Fade out all existing children
            [...mobilemenu.children].forEach(child => {
            child.style.transition = "opacity 0.5s ease";
            child.style.opacity = "0";
            });

            // After fade-out, clear and show login form
            setTimeout(function () {
            mobilemenu.innerHTML = ""; // clear previous items

            // Create login container
            const loginBox = document.createElement("div");
            loginBox.style.opacity = "0";
            loginBox.style.transition = "opacity 0.5s ease";
            loginBox.style.display = "flex";
            loginBox.style.flexDirection = "column";
            loginBox.style.alignItems = "center";
            loginBox.style.justifyContent = "center";
            loginBox.style.height = "300px";
            loginBox.style.padding = "20px";
            loginBox.style.fontFamily = "'Poppins', sans-serif";

            // Create heading
            const heading = document.createElement("h2");
            heading.textContent = "Login";
            heading.style.marginBottom = "20px";

            // Username input
            const username = document.createElement("input");
            username.type = "text";
            username.placeholder = "Username";
            username.style.marginBottom = "15px";
            username.style.padding = "10px";
            username.style.width = "80%";
            username.style.border = "1px solid #ccc";
            username.style.borderRadius = "5px";

            // Password input
            const password = document.createElement("input");
            password.type = "password";
            password.placeholder = "Password";
            password.style.marginBottom = "15px";
            password.style.padding = "10px";
            password.style.width = "80%";
            password.style.border = "1px solid #ccc";
            password.style.borderRadius = "5px";

            // Login button
            const submit = document.createElement("button");
            submit.textContent = "Login";
            submit.style.padding = "10px 20px";
            submit.style.backgroundColor = "#0d47a1";
            submit.style.color = "white";
            submit.style.border = "none";
            submit.style.borderRadius = "5px";
            submit.style.cursor = "pointer";

            // Append all
            loginBox.appendChild(heading);
            loginBox.appendChild(username);
            loginBox.appendChild(password);
            loginBox.appendChild(submit);
            mobilemenu.appendChild(loginBox);

            // Fade in login form
            requestAnimationFrame(() => {
                loginBox.style.opacity = "1";
            });
            
            //OR Divider
            const orDivider = document.createElement("div");
            orDivider.textContent = "or";
            orDivider.style.textAlign = "center";
            orDivider.style.color = "#888";
            orDivider.style.fontSize = "17px";
            
            loginBox.appendChild(orDivider)

            //Google
            const googleBtn = document.createElement("button");
            googleBtn.textContent = "Continue with Google";
            googleBtn.style.padding = "10px";
            googleBtn.style.border = "1px solid #ccc";
            googleBtn.style.backgroundColor = "#fff";
            googleBtn.style.display = "flex";
            googleBtn.style.alignItems = "center";
            googleBtn.style.justifyContent = "center";
            googleBtn.style.gap = "10px";
            googleBtn.style.borderRadius = "6px";
            googleBtn.style.cursor = "pointer";
            googleBtn.style.fontWeight = "500";

            // Google icon (emoji fallback)
            const googleIcon = document.createElement("img");
            googleIcon.src = "https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"; // Official Google logo
            googleIcon.style.width = "18px";
            googleIcon.style.height = "18px";
            googleIcon.style.objectFit = "contain";
            googleIcon.alt = "Google logo";

            googleBtn.prepend(googleIcon);
            loginBox.appendChild(googleBtn)
            
            const signupPrompt = document.createElement("p");
            signupPrompt.style.marginTop = "15px";
            signupPrompt.style.fontSize = "14px";
            signupPrompt.style.color = "#333";
            signupPrompt.style.fontFamily = "'Poppins', sans-serif";

            const spanText = document.createTextNode("Don't have an account? ");
            const signupLink = document.createElement("span");
            signupLink.textContent = "Sign Up";
            signupLink.style.color = "#0d47a1";
            signupLink.style.cursor = "pointer";
            signupLink.style.fontWeight = "500";

            signupLink.addEventListener("click", function () {
                     signm.click()

            });

signupPrompt.appendChild(spanText);
signupPrompt.appendChild(signupLink);
loginBox.appendChild(signupPrompt);

            



    }, 500); // Matches fade-out time
});

            signm.addEventListener('click', function () {
    signm.style.color = "#0d47a1";

    [...mobilemenu.children].forEach(child => {
        child.style.transition = "opacity 0.5s ease";
        child.style.opacity = "0";
    });

    setTimeout(function () {
        mobilemenu.innerHTML = "";

        const signupBox = document.createElement("div");
        signupBox.style.opacity = "0";
        signupBox.style.transition = "opacity 0.5s ease";
        signupBox.style.display = "flex";
        signupBox.style.flexDirection = "column";
        signupBox.style.alignItems = "center";
        signupBox.style.justifyContent = "center";
        signupBox.style.height = "350px";
        signupBox.style.padding = "20px";
        signupBox.style.fontFamily = "'Poppins', sans-serif";

        const heading = document.createElement("h2");
        heading.textContent = "Sign Up";
        heading.style.marginBottom = "20px";

        const username = document.createElement("input");
        username.type = "text";
        username.placeholder = "Username";
        username.style.marginBottom = "15px";
        username.style.padding = "10px";
        username.style.width = "80%";
        username.style.border = "1px solid #ccc";
        username.style.borderRadius = "5px";

        const email = document.createElement("input");
        email.type = "email";
        email.placeholder = "Email";
        email.style.marginBottom = "15px";
        email.style.padding = "10px";
        email.style.width = "80%";
        email.style.border = "1px solid #ccc";
        email.style.borderRadius = "5px";

        const password = document.createElement("input");
        password.type = "password";
        password.placeholder = "Password";
        password.style.marginBottom = "15px";
        password.style.padding = "10px";
        password.style.width = "80%";
        password.style.border = "1px solid #ccc";
        password.style.borderRadius = "5px";

        const submit = document.createElement("button");
        submit.textContent = "Create Account";
        submit.style.padding = "10px 20px";
        submit.style.backgroundColor = "#0d47a1";
        submit.style.color = "white";
        submit.style.border = "none";
        submit.style.borderRadius = "5px";
        submit.style.cursor = "pointer";

        signupBox.appendChild(heading);
        signupBox.appendChild(username);
        signupBox.appendChild(email);
        signupBox.appendChild(password);
        signupBox.appendChild(submit);
        mobilemenu.appendChild(signupBox);

        requestAnimationFrame(() => {
            signupBox.style.opacity = "1";
        });

        const orDivider = document.createElement("div");
        orDivider.textContent = "or";
        orDivider.style.textAlign = "center";
        orDivider.style.color = "#888";
        orDivider.style.fontSize = "17px";
        signupBox.appendChild(orDivider);

        const googleBtn = document.createElement("button");
        googleBtn.textContent = "Sign Up with Google";
        googleBtn.style.padding = "10px";
        googleBtn.style.border = "1px solid #ccc";
        googleBtn.style.backgroundColor = "#fff";
        googleBtn.style.display = "flex";
        googleBtn.style.alignItems = "center";
        googleBtn.style.justifyContent = "center";
        googleBtn.style.gap = "10px";
        googleBtn.style.borderRadius = "6px";
        googleBtn.style.cursor = "pointer";
        googleBtn.style.fontWeight = "500";

        const googleIcon = document.createElement("img");
        googleIcon.src = "https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg";
        googleIcon.style.width = "18px";
        googleIcon.style.height = "18px";
        googleIcon.style.objectFit = "contain";
        googleIcon.alt = "Google logo";

        googleBtn.prepend(googleIcon);
        signupBox.appendChild(googleBtn);

        const loginPrompt = document.createElement("p");
        loginPrompt.style.marginTop = "15px";
        loginPrompt.style.fontSize = "14px";
        loginPrompt.style.color = "#333";
        loginPrompt.style.fontFamily = "'Poppins', sans-serif";

        const spanText = document.createTextNode("Already have an account? ");
        const loginLink = document.createElement("span");
        loginLink.textContent = "Login";
        loginLink.style.color = "#0d47a1";
        loginLink.style.cursor = "pointer";
        loginLink.style.fontWeight = "500";

        loginLink.addEventListener("click", function () {
            logm.click(); // Trigger login card
        });

        loginPrompt.appendChild(spanText);
        loginPrompt.appendChild(loginLink);
        signupBox.appendChild(loginPrompt);
    }, 500);
});

        const privacyLink = document.createElement("a");
        privacyLink.href = "/privacy-policy.html";
        privacyLink.textContent = "Privacy Policy";
        privacyLink.className = "privacy-link";


        // privacyLink.style.marginTop = "auto";
        privacyLink.style.alignSelf = "center";
        privacyLink.style.fontSize = "14px";
        privacyLink.style.color = "#666";
        privacyLink.style.textDecoration = "none";
        privacyLink.style.padding = "16px 0";
        privacyLink.style.position = "absolute"
        privacyLink.style.bottom = "1px"
        privacyLink.style.left = "35%"

        privacyLink.addEventListener("mouseover", () => {
         privacyLink.style.textDecoration = "underline";
        });
        privacyLink.addEventListener("mouseout", () => {
        privacyLink.style.textDecoration = "none";
        });


            mobilemenu.appendChild(privacyLink);


            mobilemenuvalue = 1;
        } else {
    // Completely reset styles and content
    mobilemenucont.removeAttribute("style");
    mobilemenu.removeAttribute("style");
    mobilemenulogo.removeAttribute("style");
    mobilemenu.innerHTML = ""; // Remove all children

    mobilemenuvalue = 0;
}
    });
}




const copybtn = document.createElement("button");
copybtn.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="white" viewBox="0 0 24 24">
    <path d="M16 1H8a2 2 0 0 0-2 2v2H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2h2a2 2 0 0 0 2-2V7l-5-6zM8 3h8v2H8V3zm7 17H5V7h10v13zm4-4h-2V8.5L17.5 6H19v10z"/>
  </svg>
` + "Copy Link";

copybtn.title = "Copy";
copybtn.style.marginLeft = "10px";
copybtn.style.display = "none"; 


copybtn.style.padding = "10px";
// copybtn.style.paddingBottom = "8px"
copybtn.style.borderRadius = "6px";
copybtn.style.border = "none";
copybtn.style.backgroundColor = "#0058DD";
copybtn.style.cursor = "pointer";
copybtn.style.fontFamily = "Poppins"
copybtn.style.color = 'white'
copybtn.style.border = "1px solid #4381ddff"
// copybtn.style.width = "100px"
// copybtn.style.height = "38px"
// copybtn.style.lineHeight = "50%"
// Add the copy button after the input
// inputdiv.appendChild(copybtn);

// ✅ Message element for "Copied!" feedback
// const copymsg = document.createElement("p");
// copymsg.style.color = "green";
// copymsg.style.fontSize = "13px";
// copymsg.style.marginTop = "8px";
// inputbox.parentNode.insertBefore(copymsg, copybtn.nextSibling);


function showError(message) {
  const fterror = document.createElement("div");
  fterror.innerHTML = message;
  fterror.style.color = "red";
  fterror.style.position = "absolute";
  fterror.style.bottom = "80px";
  fterror.style.left = "40px";
  inputbox.style.border = "1px solid red";

  if (window.innerWidth < 500) {
    fterror.style.fontSize = "9px";
    fterror.style.left = "20px";
    fterror.style.bottom = "41px";
  }

  featcard.appendChild(fterror);

  setTimeout(() => {
    fterror.remove();
    inputbox.style.border = "";
  }, 5000);
}


function isValidUrl(string) {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
}


async function shortenUrl(longUrl) {
  try {
    const response = await fetch("https://d.sh-rt.link/api/shorten", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ url: longUrl }),
    });

    const data = await response.json();
    return data.short_url || data.shortenedUrl || JSON.stringify(data);
  } catch (error) {
    console.error("Error:", error);
    return null;
  }
}

let shrtin;


cardbtn.addEventListener("click", async function () {
    

  const url = inputbox.value;

  if (url === "") {
    showError(`We'll need a valid URL, like "super-long-link.com/shorten-it"`);
    return;
  }

  if (!isValidUrl(url)) {
    showError("Please enter a valid URL.");
    return;
  }

  const shortUrl = await shortenUrl(url);

  if (shortUrl) {

    const shrtdiv = document.createElement('div')
    shrtdiv.style.display = "flex"
    shrtdiv.style.justifyContents = "center"
    shrtdiv.style.alignItems = "center"
    shrtdiv.style.position = "absolute"
    shrtdiv.style.height = "60px"
    shrtdiv.style.width = "450px"
    shrtdiv.style.top = "91%"
    shrtdiv.style.right = "35%"


    shrtin = document.createElement("input")
    shrtin.style.height = "45px"
    shrtin.style.width = "250px"
    shrtin.style.marginLeft = "20px"
    shrtin.style.border = "none"
    shrtin.style.borderRadius = "10px"
    shrtin.style.paddingLeft = "10px"
    shrtin.style.fontFamily = "Poppins"
    shrtin.style.fontSize = "15px"
    shrtin.style.type = "text"

    shrtin.addEventListener("focus", () => {
    shrtin.style.outline = "none";
    shrtin.style.boxShadow = "none";
    });
    if(window.innerWidth < 500){
        shrtdiv.style.height ="30px"
        shrtdiv.style.width = "225px"
        shrtdiv.style.right = "20%"
        shrtdiv.style.top = "85%"
        

        shrtin.style.height = "27.5px"
        shrtin.style.width = "125px"
        shrtin.style.fontSize= "10px"
        shrtin.style.borderRadius = "5px"

        // copybtn.style.height = "27px"
        copybtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="white" viewBox="0 0 24 24">
    <path d="M16 1H8a2 2 0 0 0-2 2v2H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2h2a2 2 0 0 0 2-2V7l-5-6zM8 3h8v2H8V3zm7 17H5V7h10v13zm4-4h-2V8.5L17.5 6H19v10z"/>
  </svg>`
        copybtn.style.fontSize = "8px"
        copybtn.style.padding = "5px"
        // copybtn.style.width = "150px"
      }

    section1.append(shrtdiv)
    shrtdiv.append(shrtin)
    shrtdiv.append(copybtn)
    copybtn.style.display = "flex";
    shrtin.value = shortUrl;

} else {

  inputbox.value = "";
  copybtn.style.display = "none";
}

});


copybtn.addEventListener("click", function () {
  const copyText = shrtin;

  if (!copyText.value.trim()) {
    copybtn.innerHTML = "Nothing to copy!";

    return;
  }

  navigator.clipboard.writeText(copyText.value).then(() => {
    copybtn.innerHTML = "Copied! ";
    copybtn.style.padding = "10px"
    if(window.innerWidth<500){
      copybtn.style.padding = "5px"
    }
    // copymsg.innerHTML = "Copied!";
    // setTimeout(() => {
    //   copybtn.style.display="none "
    // }, 2000);
  }).catch(err => {
    console.error("Copy failed:", err);
    copymsg.innerText = "Failed to copy.";
  });
});
