const filtersContainer = document.querySelector(".filters");
const imgInput = document.getElementById("img-input")
const imgCanvas = document.getElementById("img-canvas")
const canvasCtx = imgCanvas.getContext("2d");

const resetBtn = document.getElementById("reset-btn");
const downloadBtn = document.getElementById("download-btn");

const presetsContainer = document.querySelector(".presets-container")
let file = null;
let image = null;

let filters = {
    brightnes: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    contrast: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    saturation: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    hueRotation: {
        value: 0,
        min: 0,
        max: 360,
        unit: "deg"
    },
    blur: {
        value: 0,
        min: 0,
        max: 20,
        unit: "px"
    },
    greyScale: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    sepia: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    opacity: {
        value: 100,
        min: 0,
        max: 100,
        unit: "%"
    },
    invert: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },


}

function creatFilterElement(name,value,min,max,unit = "%"){
    const div = document.createElement("div");
    div.classList.add("filter");

    const input = document.createElement("input");
    input.type = "range";
    input.value = value;
    input.min = min;
    input.max = max;
    input.id = name;

    const p = document.createElement("p");
    p.innerText = name;

    div.appendChild(p)
    div.appendChild(input)

    input.addEventListener("input",(event)=>{
        filters[name].value = input.value
        applyFilters()
    })

    return div
}

function creatFilters(){
Object.keys(filters).forEach(keys => {
    const creatElement = creatFilterElement(keys,filters[keys].value,filters[keys].min,filters[keys].max,filters[keys].unit);
    filtersContainer.appendChild(creatElement);
})
}
creatFilters()

imgInput.addEventListener("change",(event)=>{
    file = event.target.files[0];
    imgCanvas.style.display = "block"
    const placeholderImg = document.querySelector(".placeholder-img")
    placeholderImg.style.display = "none";

    const img = new Image();
    img.src = URL.createObjectURL(file)

    img.onload = () => {
        image = img
        imgCanvas.width = img.width;
        imgCanvas.height = img.height;
        canvasCtx.drawImage(img, 0, 0)
    }
})

function applyFilters() {
    canvasCtx.clearRect(0, 0, imgCanvas.width, imgCanvas.height);

    canvasCtx.filter = `
    brightness(${filters.brightnes.value}${filters.brightnes.unit})
    contrast(${filters.contrast.value}${filters.contrast.unit})
    saturate(${filters.saturation.value}${filters.saturation.unit})
    hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
    blur(${filters.blur.value}${filters.blur.unit})
    grayscale(${filters.greyScale.value}${filters.greyScale.unit})
    sepia(${filters.sepia.value}${filters.sepia.unit})
    opacity(${filters.opacity.value}${filters.opacity.unit})
    invert(${filters.invert.value}${filters.invert.unit})
    `;

    canvasCtx.drawImage(image, 0, 0);
}

resetBtn.addEventListener("click",()=>{
    filters = {
    brightnes: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    contrast: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    saturation: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    hueRotation: {
        value: 0,
        min: 0,
        max: 360,
        unit: "deg"
    },
    blur: {
        value: 0,
        min: 0,
        max: 20,
        unit: "px"
    },
    greyScale: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    sepia: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    opacity: {
        value: 100,
        min: 0,
        max: 100,
        unit: "%"
    },
    invert: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },


    }
    applyFilters()
    filtersContainer.innerHTML = "";
    creatFilters()
})

downloadBtn.addEventListener("click",()=>{
    const link = document.createElement("a")
    link.download = "edited-image.png"
    link.href = imgCanvas.toDataURL();
    link.click()
})

let  presets = {
    vivid: {
        brightnes: 110,
        contrast: 130,
        saturation: 150,
        hueRotation: 0,
        blur: 0,
        greyScale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    faded: {
        brightnes: 120,
        contrast: 80,
        saturation: 70,
        hueRotation: 0,
        blur: 1,
        greyScale: 20,
        sepia: 10,
        opacity: 100,
        invert: 0
    },

    dramatic: {
        brightnes: 90,
        contrast: 160,
        saturation: 120,
        hueRotation: 0,
        blur: 0,
        greyScale: 10,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    vintage: {
        brightnes: 110,
        contrast: 120,
        saturation: 80,
        hueRotation: 0,
        blur: 0,
        greyScale: 20,
        sepia: 40,
        opacity: 100,
        invert: 0
    },

    blackWhite: {
        brightnes: 100,
        contrast: 120,
        saturation: 0,
        hueRotation: 0,
        blur: 0,
        greyScale: 100,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    cool: {
        brightnes: 100,
        contrast: 110,
        saturation: 120,
        hueRotation: 180,
        blur: 0,
        greyScale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    warm: {
        brightnes: 105,
        contrast: 105,
        saturation: 110,
        hueRotation: 20,
        blur: 0,
        greyScale: 0,
        sepia: 20,
        opacity: 100,
        invert: 0
    }
};


Object.keys(presets).forEach(keys => {
    const presetBtn = document.createElement("button")
    presetBtn.classList.add("btn")
    presetBtn.innerText = keys
    presetsContainer.appendChild(presetBtn)

    presetBtn.addEventListener("click",()=>{
        const preset = presets[keys]
        Object.keys(preset).forEach(filterName => {
            filters[filterName].value = preset[filterName]
        })
        applyFilters()
        filtersContainer.innerHTML = ""
        creatFilters()
    })

})
