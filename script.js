 let filters = {
  brightness: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  contrast: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  exposure: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  saturation: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  hueRotation: {
    value: 0,
    min: 0,
    max: 360,
    unit: "deg",
  },
  blur: {
    value: 0,
    min: 0,
    max: 20,
    unit: "px",
  },
  grayscale: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  sepia: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  opacity: {
    value: 100,
    min: 0,
    max: 100,
    unit: "%",
  },
  invert: {
    value: 0,
    min: 0,
    max: 200,
    unit: "%",
  },
};


const filtersContainer=document.querySelector(".filters")
function createFilterElement(name, unit = "%", value, min, max) {

    const div=document.createElement("div")
    div.classList.add("filter")

    const input=document.createElement("input")
    input.type="range"
    input.min=min
    input.max=max
    input.value=value
    input.id=name


    const p=document.createElement("p")
    p.innerText=name
    div.appendChild(p)
    div.appendChild(input)

   input.addEventListener("input", (event) => {
  filters[name].value = Number(event.target.value); // ✅ number
  applyFilters();
});






    return div
}

function createFilters(){
     Object.keys(filters).forEach(key=>{
    const filterElement=createFilterElement(key,filters[key].unit, filters[key].value, filters[key].min, filters[key].max)
      filtersContainer.appendChild(filterElement)
})
}
createFilters()

const imageCanvas=document.querySelector("#image-canvas")
const imgInput=document.querySelector("#image-input")
const canvasCtx=imageCanvas.getContext("2d")

const resetButton=document.querySelector("#reset-btn")

let  file=null
let image=null

imgInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const imagePlaceholder = document.querySelector(".placeholder");
  imageCanvas.style.display="block"
  imagePlaceholder.style.display = "none";

  const img = new Image();
  img.src = URL.createObjectURL(file);

  img.onload = () => {
     image=img

    imageCanvas.width = img.width;
    imageCanvas.height = img.height;
    
    canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
    canvasCtx.drawImage(img, 0, 0);
  };
});

function applyFilters() {
  if (!image) return;

  canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);

  const exposureFactor = filters.exposure.value / 100;

  canvasCtx.filter = [
    `brightness(${filters.brightness.value * exposureFactor}${filters.brightness.unit})`,
    `contrast(${filters.contrast.value}${filters.contrast.unit})`,
    `saturate(${filters.saturation.value}${filters.saturation.unit})`,
    `hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})`,
    `blur(${filters.blur.value}${filters.blur.unit})`,
    `grayscale(${filters.grayscale.value}${filters.grayscale.unit})`,
    `sepia(${filters.sepia.value}${filters.sepia.unit})`,
    `opacity(${filters.opacity.value}${filters.opacity.unit})`,
    `invert(${filters.invert.value}${filters.invert.unit})`,
  ].join(" ");

  canvasCtx.drawImage(image, 0, 0);

  canvasCtx.filter = "none";
}


resetButton.addEventListener("click",()=>{
        filters = {
  brightness: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  contrast: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  exposure: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  saturation: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  hueRotation: {
    value: 0,
    min: 0,
    max: 360,
    unit: "deg",
  },
  blur: {
    value: 0,
    min: 0,
    max: 20,
    unit: "px",
  },
  grayscale: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  sepia: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  opacity: {
    value: 100,
    min: 0,
    max: 100,
    unit: "%",
  },
  invert: {
    value: 0,
    min: 0,
    max: 200,
    unit: "%",
  },
};
       applyFilters()
       filtersContainer.innerHTML=''
       createFilters()
})

const downloadBtn=document.querySelector("#download-btn")
downloadBtn.addEventListener("click",()=>{
  const link=document.createElement("a")
  link.download="edited-image.png"
  link.href=imageCanvas.toDataURL()
  link.click()
})




// Presets for your image editor filters
const presets = {
  normal: {
    brightness: 100,
    contrast: 100,
    exposure: 100,
    saturation: 100,
    hueRotation: 0,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  drama: {
    brightness: 105,
    contrast: 140,
    exposure: 110,
    saturation: 120,
    hueRotation: 0,
    blur: 0,
    grayscale: 5,
    sepia: 5,
    opacity: 100,
    invert: 0,
  },

  vintage: {
    brightness: 110,
    contrast: 110,
    exposure: 105,
    saturation: 85,
    hueRotation: 10,
    blur: 0,
    grayscale: 10,
    sepia: 35,
    opacity: 100,
    invert: 0,
  },

  oldSchool: {
    brightness: 108,
    contrast: 120,
    exposure: 102,
    saturation: 70,
    hueRotation: 20,
    blur: 1,
    grayscale: 20,
    sepia: 55,
    opacity: 100,
    invert: 0,
  },

  cinematic: {
    brightness: 98,
    contrast: 135,
    exposure: 105,
    saturation: 110,
    hueRotation: 350, // slight teal-ish shift
    blur: 0,
    grayscale: 0,
    sepia: 8,
    opacity: 100,
    invert: 0,
  },

  blackAndWhite: {
    brightness: 105,
    contrast: 130,
    exposure: 100,
    saturation: 0,
    hueRotation: 0,
    blur: 0,
    grayscale: 100,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  warm: {
    brightness: 108,
    contrast: 105,
    exposure: 105,
    saturation: 120,
    hueRotation: 15,
    blur: 0,
    grayscale: 0,
    sepia: 15,
    opacity: 100,
    invert: 0,
  },

  cool: {
    brightness: 102,
    contrast: 110,
    exposure: 103,
    saturation: 105,
    hueRotation: 200,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  faded: {
    brightness: 112,
    contrast: 80,
    exposure: 108,
    saturation: 85,
    hueRotation: 0,
    blur: 0,
    grayscale: 5,
    sepia: 10,
    opacity: 100,
    invert: 0,
  },

  moody: {
    brightness: 90,
    contrast: 130,
    exposure: 95,
    saturation: 85,
    hueRotation: 0,
    blur: 0,
    grayscale: 15,
    sepia: 10,
    opacity: 100,
    invert: 0,
  },

  dreamy: {
    brightness: 110,
    contrast: 90,
    exposure: 115,
    saturation: 110,
    hueRotation: 5,
    blur: 2,
    grayscale: 0,
    sepia: 8,
    opacity: 95,
    invert: 0,
  },

  neonPop: {
    brightness: 110,
    contrast: 150,
    exposure: 120,
    saturation: 160,
    hueRotation: 30,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  horror: {
    brightness: 85,
    contrast: 155,
    exposure: 90,
    saturation: 60,
    hueRotation: 120,
    blur: 0,
    grayscale: 25,
    sepia: 0,
    opacity: 100,
    invert: 10,
  },
};

const presetsContainer=document.querySelector(".presets")

Object.keys(presets).forEach(presetName =>{
  const presetButton=document.createElement('button')
  presetButton.classList.add("btn")
  presetButton.innerText=presetName
  presetsContainer.appendChild(presetButton)


  presetButton.addEventListener('click',()=>{
    const preset=presets[presetName]
    Object.keys(preset).forEach(filterName=>{
      filters[filterName].value=preset[filterName]
    })
    applyFilters()
    filtersContainer.innerHTML=''
    createFilters()
  })
}) 