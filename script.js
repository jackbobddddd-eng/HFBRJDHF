// ⚡ Replace this with your actual Netlify token
const NETLIFY_TOKEN = "nfp_nDWjsrNGfNiKbgV9hP5drxSDCdHQNh9k78c6";

// Run live preview
document.getElementById("runBtn").onclick = () => {
  const html = document.getElementById("htmlCode").value;
  const css = `<style>${document.getElementById("cssCode").value}</style>`;
  const js = `<script>${document.getElementById("jsCode").value}<\/script>`;

  const previewFrame = document.getElementById("preview").contentWindow.document;
  previewFrame.open();
  previewFrame.write(html + css + js);
  previewFrame.close();
};

// Deploy to Netlify directly from CodePen
document.getElementById("deployBtn").onclick = async () => {
  const htmlFile = new File([document.getElementById("htmlCode").value], "index.html");
  const cssFile = new File([document.getElementById("cssCode").value], "style.css");
  const jsFile = new File([document.getElementById("jsCode").value], "app.js");

  const formData = new FormData();
  formData.append("file", htmlFile);
  formData.append("file", cssFile);
  formData.append("file", jsFile);

  try {
    const response = await fetch("https://api.netlify.com/api/v1/sites", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${NETLIFY_TOKEN}`
      },
      body: formData
    });

    const data = await response.json();
    if (data.url) {
      alert("Deployed! Live site: " + data.url);
    } else {
      alert("Deployment failed");
      console.log(data);
    }
  } catch (err) {
    alert("Error deploying: " + err.message);
    console.error(err);
  }
};
