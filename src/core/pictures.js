/* ---------- pictures & files ---------- */
async function readPicture(file, max = 640) {
  const url = URL.createObjectURL(file);
  try {
    const im = new Image(); im.src = url; await im.decode();
    const w0 = im.naturalWidth || 500, h0 = im.naturalHeight || 500, k = Math.min(1, max / Math.max(w0, h0));
    const c = el("canvas", { width: Math.max(1, Math.round(w0 * k)), height: Math.max(1, Math.round(h0 * k)) }), x = c.getContext("2d");
    x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", .88);
  } finally { URL.revokeObjectURL(url); }
}
const toBlob = url => { const [h, b] = url.split(","), t = h.slice(5).split(";")[0]; return new Blob([h.endsWith("base64") ? Uint8Array.from(atob(b), c => c.charCodeAt(0)) : decodeURIComponent(b)], { type: t }); };
async function setPicData(pair, url) {
  let asset = "";
  if (online) { if (!assets) throw new Error("uploads unavailable"); asset = (await assets.upload(toBlob(url))).id; }
  Object.assign(pair, { img: asset ? "" : url, asset, art: "", emoji: "" });
}
function pickFiles(accept, multiple, cb) {
  const f = $("#file"); f.value = ""; f.accept = accept; f.multiple = multiple;
  f.onchange = () => f.files.length && cb([...f.files]); f.click();
}
