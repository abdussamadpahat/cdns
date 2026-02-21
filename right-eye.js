(function(){

if (window.self !== window.top) return;

/* ---------- CSS INJECTION ---------- */

const style = document.createElement("style");
style.innerHTML = `
.right-eye-btn{
  position: fixed;
  width: 80px;
  height: 56px;
  bottom: 30px;
  right: 36px;
  background: blueviolet;
  border-radius: 20px;
  cursor: pointer;
  display: flex;
  z-index: 999999;
  color: white;
  font-weight: bold;
}

.right-eye-panel{
  position: fixed;
  bottom: 100px;
  right: 36px;
  width: 320px;
  height: 520px;
  border-radius: 16px;
  border: 4px solid #555;
  overflow: hidden;
  background: white;
  display: none;
  z-index: 999999;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
}

.right-eye-panel iframe{
  width: 100%;
  height: 100%;
  border: none;
}
`;
document.head.appendChild(style);

/* ---------- UI CREATE ---------- */

const button = document.createElement("div");
button.className = "right-eye-btn";
button.innerHTML = "<span style='margin:auto'>View</span>";

const panel = document.createElement("div");
panel.className = "right-eye-panel";

const iframe = document.createElement("iframe");
iframe.src = window.location.href;

panel.appendChild(iframe);
document.body.appendChild(button);
document.body.appendChild(panel);

/* ---------- TOGGLE ---------- */

button.onclick = () => {
  panel.style.display =
    panel.style.display === "block" ? "none" : "block";
};

})();