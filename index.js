document.body.innerHTML = '<style>div{color: grey;text-align:center;position:absolute;margin:auto;top:0;right:0;bottom:0;left:0;width:500px;height:100px;}</style><body><div id="loading"><p>This could take a while, please give it at least 5 minutes to render.</p><br><h1 class="spin">⏳</h1><br><h3>Press <strong>?</strong> for shortcut keys</h3><br><p><small>Output contains an embedded blueprint for creating an IRL wall sculpture</small></p></div></body>';
paper.install(window);
window.onload = function() {

document.body.innerHTML = '<style>body {margin: 0px;text-align: center;}</style><canvas resize="true" style="display:block;width:100%;" id="myCanvas"></canvas>';

setquery("fxhash",$fx.hash);
var initialTime = new Date().getTime();

//file name 
var fileName = $fx.hash;

var canvas = document.getElementById("myCanvas");

paper.setup('myCanvas');
paper.activate();

//console.log(tokenData.hash)
console.log('#'+$fx.iteration)

canvas.style.background = "white";

//Set a seed value for Perlin
var seed = Math.floor($fx.rand()*10000000000000000);

//initialize perlin noise 
var noise = new perlinNoise3d();
noise.noiseSeed(seed);

//read in query strings
var qcolor1 = "AllColors";
if(new URLSearchParams(window.location.search).get('c1')){qcolor1 = new URLSearchParams(window.location.search).get('c1')}; //colors1
var qcolor2 = "None";
if(new URLSearchParams(window.location.search).get('c2')){qcolor2 = new URLSearchParams(window.location.search).get('c2')}; //colors2
var qcolor3 = "None";
if(new URLSearchParams(window.location.search).get('c3')){qcolor3 = new URLSearchParams(window.location.search).get('c3')}; //colors3
var qcolors = R.random_int(1,6);
if(new URLSearchParams(window.location.search).get('c')){qcolors = new URLSearchParams(window.location.search).get('c')}; //number of colors
var qsize = "2";
if(new URLSearchParams(window.location.search).get('s')){qsize = new URLSearchParams(window.location.search).get('s')}; //size
var qcomplexity = R.random_int(1,10);
if(new URLSearchParams(window.location.search).get('d')){qcomplexity = new URLSearchParams(window.location.search).get('d')}; //size
qcomplexity=qcomplexity*25

var qaspect = "4:5";
if(new URLSearchParams(window.location.search).get('aspect')){qaspect = new URLSearchParams(window.location.search).get('aspect')}; //aspect ratio

var qorientation =R.random_int(0,2) < 1 ? "portrait" : "landscape";
var qframecolor = R.random_int(0,3) < 1 ? "White" : R.random_int(1,3) < 2 ? "Mocha" : "Random";
var qpetals = R.random_int(6,12);
var qpetalshape = R.random_choice(["round","pointed","onion","mixed"]);
var qcentersize = R.random_int(14,24);
var qlinethickness = R.random_int(9,12);
var qreveal = R.random_int(0,9) < 1 ? "half" : "full";
var qmatwidth = R.random_int(50,100);
var qlayers = 12;
if(new URLSearchParams(window.location.search).get('l')){qlayers = parseInt(new URLSearchParams(window.location.search).get('l'))};
if(new URLSearchParams(window.location.search).get('pt')){qpetals = parseInt(new URLSearchParams(window.location.search).get('pt'))};
if(new URLSearchParams(window.location.search).get('ps')){qpetalshape = new URLSearchParams(window.location.search).get('ps')};
if(new URLSearchParams(window.location.search).get('rv')){qreveal = new URLSearchParams(window.location.search).get('rv')};
var qbloom = R.random_choice(["contain","fill","fill","crop"]);
var qcorners = R.random_int(0,3) > 0 ? "yes" : "no";
if(new URLSearchParams(window.location.search).get('bl')){qbloom = new URLSearchParams(window.location.search).get('bl')};
if(new URLSearchParams(window.location.search).get('cn')){qcorners = new URLSearchParams(window.location.search).get('cn')};
var qtwist = R.random_int(0,1) ? R.random_int(3,12) : 0;
var qplacement = R.random_choice(["center","center","center","center","center","center","center","center","low","side"]);
var qaccent = R.random_int(0,2) < 1 ? "ring" : "none";
if(new URLSearchParams(window.location.search).get('tw')){qtwist = parseInt(new URLSearchParams(window.location.search).get('tw'))};
if(new URLSearchParams(window.location.search).get('pc')){qplacement = new URLSearchParams(window.location.search).get('pc')};
if(new URLSearchParams(window.location.search).get('ac')){qaccent = new URLSearchParams(window.location.search).get('ac')};
if(new URLSearchParams(window.location.search).get('cs')){qcentersize = parseInt(new URLSearchParams(window.location.search).get('cs'))};
if(new URLSearchParams(window.location.search).get('lt')){qlinethickness = parseInt(new URLSearchParams(window.location.search).get('lt'))};



definitions = [
    {
        id: "layers",
        name: "Layers",
        type: "number",
        default: qlayers,
        options: {
            min: 6,
            max: 24,
            step: 1,
        },  
    },
    {
        id: "aspectratio",
        name: "Aspect ratio",
        type: "select",
        default: qaspect,
        options: {options: ["1:1","circle","4:5"]},
        //options: {options: ["circle","1:1", "2:5","3:5","4:5","54:86","296:420"]},
    },
    {
        id: "orientation",
        name: "Orientation",
        type: "select",
        default: qorientation,
        options: {options: ["portrait","landscape"]},
    },
    {
        id: "size",
        name: "Size",
        type: "select",
        default: qsize,
        options: {options: ["1", "2", "3"]},
    },
    {
        id: "colors",
        name: "Max # of colors",
        type: "number",
        default: qcolors,
        options: {
            min: 1,
            max: 6,
            step: 1,
        },  
    },
    {
        id: "colors1",
        name: "Pallete 1",
        type: "select",
        default: qcolor1,
        options: {options: palleteNames},
    },
    {
        id: "colors2",
        name: "Pallete 2",
        type: "select",
        default: qcolor2,
        options: {options: palleteNames},
    },
    {
        id: "colors3",
        name: "Pallete 3",
        type: "select",
        default: qcolor3,
        options: {options: palleteNames},
    },
    {
        id: "framecolor",
        name: "Frame color",
        type: "select",
        default: qframecolor,
        options: {options: ["Random","White","Mocha"]},
    },
    {
        id: "petals",
        name: "Petals in the first ring",
        type: "number",
        default: qpetals,
        options: {
            min: 5,
            max: 16,
            step: 1,
        },  
    },
    {
        id: "petalshape",
        name: "Petal shape",
        type: "select",
        default: qpetalshape,
        options: {options: ["round","pointed","onion","mixed"]},
    },
    {
        id: "centersize",
        name: "Center size",
        type: "number",
        default: qcentersize,
        options: {
            min: 12,
            max: 30,
            step: 1,
        },  
    },
    {
        id: "linethickness",
        name: "Line thickness",
        type: "number",
        default: qlinethickness,
        options: {
            min: 8,
            max: 16,
            step: 1,
        },  
    },
    {
        id: "reveal",
        name: "Ornament",
        type: "select",
        default: qreveal,
        options: {options: ["full","half"]},
    },
    {
        id: "bloom",
        name: "Flower size",
        type: "select",
        default: qbloom,
        options: {options: ["contain","fill","crop"]},
    },
    {
        id: "corners",
        name: "Corner flowers",
        type: "select",
        default: qcorners,
        options: {options: ["yes","no"]},
    },
    {
        id: "twist",
        name: "Twist",
        type: "number",
        default: qtwist,
        options: {
            min: 0,
            max: 15,
            step: 1,
        },
    },
    {
        id: "placement",
        name: "Placement",
        type: "select",
        default: qplacement,
        options: {options: ["center","low","side"]},
    },
    {
        id: "accent",
        name: "Accent ring",
        type: "select",
        default: qaccent,
        options: {options: ["none","ring"]},
    },
    {
        id: "matwidth",
        name: "Mat size",
        type: "number",
        default: qmatwidth,
        options: {
            min: 50,
            max: 200,
            step: 10,
        },  
    },

    ]



$fx.params(definitions)
var scale = $fx.getParam('size');
var stacks = $fx.getParam('layers');
var numofcolors = $fx.getParam('colors');




   

//Set the properties for the artwork where 100 = 1 inch
var wide = 800; 
var high = 1000; 

if ($fx.getParam('aspectratio')== "circle"){wide = 800; high = 800};
if ($fx.getParam('aspectratio')== "1:1"){wide = 800; high = 800};
if ($fx.getParam('aspectratio')== "2:5"){wide = 400; high = 1000};
if ($fx.getParam('aspectratio')== "3:5"){wide = 600; high = 1000};
if ($fx.getParam('aspectratio')== "4:5"){wide = 800; high = 1000};
if ($fx.getParam('aspectratio')== "54:86"){wide = 540; high = 860};
if ($fx.getParam('aspectratio')== "296:420"){wide =705; high = 1000};



var ratio = 1/scale;//use 1/4 for 32x40 - 1/3 for 24x30 - 1/2 for 16x20 - 1/1 for 8x10
var minOffset = ~~(6*ratio); //this is aproximatly .125"
var minOffset = ~~($fx.getParam('linethickness')*ratio);

var framewidth = ~~($fx.getParam('matwidth')*ratio*scale); 
var framradius = 0;


// Set a canvas size for when layers are exploded where 100=1in
var panelWide = 1600; 
var panelHigh = 2000; 
 
paper.view.viewSize.width = 2400;
paper.view.viewSize.height = 2400;


var colors = []; var palette = []; 

// set a pallete based on color schemes
var newPalette = [];
newPalette = this[$fx.getParam('colors1')].concat(this[$fx.getParam('colors2')],this[$fx.getParam('colors3')]);
// pal: the exact paper colors to draw from, as "Name:HEX" pairs separated by commas
// (the studio sends the colors in stock for the chosen tones). It replaces the named
// palettes above; without it the generator works as before.
var qpal = parseColorList(new URLSearchParams(window.location.search).get('pal'));
if (qpal.length) newPalette = qpal;
function parseColorList(s){
    if (!s) return [];
    return s.split(',').map(function(entry){
        var i = entry.lastIndexOf(':');
        var name = (i >= 0 ? entry.slice(0, i) : '').trim();
        var hex = (i >= 0 ? entry.slice(i+1) : entry).trim().replace(/^#/, '').toUpperCase();
        if (!/^[0-9A-F]{6}$/.test(hex)) return null;
        return {"Hex": "#"+hex, "Name": name || "#"+hex};
    }).filter(function(c){ return c; });
}
for (c=0; c<numofcolors; c=c+1){palette[c] = newPalette[R.random_int(0, newPalette.length-1)]}  
console.log(newPalette);

//randomly assign colors to layers
for (c=0; c<stacks; c=c+1){colors[c] = palette[R.random_int(0, palette.length-1)];};

//or alternate colors
p=0;for (var c=0; c<stacks; c=c+1){colors[c] = palette[p];p=p+1;if(p==palette.length){p=0};}

console.log(colors);
//p=0;for (var c=0; c<stacks; c=c+1){colors[c] = palette[p];p=p+1;if(p==palette.length){p=0};}

if ($fx.getParam('framecolor')=="White"){colors[stacks-1]={"Hex":"#FFFFFF", "Name":"Smooth White"}};
if ($fx.getParam('framecolor')=="Mocha"){colors[stacks-1]={"Hex":"#4C4638", "Name":"Mocha"}};
// fc: the color of the top (frame) layer, as "Name:HEX". Overrides the frame color above.
var qfc = parseColorList(new URLSearchParams(window.location.search).get('fc'));
if (qfc.length) colors[stacks-1] = qfc[0];


var woodframe = new Path();var framegap = new Path();
var fColor = frameColors[0];
fColor = {"Hex":"#60513D","Name":"Walnut"};
var frameColor = fColor.Hex;

//adjust the canvas dimensions
w=wide;h=high;
var orientation="Portrait";
 
if ($fx.getParam('orientation')=="landscape"){wide = h;high = w;orientation="Landscape";};
if ($fx.getParam('orientation')=="circular"){var circular=2};
if ($fx.getParam('orientation')=="portrait"){wide = w;high = h;orientation="Portrait";};



console.log(orientation+': '+~~(wide/100/ratio)+' x '+~~(high/100/ratio))  
console.log(stacks+" layers");
console.log(numofcolors+" colors");




    
//Set the line color
linecolor={"Hex":"#4C4638", "Name":"Mocha"};
//var frameColor = {"Hex":"#60513D","Name":"Walnut"},

sheet = []; //This will hold each layer
//************* Petal rings *************
// Each ring of petals sits one layer deeper than the ring outside it. A layer's opening
// is the flower's silhouette up to the ring inside it, so the inner rings hide the base of
// the outer ones, the way the petals overlap in a drawn mandala. Ornament cut into a petal
// opens onto the layers below it.
var center = new Point(wide/2, high/2);
var unitsPerMM = 100/25.4*ratio;
var line = minOffset; // paper left between cuts
var bloom = $fx.getParam('bloom');
var twist = $fx.getParam('twist');
var placement = $fx.getParam('placement');
var offCenter = placement != "center";
var innerHalfW = wide/2 - framewidth, innerHalfH = high/2 - framewidth;
// Off-center: the flower sits low or to one side and the frame crops the rest, like a
// close-up of a bloom.
if (placement=="low") center = new Point(wide/2, high/2 + innerHalfH*0.42);
if (placement=="side") center = new Point(wide/2 + (R.random_int(0,1) ? 1 : -1)*innerHalfW*0.42, high/2);
// contain: the whole flower inside the frame. fill: out to the frame, tips trimmed on the
// short sides. crop: big enough that the frame cuts it off and the corners fill in.
var halo = R.random_int(0,2) > 0 && bloom != "crop" && !offCenter; // a ring of dots around the flower on the top layer
var haloWidth = halo ? line*1.5 + 4*unitsPerMM : 0;
var Rmax = Math.min(innerHalfW, innerHalfH) - line*2 - haloWidth;
if (bloom=="fill") Rmax = Math.min(innerHalfW, innerHalfH)*1.12;
if (bloom=="crop") Rmax = Math.hypot(innerHalfW, innerHalfH)*0.95;
if (offCenter){
    Rmax = 0;
    var fc = [[framewidth, framewidth], [wide-framewidth, framewidth], [framewidth, high-framewidth], [wide-framewidth, high-framewidth]];
    for (var q=0; q<4; q++) Rmax = Math.max(Rmax, center.getDistance(new Point(fc[q][0], fc[q][1]))*1.1);
}
var r0 = Rmax*$fx.getParam('centersize')/100;
var numRings = Math.max(3, Math.min(8, stacks-4));
var base = stacks-2-numRings; // layer that holds the center; ring k sits on base+k
// With many layers the center well would run out of room to step down, and its deepest
// layers would come out blank. Add rings while they stay wide enough to carve, then widen
// the center until it can hold the rest of the layers as steps.
var stepW = line*1.6; // the narrowest step of paper in the center well
function centerRoom(r){ return Math.floor(r*0.85/stepW); }
while (base > centerRoom(r0) && numRings < 12 && (Rmax-r0)/(numRings+1) >= line*4.5){ numRings++; base--; }
if (base > centerRoom(r0)) r0 = Math.min(Rmax*0.55, base*stepW/0.85);
var band = (Rmax-r0)/numRings;
// The center steps down geometrically, like the petals, unless its last step would be too
// narrow to cut; then it steps evenly.
var geometricCenter = r0*Math.pow(0.62, base-1)*0.38 >= stepW;
var shapeNames = ["round","pointed","onion"];
var ornaments = ["arch","fan","dots","vein","archfan","nest","lattice","drops","scallop"];

// A flower: rings of petals around c, from radius r in to radius rOut, starting with n petals.
// Each ring is staggered half a petal from the one inside it, and doubles its petal count
// when the petals would get too wide.
function makeFlower(c, r, rOut, count, n, rot){
    var F = {center:c, r0:r, numRings:count, band:(rOut-r)/count, rings:[], silhouette:[], offset:0, main:false};
    for (var k=1; k<=count; k++){
        var tip = r + k*F.band;
        if (k>1){
            if (2*Math.PI*tip/n > F.band*2.3) n = n*2;
            rot = rot + 180/n + twist; // staggered half a petal, plus the twist
        }
        var shp = $fx.getParam('petalshape');
        if (shp=="mixed") shp = R.random_choice(shapeNames);
        F.rings[k] = {n:n, rot:rot, tip:tip, inner:(k==1 ? r*0.7 : r+(k-1)*F.band - F.band*0.5),
                      shape:shp, orn:R.random_choice(ornaments), shoulder:0.35+R.random_dec()*0.25};
    }
    F.rings[1].orn = R.random_choice(["arch","dots","vein"]);
    var forced = new URLSearchParams(window.location.search).get('or'); // testing: one ornament everywhere
    if (forced) for (var k=1; k<=count; k++) F.rings[k].orn = forced;
    return F;
}
// Point the flower functions below at flower F
function use(F){ center = F.center; rings = F.rings; numRings = F.numRings; r0 = F.r0; band = F.band; silhouette = F.silhouette; }

var mainFlower = makeFlower(center, r0, Rmax, numRings, $fx.getParam('petals'), R.random_dec()*360);
mainFlower.main = true;
var flowers = [mainFlower];
var rings = mainFlower.rings;

// Accent: one ring of the main flower (and its layer) takes a color of its own
var accentRing = 0;
if ($fx.getParam('accent')=="ring" && numRings >= 3){
    var ak = R.random_int(2, numRings), az = base + ak;
    var usedHex = colors.map(function(c){ return c.Hex; });
    var pool = newPalette.filter(function(c){ return usedHex.indexOf(c.Hex) < 0; });
    if (pool.length == 0) pool = palette.filter(function(c){ return c.Hex != colors[az].Hex && c.Hex != colors[az-1].Hex && c.Hex != colors[az+1].Hex; });
    if (pool.length){ colors[az] = pool[R.random_int(0, pool.length-1)]; accentRing = ak; }
}

// Corner flowers: a quarter flower in each corner of the frame, centered on the corner,
// wherever the main flower leaves room. Their outer ring shares the main flower's outer
// layer, so they sit as high in the stack and step down fewer layers.
var cornerRings = 0;
if ($fx.getParam('corners')=="yes" && bloom != "crop" && !offCenter){
    var reach = Rmax + haloWidth + line*3;
    var Rc = Math.hypot(innerHalfW, innerHalfH) - reach;
    var bandc = band*0.85;
    var m = Math.min(numRings-1, Math.floor(Rc*0.75/bandc));
    if (Rc > 30*unitsPerMM && m >= 2){
        var rc0 = Rc - m*bandc;
        var nc = Math.max(4, 2*Math.ceil(Math.PI*(rc0+bandc)/(bandc*1.8)));
        var spin = R.random_int(0,1)*180/nc; // a petal or a gap on the diagonal
        var corners = [[framewidth, framewidth], [wide-framewidth, framewidth], [framewidth, high-framewidth], [wide-framewidth, high-framewidth]];
        var proto = makeFlower(center, rc0, Rc, m, nc, 0);
        for (var q=0; q<4; q++){
            var cp = new Point(corners[q][0], corners[q][1]);
            var diag = Math.atan2(center.y-cp.y, center.x-cp.x)*180/Math.PI + spin;
            var F = {center:cp, r0:rc0, numRings:m, band:proto.band, rings:[], silhouette:[], offset:numRings-m, main:false};
            for (var k=1; k<=m; k++){ F.rings[k] = Object.assign({}, proto.rings[k]); F.rings[k].rot += diag; }
            flowers.push(F);
        }
        cornerRings = m;
    }
}

// silhouette[k]: the flower out to ring k, as Clipper paths
var silhouette = mainFlower.silhouette;


//---- Draw the Layers

//var lineswidth= 5+R.random_dec()*10
var features = {};
paper.view.autoUpdate = false;

(async () => {

// Clipper cold-start warm-up: the very first Clipper boolean op silently returns
// empty if it runs before paper.js has yielded/rendered once. Force one render +
// macrotask yield here so the first real op below (drawFrame's frame) isn't the cold one.
paper.view.update();
await new Promise(resolve => setTimeout(resolve, 0));

for (z = 0; z < stacks; z++) {
    drawFrame(z); // Draw the initial frame
        
   
        petalLayer(z);

    if ($fx.getParam('aspectratio')=="circle"){frameIt(z,1);} else {frameIt(z,0);}// finish the layer with a final frame cleanup 

    cutMarks(z);
    hanger(z);// add cut marks and hanger holes
    if (z == stacks-1) {signature(z);}// sign the top layer
    sheet[z].scale(2.3);
    sheet[z].position = new Point(paper.view.viewSize.width/2, paper.view.viewSize.height/2);
   
    var group = new Group(sheet[z]);
    
    console.log(z)//Show layer completed in console

    paper.view.update();
    await new Promise(resolve => setTimeout(resolve, 0));

}//end z loop

//--------- Finish up the preview ----------------------- 

    // Build the features and trigger an fxhash preview
    features = {};
    features.Size =  ~~(wide/100/ratio)+" x "+~~(high/100/ratio)+" inches";
    features.Width = ~~(wide/100/ratio);
    features.Height = ~~(high/100/ratio);
    features.Depth = stacks*0.0625;
    features.Layers = stacks;
features.Rings = mainFlower.numRings;
features.Petals = mainFlower.rings[1].n;
features["Petal shape"] = $fx.getParam('petalshape');
features.Ornament = $fx.getParam('reveal');
features["Flower size"] = bloom;
features.Twist = twist ? twist+"° a ring" : "none";
features.Placement = placement;
features["Accent ring"] = accentRing ? "ring "+accentRing : "none";
features["Corner flowers"] = cornerRings > 0 ? cornerRings+" rings" : "none";
    for (l=stacks;l>0;l--){
    var key = "layer: "+(stacks-l+1)
    features[key] = colors[l-1].Name
    }
    console.log(features);
    $fx.features(features);
    //$fx.preview();

        //add a white background layer
        outsideframe = new Path.Rectangle(new Point(0,0),new Size(wide, high), framradius)
        sheet[stacks+1] = outsideframe;
        sheet[stacks+1].style = {fillColor: "#ffffff", strokeColor: linecolor.Hex, strokeWidth: 1*ratio,shadowColor: new Color(0,0,0,[0.3]),shadowBlur: 20,shadowOffset: new Point((stacks-z)*2.3, (stacks-z)*2.3)};
        sheet[stacks+1].scale(2.2);
        sheet[stacks+1].position = new Point(paper.view.viewSize.width/2, paper.view.viewSize.height/2);
        sheet[stacks+1].sendToBack();

//Begin send to studio.shawnkemp.art **************************************************************
     studioAPI.setApiBase('https://studio-shawnkemp-art.vercel.app');
     if(new URLSearchParams(window.location.search).get('skart')){sendAllExports()}; 
//End send to studio.shawnkemp.art **************************************************************

    var finalTime = new Date().getTime();
    var renderTime = (finalTime - initialTime)/1000
    console.log ('Render took : ' +  renderTime.toFixed(2) + ' seconds' );

    paper.view.autoUpdate = true;
    paper.view.update();

})();

// sendAllExports is declared outside the async IIFE so the keyboard listener can also call it
async function sendAllExports() {
        
        paper.view.update();
        // Send canvas as PNG
        await studioAPI.sendCanvas(myCanvas, $fx.hash, $fx.hash+".png");

        // Send SVG
        await studioAPI.sendSVG(project.exportSVG({asString: true}), $fx.hash, $fx.hash+".svg");

        // send colors
        var content = JSON.stringify(features,null,2);

        // Send text/JSON
        await studioAPI.sendText(JSON.stringify(colors), $fx.hash, "Colors-"+$fx.hash+".json");

        // 2. Add frame
        floatingframe();
        paper.view.update();
        // 3. Framed PNGs (Black, White, Walnut, Maple)
        var frameOptions = [
            { name: "Black", hex: "#1f1f1f" },
            { name: "White", hex: "#f9f9f9" },
            { name: "Walnut", hex: "#60513D" },
            { name: "Maple", hex: "#ebd9c0" }
        ];
        for (var i = 0; i < frameOptions.length; i++) {
            woodframe.style = { fillColor: frameOptions[i].hex };
            var fileName = "Framed" + frameOptions[i].name + "-" + $fx.hash;
            paper.view.update();
            
            await studioAPI.sendCanvas(myCanvas,  $fx.hash, fileName+".png");
        }
        // 4. Remove frame
        floatingframe();
        // 5. Blueprint SVG
        for (var z = 0; z < stacks; z++) {
            sheet[z].style = {
                fillColor: null,
                strokeWidth: 0.1,
                strokeColor: lightburn[stacks - z - 1].Hex,
                shadowColor: null,
                shadowBlur: null,
                shadowOffset: null
            };
            sheet[z].selected = true;
        }
        paper.view.update();
        
        // Send SVG
        await studioAPI.sendSVG(project.exportSVG({asString: true}), $fx.hash, "Blueprint-" + $fx.hash+".svg");
        // 6. Plotting SVG
        for (var z = 0; z < stacks; z++) {
            sheet[z].style = {
                fillColor: null,
                strokeWidth: 0.1,
                strokeColor: plottingColors[stacks - z - 1].Hex,
                shadowColor: null,
                shadowBlur: null,
                shadowOffset: null
            };
            sheet[z].selected = true;
        }
        for (var z = 0; z < stacks; z++) {
            if (z < stacks - 1) {
                for (var zs = z + 1; zs < stacks; zs++) {
                    var _old = sheet[z];
                    sheet[z] = clipSubtract(sheet[z], sheet[zs]);
                    _old.remove();
                }
            }
        }
        paper.view.update();
        // Send SVG
        await studioAPI.sendSVG(project.exportSVG({asString: true}), $fx.hash, "Plotting-" + $fx.hash+".svg");
        
        // Send features
        await studioAPI.sendFeatures($fx.hash, features);

        console.log("All exports sent!");
        studioAPI.signalComplete();
    }





//vvvvvvvvvvvvvvv CLIPPER BOOLEAN ENGINE vvvvvvvvvvvvvvv
var CLIP_SCALE = 100;   // Integer precision for Clipper (100 = 0.01 unit resolution)
var CLIP_FLATTEN = 0.1; // Bezier-to-polygon tolerance (lower = smoother, more points)

function _toClipperPaths(paperItem) {
    var clone = paperItem.clone({ insert: false });
    clone.flatten(CLIP_FLATTEN);
    var children = (clone.className === 'CompoundPath') ? clone.children : [clone];
    var result = [];
    for (var i = 0; i < children.length; i++) {
        var segs = children[i].segments;
        if (segs.length < 3) continue;
        var pts = new Array(segs.length);
        for (var j = 0; j < segs.length; j++) {
            pts[j] = { X: Math.round(segs[j].point.x * CLIP_SCALE),
                       Y: Math.round(segs[j].point.y * CLIP_SCALE) };
        }
        result.push(pts);
    }
    clone.remove();
    return result;
}

function _fromClipperPaths(clipperPaths) {
    if (!clipperPaths || clipperPaths.length === 0) return new Path();
    var compound = new CompoundPath({});
    for (var i = 0; i < clipperPaths.length; i++) {
        var pts = clipperPaths[i];
        if (pts.length < 3) continue;
        var paperPts = new Array(pts.length);
        for (var j = 0; j < pts.length; j++) {
            paperPts[j] = new Point(pts[j].X / CLIP_SCALE, pts[j].Y / CLIP_SCALE);
        }
        compound.addChild(new Path({ segments: paperPts, closed: true, insert: false }));
    }
    // Use non-zero winding — matches Paper.js canvas default and Clipper's output orientation.
    // CleanPolygons removes near-degenerate edges that can cause winding flips at fine tolerances.
    ClipperLib.Clipper.CleanPolygons(clipperPaths, 0.5);
    compound.reorient(true, true);
    return compound;
}

function _clipBool(a, b, clipType) {
    var savedStyle = a.style;
    var clipper = new ClipperLib.Clipper();
    clipper.AddPaths(_toClipperPaths(a), ClipperLib.PolyType.ptSubject, true);
    clipper.AddPaths(_toClipperPaths(b), ClipperLib.PolyType.ptClip, true);
    var solution = new ClipperLib.Paths();
    clipper.Execute(clipType, solution,
        ClipperLib.PolyFillType.pftNonZero,
        ClipperLib.PolyFillType.pftNonZero);
    var result = _fromClipperPaths(solution);
    result.style = savedStyle;
    return result;
}

function clipUnite(a, b)     { return _clipBool(a, b, ClipperLib.ClipType.ctUnion); }
function clipSubtract(a, b)  { return _clipBool(a, b, ClipperLib.ClipType.ctDifference); }
function clipIntersect(a, b) { return _clipBool(a, b, ClipperLib.ClipType.ctIntersection); }
//^^^^^^^^^^^^^ END CLIPPER BOOLEAN ENGINE ^^^^^^^^^^^^^

//vvvvvvvvvvvvvvv PROJECT FUNCTIONS vvvvvvvvvvvvvvv 
 
 function pizza(z,offset,startX,endX,rotationPoint,segments,del,rot,skewx,skewy){
    sx=(stacks-z-2)*skewx;sy=(stacks-z-2)*skewy;
    var seg = 360/segments;
    var rad = (seg/2 * Math.PI) / 180;
   
    var h1=~~(Math.tan(rad)*startX);
    var h2=~~(Math.tan(rad)*(startX+endX/2));
    var h3=~~(Math.tan(rad)*(startX+endX));

    var a=new Point(rotationPoint.x+startX+sx,rotationPoint.y+sy)
    var a1=new Point(rotationPoint.x+startX+sx,rotationPoint.y-h1+sy)
    var a2=new Point(rotationPoint.x+startX+sx,rotationPoint.y+h1+sy)
    var b=new Point(rotationPoint.x+startX+~~(endX/2)+sx,rotationPoint.y+sy)
    var b1=new Point(rotationPoint.x+startX+~~(endX/2)+sx,rotationPoint.y-h2+sy)
    var b2=new Point(rotationPoint.x+startX+~~(endX/2)+sx,rotationPoint.y+h2+sy)
    var c=new Point(rotationPoint.x+startX+endX+sx,rotationPoint.y+sy)
    var c1=new Point(rotationPoint.x+startX+endX+sx,rotationPoint.y-h3+sy)
    var c2=new Point(rotationPoint.x+startX+endX+sx,rotationPoint.y+h3+sy)
    var e=new Point(rotationPoint.x+startX+endX+~~(endX/3)+sx,rotationPoint.y+sy)

    if (rot==0){var startR = 0;}else{var startR = seg/2;}
    px=0;py=0;
    
        for (d=del+1;d>0;d--){ //apply delete if del=1
            for (r=startR;r<360+startR;r=r+seg){
            
            lines = new Path();
            lines.add(a)
            lines.add(a1)
            lines.add(c1)
            lines.arcTo(e,c2)
            lines.add(a2)
            lines.add(a)
            
            lines.closed = true;
            //lines.smooth({ type: 'geometric' });
            lines.rotate(r,rotationPoint)
            if(d==2){
                var _old = sheet[z];
                sheet[z] = clipSubtract(sheet[z], lines);
                _old.remove(); lines.remove();
            }
            else{  
                mesh = PaperOffset.offsetStroke(lines, offset);
                var _old = sheet[z];
                sheet[z] = clipUnite(sheet[z], mesh);
                _old.remove(); mesh.remove(); lines.remove();
                }
            }
        }
    }


function diamond(z,offset,startX,endX,rotationPoint,segments,del,rot,skewx,skewy){
    sx=(stacks-z-2)*skewx;sy=(stacks-z-2)*skewy;
    var seg = 360/segments;
    var rad = (seg/2 * Math.PI) / 180;
   
    var h1=~~(Math.tan(rad)*startX);
    var h2=~~(Math.tan(rad)*(startX+endX/2));
    var h3=~~(Math.tan(rad)*(startX+endX));

    var a=new Point(rotationPoint.x+startX+sx,rotationPoint.y+sy)
    var a1=new Point(rotationPoint.x+startX+sx,rotationPoint.y-h1+sy)
    var a2=new Point(rotationPoint.x+startX+sx,rotationPoint.y+h1+sy)
    var b=new Point(rotationPoint.x+startX+~~(endX/2)+sx,rotationPoint.y+sy)
    var b1=new Point(rotationPoint.x+startX+~~(endX/2)+sx,rotationPoint.y-h2+sy)
    var b2=new Point(rotationPoint.x+startX+~~(endX/2)+sx,rotationPoint.y+h2+sy)
    var c=new Point(rotationPoint.x+startX+endX+sx,rotationPoint.y+sy)
    var c1=new Point(rotationPoint.x+startX+endX+sx,rotationPoint.y-h3+sy)
    var c2=new Point(rotationPoint.x+startX+endX+sx,rotationPoint.y+h3+sy)
    var e=new Point(rotationPoint.x+startX+endX+~~(endX/3)+sx,rotationPoint.y+sy)

    if (rot==0){var startR = 0;}else{var startR = seg/2;}
    px=0;py=0;
    
        for (d=del+1;d>0;d--){ //apply delete if del=1
            for (r=startR;r<360+startR;r=r+seg){
            
            lines = new Path();
            lines.add(a)
            lines.add(b1)
            lines.add(c)
            lines.add(b2)
            lines.add(a)
            
            lines.closed = true;
            //lines.smooth({ type: 'geometric' });
            lines.rotate(r,rotationPoint)
            if(d==2){
                var _old = sheet[z];
                sheet[z] = clipSubtract(sheet[z], lines);
                _old.remove(); lines.remove();
            }
            else{  
                mesh = PaperOffset.offsetStroke(lines, offset);
                var _old = sheet[z];
                sheet[z] = clipUnite(sheet[z], mesh);
                _old.remove(); mesh.remove(); lines.remove();
                }
            }
        }
    }

   
function pointyoval(z,offset,startX,endX,rotationPoint,segments,del,rot,skewx,skewy){
    sx=(stacks-z-2)*skewx;sy=(stacks-z-2)*skewy;
    var seg = 360/segments;
    var rad = (seg/2 * Math.PI) / 180;
   
    var h1=~~(Math.tan(rad)*startX);
    var h2=~~(Math.tan(rad)*(startX+endX/2));
    var h3=~~(Math.tan(rad)*(startX+endX));

    var a=new Point(rotationPoint.x+startX+sx,rotationPoint.y+sy)
    var a1=new Point(rotationPoint.x+startX+sx,rotationPoint.y-h1+sy)
    var a2=new Point(rotationPoint.x+startX+sx,rotationPoint.y+h1+sy)
    var b=new Point(rotationPoint.x+startX+~~(endX/2)+sx,rotationPoint.y+sy)
    var b1=new Point(rotationPoint.x+startX+~~(endX/2)+sx,rotationPoint.y-h2+sy)
    var b2=new Point(rotationPoint.x+startX+~~(endX/2)+sx,rotationPoint.y+h2+sy)
    var c=new Point(rotationPoint.x+startX+endX+sx,rotationPoint.y+sy)
    var c1=new Point(rotationPoint.x+startX+endX+sx,rotationPoint.y-h3+sy)
    var c2=new Point(rotationPoint.x+startX+endX+sx,rotationPoint.y+h3+sy)
    var e=new Point(rotationPoint.x+startX+endX+~~(endX/3)+sx,rotationPoint.y+sy)

    if (rot==0){var startR = 0;}else{var startR = seg/2;}
    px=0;py=0;
    
        for (d=del+1;d>0;d--){ //apply delete if del=1
            for (r=startR;r<360+startR;r=r+seg){
            
            lines = new Path();
            lines.add(a)
            lines.arcTo(b1,c)
            lines.arcTo(b2,a)

            
            lines.closed = true;
            //lines.smooth({ type: 'geometric' });
            lines.rotate(r,rotationPoint)
            if(d==2){
                var _old = sheet[z];
                sheet[z] = clipSubtract(sheet[z], lines);
                _old.remove(); lines.remove();
            }
            else{  
                mesh = PaperOffset.offsetStroke(lines, offset);
                var _old = sheet[z];
                sheet[z] = clipUnite(sheet[z], mesh);
                _old.remove(); mesh.remove(); lines.remove();
                }
            }
        }
    }




    function elipsoid(z,offset,startX,endX,rotationPoint,segments,del,rot,skewx,skewy){
    sx=(stacks-z-2)*skewx;sy=(stacks-z-2)*skewy;
    var seg = 360/segments;
    var rad = (seg/2 * Math.PI) / 180;
   
    var h1=~~(Math.tan(rad)*startX);
    var h2=~~(Math.tan(rad)*(startX+endX/2));
    var h3=~~(Math.tan(rad)*(startX+endX));

    var a=new Point(rotationPoint.x+startX+sx,rotationPoint.y+sy)
    var a1=new Point(rotationPoint.x+startX+sx,rotationPoint.y-h1+sy)
    var a2=new Point(rotationPoint.x+startX+sx,rotationPoint.y+h1+sy)
    var b=new Point(rotationPoint.x+startX+~~(endX/2)+sx,rotationPoint.y+sy)
    var b1=new Point(rotationPoint.x+startX+~~(endX/2)+sx,rotationPoint.y-h2+sy)
    var b2=new Point(rotationPoint.x+startX+~~(endX/2)+sx,rotationPoint.y+h2+sy)
    var c=new Point(rotationPoint.x+startX+endX+sx,rotationPoint.y+sy)
    var c1=new Point(rotationPoint.x+startX+endX+sx,rotationPoint.y-h3+sy)
    var c2=new Point(rotationPoint.x+startX+endX+sx,rotationPoint.y+h3+sy)
    var e=new Point(rotationPoint.x+startX+endX+~~(endX/3)+sx,rotationPoint.y+sy)

    if (rot==0){var startR = 0;}else{var startR = seg/2;}
    px=0;py=0;
    
        for (d=del+1;d>0;d--){ //apply delete if del=1
            for (r=startR;r<360+startR;r=r+seg){
            
            lines = new Path();
            lines.add(a)
            lines.arcTo(b1,c)
            lines.arcTo(b2,a)

            var lines = new Path.Ellipse({
            center: [b.x,b.y],
            radius: [~~((startX+endX)/2), h2]
            });

            
            lines.closed = true;
            //lines.smooth({ type: 'geometric' });
            lines.rotate(r,rotationPoint)
            if(d==2){
                var _old = sheet[z];
                sheet[z] = clipSubtract(sheet[z], lines);
                _old.remove(); lines.remove();
            }
            else{  
                mesh = PaperOffset.offsetStroke(lines, offset);
                var _old = sheet[z];
                sheet[z] = clipUnite(sheet[z], mesh);
                _old.remove(); mesh.remove(); lines.remove();
                }
            }
        }
    }




//vvvvvvvvvvvvvvv PETAL FUNCTIONS vvvvvvvvvvvvvvv
function polar(r, deg){
    var a = deg*Math.PI/180;
    return new Point(center.x + r*Math.cos(a), center.y + r*Math.sin(a));
}
function toCP(item){ var p = _toClipperPaths(item); item.remove(); return p; }
function fromCP(paths){ var c = _fromClipperPaths(paths); c.remove(); return c; }
function cpBool(subjectGroups, clipGroups, type){
    var c = new ClipperLib.Clipper();
    for (var i=0;i<subjectGroups.length;i++) c.AddPaths(subjectGroups[i], ClipperLib.PolyType.ptSubject, true);
    for (var i=0;i<clipGroups.length;i++) c.AddPaths(clipGroups[i], ClipperLib.PolyType.ptClip, true);
    var sol = new ClipperLib.Paths();
    c.Execute(type, sol, ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero);
    return sol;
}
function cpOffset(paths, d){
    var co = new ClipperLib.ClipperOffset(2, 0.1*CLIP_SCALE);
    co.AddPaths(paths, ClipperLib.JoinType.jtRound, ClipperLib.EndType.etClosedPolygon);
    var sol = new ClipperLib.Paths();
    co.Execute(sol, d*CLIP_SCALE);
    return sol;
}
function cpArea(paths){
    var a = 0;
    for (var i=0;i<paths.length;i++) a += ClipperLib.Clipper.Area(paths[i]);
    return Math.abs(a)/(CLIP_SCALE*CLIP_SCALE);
}
// Remove every shape in the list of Clipper path groups from sheet z, in one pass.
// The cuts are merged first and only their outer edges are kept, so any paper they would
// enclose is cut away with them: no layer can end up with a loose island. Cuts too small
// or too thin to make cleanly are dropped.
function outersOnly(paths){
    return paths.filter(function(p){ return ClipperLib.Clipper.Orientation(p); });
}
function cutAll(z, groups){
    if (groups.length == 0) return;
    var minArea = 2*unitsPerMM*unitsPerMM, thin = 0.25*unitsPerMM;
    var merged = outersOnly(cpBool(groups, [], ClipperLib.ClipType.ctUnion));
    // shrink and grow back by a quarter millimeter: drops any part of a cut, or pinch
    // between two cuts, narrower than the laser can make cleanly
    var cuts = outersOnly(cpOffset(cpOffset(merged, -thin), thin)).filter(function(p){
        return cpArea([p]) >= minArea;
    });
    var _old = sheet[z];
    var sol = cpBool([_toClipperPaths(sheet[z])], [cuts], ClipperLib.ClipType.ctDifference);
    sheet[z] = _fromClipperPaths(sol);
    _old.remove();
}

// Fill any opening left in sheet z that is too small or too thin to cut cleanly
function cleanOpenings(z){
    var minArea = 2*unitsPerMM*unitsPerMM, thin = 0.25*unitsPerMM;
    var sol = cpBool([_toClipperPaths(sheet[z])], [], ClipperLib.ClipType.ctUnion).filter(function(p){
        if (ClipperLib.Clipper.Orientation(p)) return true;
        var q = p.slice().reverse();
        return cpArea([q]) >= minArea && cpOffset([q], -thin).length > 0;
    });
    var _old = sheet[z];
    sheet[z] = _fromClipperPaths(sol);
    _old.remove();
}
// Petal i of ring k, pointing out from the center
function petal(k, i){
    var g = rings[k], step = 360/g.n, th = g.rot + i*step, half = step/2;
    var b = g.inner, t = g.tip, s = b + (t-b)*g.shoulder;
    var p = new Path();
    p.add(polar(b, th-half));
    p.add(polar(s, th-half));
    if (g.shape=="round"){
        p.arcTo(polar(t, th), polar(s, th+half));
    } else if (g.shape=="pointed"){
        p.cubicCurveTo(polar(s+(t-s)*0.6, th-half), polar(t-(t-s)*0.2, th-half*0.35), polar(t, th));
        p.cubicCurveTo(polar(t-(t-s)*0.2, th+half*0.35), polar(s+(t-s)*0.6, th+half), polar(s, th+half));
    } else { // onion: swells, then pinches to a point
        p.cubicCurveTo(polar(s+(t-s)*0.45, th-half*1.1), polar(t-(t-s)*0.3, th-half*0.05), polar(t, th));
        p.cubicCurveTo(polar(t-(t-s)*0.3, th+half*0.05), polar(s+(t-s)*0.45, th+half*1.1), polar(s, th+half));
    }
    p.add(polar(b, th+half));
    p.closed = true;
    return p;
}
function wedge(th, half, r){
    var w = new Path();
    w.add(center);
    for (var a=-1; a<=1; a+=0.25) w.add(polar(r, th + a*half));
    w.closed = true;
    return w;
}
// The part of petal i of ring k that shows: inside its own sector, outside the rings within
function visiblePetal(k, i){
    var g = rings[k], step = 360/g.n, th = g.rot + i*step;
    var inSector = cpBool([toCP(petal(k,i))], [toCP(wedge(th, step/2, g.tip*1.6))], ClipperLib.ClipType.ctIntersection);
    return cpBool([inSector], [silhouette[k-1]], ClipperLib.ClipType.ctDifference);
}
function keep(groups, paths){ if (paths.length && cpArea(paths) > Math.pow(2.5*unitsPerMM,2)) groups.push(paths); }
function halfHidden(k, i){
    if ($fx.getParam('reveal') != "half") return false;
    var th = rings[k].rot + i*360/rings[k].n;
    return Math.cos(th*Math.PI/180) < -0.01;
}
// A row of round holes following the inside edge of a shape
function dotRow(paths, inset, radius, spacing){
    spacing = spacing || 3.2;
    var out = [];
    var track = fromCP(cpOffset(paths, -inset));
    var ring = track.className=='CompoundPath' ? track.children : [track];
    for (var c=0; c<ring.length; c++){
        var len = ring[c].length, count = Math.floor(len/(radius*spacing));
        for (var d=0; d<count; d++) out.push(toCP(new Path.Circle(ring[c].getPointAt(d*len/count), radius)));
    }
    return out;
}
// A teardrop with its round end at c (radius r) and its point at t
function teardrop(c, r, t){
    var dv = t.subtract(c), al = Math.acos(Math.min(0.99, r/dv.length))*180/Math.PI;
    var u = dv.normalize(r);
    var tri = new Path([t, c.add(u.rotate(al)), c.add(u.rotate(-al))]); tri.closed = true;
    return cpBool([toCP(tri)], [toCP(new Path.Circle(c, r))], ClipperLib.ClipType.ctUnion);
}
// True when shape keeps at least a line of paper from every shape in placed
function clearOf(placed, shape){
    if (placed.length == 0) return true;
    return cpBool([cpOffset(shape, line*0.95)], placed, ClipperLib.ClipType.ctIntersection).length == 0;
}
// Ornament for one petal: cuts in the petal's own layer (top) and in the layer under it (under)
function ornament(k, i, top, under){
    var g = rings[k], th = g.rot + i*360/g.n;
    var vis = visiblePetal(k, i);
    var inner = cpOffset(vis, -line);
    if (cpArea(inner) < Math.pow(4*unitsPerMM,2)) return;
    var dot = Math.max(1.6*unitsPerMM, Math.min(band*0.09, 3*unitsPerMM));
    if (g.orn=="arch"){
        keep(top, inner);
        keep(under, cpOffset(inner, -line*1.4));
    } else if (g.orn=="vein"){
        var bar = new Path.Rectangle(new Point(0, -line/2), new Size(g.tip*2, line));
        bar.rotate(th, new Point(0,0)); bar.position = polar(g.tip*0.5, th);
        var halves = cpBool([inner], [toCP(bar)], ClipperLib.ClipType.ctDifference);
        keep(top, halves);
        keep(under, cpOffset(halves, -line*1.2));
    } else if (g.orn=="fan" || g.orn=="archfan"){
        var apex = polar(rings[k].inner + (g.tip-rings[k].inner)*0.15, th);
        var spokes = [];
        var count = Math.max(3, Math.min(9, Math.round(band/(line*1.8))));
        for (var s=0; s<count; s++){
            var a = th - 55 + 110*s/(count-1);
            var bar = new Path.Rectangle(new Point(0, -line*0.45), new Size(g.tip*2, line*0.9));
            bar.rotate(a, new Point(0,0)); bar.translate(apex);
            spokes.push(toCP(bar));
        }
        var fan = g.orn=="archfan" ? cpOffset(inner, -line*1.6) : inner;
        if (g.orn=="archfan") keep(top, cpBool([inner], [cpOffset(inner, -line*0.6)], ClipperLib.ClipType.ctDifference));
        var slits = cpBool([fan], spokes, ClipperLib.ClipType.ctDifference);
        keep(top, slits);
    } else if (g.orn=="nest"){
        // a smaller copy of the petal inside it, and a smaller one again a layer down
        var anchor = polar(g.tip - band*0.3, th);
        var copy1 = petal(k, i); copy1.scale(0.5, anchor);
        var top1 = cpBool([toCP(copy1)], [inner], ClipperLib.ClipType.ctIntersection);
        keep(top, top1);
        var copy2 = petal(k, i); copy2.scale(0.27, anchor);
        keep(under, cpBool([toCP(copy2)], [cpOffset(top1, -line)], ClipperLib.ClipType.ctIntersection));
    } else if (g.orn=="lattice"){
        // crosshatch: a grid of small diamonds, turned to the petal
        var sq = Math.max(3*unitsPerMM, band*0.15), pitch = sq + line;
        var c0 = polar(g.tip - band*0.5, th);
        var span = Math.ceil(band*0.9/pitch);
        for (var a=-span; a<=span; a++) for (var b2=-span; b2<=span; b2++){
            if (Math.hypot(a, b2)*pitch > band*0.95) continue;
            var cell = new Path.Rectangle(new Point(a*pitch - sq/2, b2*pitch - sq/2), new Size(sq, sq));
            cell.rotate(45 + th, new Point(0,0)); cell.translate(c0);
            keep(top, cpBool([toCP(cell)], [inner], ClipperLib.ClipType.ctIntersection));
        }
    } else if (g.orn=="drops"){
        // teardrops fanning out toward the tip: one, or three where the petal is wide enough
        var placed = [], placedR = 0;
        var len = band*0.42;
        var specs = [[0, 0.62], [-0.3, 0.68], [0.3, 0.68]];
        for (var d=0; d<specs.length; d++){
            var a = th + specs[d][0]*360/g.n, rad = g.tip - band*specs[d][1];
            // side drops are sized to fit beside the middle one with a line of paper between
            var rr = d==0 ? Math.max(1.8*unitsPerMM, band*0.13) : Math.min(band*0.11, 0.3*2*Math.PI*rad/g.n - line*1.2 - placedR);
            if (d==0) placedR = rr;
            if (rr < 1.6*unitsPerMM) continue;
            var drop = cpBool([teardrop(polar(rad, a), rr, polar(rad + len*(d==0 ? 1 : 0.8), a))], [inner], ClipperLib.ClipType.ctIntersection);
            if (!drop.length || cpArea(drop) < Math.pow(2.5*unitsPerMM,2) || !clearOf(placed, drop)) continue;
            placed.push(drop);
            keep(top, drop);
            keep(under, cpOffset(drop, -line*1.2));
        }
    } else if (g.orn=="scallop"){
        // the opening's edge bitten into a row of scallops
        var sr = Math.max(2*unitsPerMM, band*0.11);
        var bumps = dotRow(vis, line + sr*0.2, sr, 1.85);
        var scal = cpBool([inner], bumps, ClipperLib.ClipType.ctDifference);
        keep(top, scal);
        keep(under, cpOffset(scal, -line*1.2));
    } else if (g.orn=="dots"){
        var dots = dotRow(vis, line+dot, dot);
        for (var d=0; d<dots.length; d++) keep(top, cpBool([dots[d]], [cpOffset(inner, -dot*0.4)], ClipperLib.ClipType.ctDifference));
        var heart = cpOffset(inner, -dot*2-line);
        keep(top, heart);
        keep(under, cpOffset(heart, -line*1.2));
    }
}
// The center: concentric openings, rays and dots stepping down to the back layer
function centerCuts(z){
    var depth = base - z; // 0 for the first layer under the rings
    var outer, hole;
    if (geometricCenter){ outer = r0*Math.pow(0.62, depth); hole = outer*0.62; }
    else { outer = r0*(1 - 0.85*depth/base); hole = r0*(1 - 0.85*(depth+1)/base); }
    var cuts = [toCP(new Path.Circle(center, hole))];
    if (outer - hole < line*3.5){
        // too narrow to carve: a plain step
    } else if (depth % 2 == 0){
        var count = Math.max(8, Math.floor(2*Math.PI*(hole+outer)/2/(line*2.2)));
        for (var s=0; s<count; s++){
            var a = s*360/count;
            var w = new Path();
            w.add(polar(hole+line, a-0.32*360/count)); w.add(polar(outer-line, a-0.32*360/count*0.6));
            w.add(polar(outer-line, a+0.32*360/count*0.6)); w.add(polar(hole+line, a+0.32*360/count));
            w.closed = true;
            cuts.push(toCP(w));
        }
    } else {
        var dr = Math.min((outer-hole)/2 - line, 3*unitsPerMM);
        if (dr > 1.5*unitsPerMM){
            var rr = (outer+hole)/2, count = Math.floor(2*Math.PI*rr/(dr*3.2));
            for (var s=0; s<count; s++) cuts.push(toCP(new Path.Circle(polar(rr, s*360/count), dr)));
        }
    }
    return cuts;
}
function buildSilhouettes(){
silhouette[0] = toCP(new Path.Circle(center, r0));
for (var k=1; k<=numRings; k++){
    var parts = [silhouette[k-1]];
    for (var i=0; i<rings[k].n; i++) parts.push(toCP(petal(k,i)));
    silhouette[k] = outersOnly(cpBool(parts, [], ClipperLib.ClipType.ctUnion)); // fill the pockets between rings
}
}
function petalLayer(z){
    if (z==0) { solid(z); return; }          // back
    solid(z);
    var cuts = [];
    for (var f=0; f<flowers.length; f++){
        use(flowers[f]);
        if (silhouette.length == 0) buildSilhouettes();
        if (flowers[f].main && z <= base) { cuts = cuts.concat(centerCuts(z)); continue; }
        var k = z - base - flowers[f].offset;  // ring whose petals show on this layer (numRings+1 = top)
        if (k >= 1) flowerCuts(k, cuts, flowers[f].main);
    }
    use(mainFlower);
    cutAll(z, reachFrame(cuts));
}
function flowerCuts(k, cuts, main){
    cuts.push(silhouette[k-1]);
    if (k <= numRings){
        for (var i=0; i<rings[k].n; i++) if (!halfHidden(k,i)) ornament(k, i, cuts, []);
    } else if (main && halo){
        var dr = 2*unitsPerMM;
        var dots = dotRow(cpOffset(silhouette[numRings], line*1.5+dr), 0, dr);
        var e = framewidth + line*2; // leave out any dot that would run into the frame
        for (var d=0; d<dots.length; d++){
            var inside = dots[d].every(function(path){ return path.every(function(pt){
                var x = pt.X/CLIP_SCALE, y = pt.Y/CLIP_SCALE;
                return x > e && x < wide-e && y > e && y < high-e; }); });
            if (inside) cuts.push(dots[d]);
        }
    }
    // second step of the ring above opens into this layer
    if (k+1 <= numRings){
        for (var i=0; i<rings[k+1].n; i++) if (!halfHidden(k+1,i)) ornament(k+1, i, [], cuts);
    }
}
// Paper left between a cut and the frame that is thinner than a line is cut away with it,
// following the edge of the cut, so the opening meets the frame cleanly instead of leaving
// a sliver (and a second, inner edge) along it.
function reachFrame(groups){
    if (groups.length == 0) return groups;
    var round = $fx.getParam('aspectratio') == "circle";
    var opening = round ? new Path.Circle(new Point(wide/2, wide/2), wide/2-framewidth)
                        : new Path.Rectangle(new Point(framewidth, framewidth), new Size(wide-2*framewidth, high-2*framewidth));
    var interior = toCP(opening);
    var all = cpBool(groups, [], ClipperLib.ClipType.ctUnion);
    var paperLeft = cpBool([interior], [all], ClipperLib.ClipType.ctDifference);
    var r = line*0.42; // a full line of paper survives this; anything thinner does not
    var kept = cpOffset(cpOffset(paperLeft, -r), r);
    var thin = outersOnly(cpBool([paperLeft], [kept], ClipperLib.ClipType.ctDifference));
    // only the thin pieces that touch the frame
    var near = cpBool([interior], [cpOffset(interior, -line*0.25)], ClipperLib.ClipType.ctDifference);
    var edge = thin.filter(function(p){ return cpBool([[p]], [near], ClipperLib.ClipType.ctIntersection).length > 0; });
    return edge.length ? [all, edge] : [all];
}
//^^^^^^^^^^^^^ END PETAL FUNCTIONS ^^^^^^^^^^^^^

//^^^^^^^^^^^^^ END PROJECT FUNCTIONS ^^^^^^^^^^^^^ 




//--------- Helper functions ----------------------- 

function floatingframe(){
    var frameWide=~~(34*ratio);var frameReveal = ~~(12*ratio);
  if (framegap.isEmpty()){
        var outsideframe = new Path.Rectangle(new Point(0, 0),new Size(~~(wide+frameReveal*2), ~~(high+frameReveal*2)), framradius)
        var insideframe = new Path.Rectangle(new Point(frameReveal, frameReveal),new Size(wide, high)) 
        framegap = clipSubtract(outsideframe, insideframe);
        outsideframe.remove(); insideframe.remove();
        framegap.scale(2.2);
        framegap.position = new Point(paper.view.viewSize.width/2, paper.view.viewSize.height/2);
        framegap.style = {fillColor: '#1A1A1A', strokeColor: "#1A1A1A", strokeWidth: 1*ratio};
    } else {framegap.removeChildren()} 
    
    if (woodframe.isEmpty()){
        var outsideframe = new Path.Rectangle(new Point(0, 0),new Size(wide+frameWide*2+frameReveal*2, high+frameWide*2+frameReveal*2), framradius)
        var insideframe = new Path.Rectangle(new Point(frameWide, frameWide),new Size(wide+frameReveal*2, high+frameReveal*2)) 
        woodframe = clipSubtract(outsideframe, insideframe);
        outsideframe.remove(); insideframe.remove();
        woodframe.scale(2.2);
        woodframe.position = new Point(paper.view.viewSize.width/2, paper.view.viewSize.height/2);
        var framegroup = new Group(woodframe);
        woodframe.style = {fillColor: '#60513D', strokeColor: "#60513D", strokeWidth: 1*ratio,shadowColor: new Color(0,0,0,[0.5]),shadowBlur: 20,shadowOffset: new Point(10*2.2, 10*2.2)};
    } else {woodframe.removeChildren()} 
    //fileName = "Framed-"+$fx.hash;
}

function rangeInt(range,x,y,z){
    var v = ~~(range-(noise.get(x,y,z)*range*2));
    return (v);
}

// Add shape s to sheet z
function join(z,s){
    var _old = sheet[z];
    sheet[z] = clipUnite(s, sheet[z]);
    _old.remove(); s.remove();
}

// Subtract shape s from sheet z
function cut(z,s){
    var _old = sheet[z];
    sheet[z] = clipSubtract(sheet[z], s);
    _old.remove(); s.remove();
}

function drawFrame(z){
    if ($fx.getParam('aspectratio') == "circle"){
        var outsideframe = new Path.Circle(new Point(wide/2, wide/2),wide/2);
        var insideframe = new Path.Circle(new Point(wide/2, wide/2),wide/2-framewidth);
    } else{
        var outsideframe = new Path.Rectangle(new Point(0, 0),new Size(wide, high), framradius);
        var insideframe = new Path.Rectangle(new Point(framewidth, framewidth),new Size(wide-framewidth*2, high-framewidth*2));
    }
   
    //if ($fx.getParam('aspectratio') != "circle") var outsideframe = new Path.Rectangle(new Point(0, 0),new Size(wide, high), framradius)
    //if ($fx.getParam('aspectratio') != "circle") var insideframe = new Path.Rectangle(new Point(framewidth, framewidth),new Size(wide-framewidth*2, high-framewidth*2)) 
    
    //if ($fx.getParam('aspectratio') == "circle"){var outsideframe = new Path.Circle(new Point(wide/2, wide/2),wide/2);}
    //if ($fx.getParam('aspectratio') == "circle"){var insideframe = new Path.Circle(new Point(wide/2, wide/2),wide/2-framewidth);}


    sheet[z] = clipSubtract(outsideframe, insideframe);
    outsideframe.remove(); insideframe.remove();
}


function solid(z){ 
    outsideframe = new Path.Rectangle(new Point(1,1),new Size(wide-1, high-1), framradius)
    //outsideframe = new Path.Circle(new Point(wide/2),wide/2)
    var _old = sheet[z];
    sheet[z] = clipUnite(sheet[z], outsideframe);
    _old.remove(); outsideframe.remove();
}



function frameIt(z,round){
        //Trim to size
        var outsideframe = new Path.Rectangle(new Point(0, 0),new Size(wide, high), framradius)
        if (round==1){var outsideframe = new Path.Circle(new Point(wide/2, wide/2),wide/2)};
        var _old = sheet[z];
        sheet[z] = clipIntersect(outsideframe, sheet[z]);
        _old.remove(); outsideframe.remove();

        //Make sure there is still a solid frame
        var outsideframe = new Path.Rectangle(new Point(0, 0),new Size(wide, high), framradius)
        var insideframe = new Path.Rectangle(new Point(framewidth, framewidth),new Size(wide-framewidth*2, high-framewidth*2)) 
        if (round==1){var outsideframe = new Path.Circle(new Point(wide/2, wide/2),wide/2);}
        if (round==1){var insideframe = new Path.Circle(new Point(wide/2, wide/2),wide/2-framewidth);}

        var frame = clipSubtract(outsideframe, insideframe);
        outsideframe.remove(); insideframe.remove();
        var _old = sheet[z];
        sheet[z] = clipUnite(sheet[z], frame);
        _old.remove(); frame.remove();
        cleanOpenings(z);
         
        
        sheet[z].style = {fillColor: colors[z].Hex, strokeColor: linecolor.Hex, strokeWidth: 1*ratio,shadowColor: new Color(0,0,0,[0.3]),shadowBlur: 20,shadowOffset: new Point((stacks-z)*2.3, (stacks-z)*2.3)};
}

function cutMarks(z){
    if (z<stacks-1 && z!=0) {
          for (etch=0;etch<stacks-z;etch++){
                var layerEtch = new Path.Circle(new Point(50+etch*10,25),2)
                cut(z,layerEtch)
            } 
        }
}

function signature(z){
    shawn = new CompoundPath(sig);
    shawn.strokeColor = 'green';
    shawn.fillColor = 'green';
    shawn.strokeWidth = 1;
    shawn.scale(ratio*.9)
    shawn.position = new Point(wide-framewidth-~~(shawn.bounds.width/2), high-framewidth+~~(shawn.bounds.height));
    cut(z,shawn)
}


function hanger (z){
    // Mounting holes, counted from the back layer (z = 0).
    // Sizes are physical diameters in mm and stay the same at every print size.
    var smallHoleMM = 7, smallHoleLayers = 3;  // back layers: small holes
    var largeHoleMM = 12, largeHoleLayers = 1; // next layers: large holes, then none
    if (scale <= 0 || z >= stacks-1 || z >= smallHoleLayers + largeHoleLayers) return;
    var unitsPerMM = 100/25.4*ratio; // 100 units = 1 inch at 8x10
    var r = (z < smallHoleLayers ? smallHoleMM : largeHoleMM)/2*unitsPerMM;

    // Side holes: circles
    layerEtch = new Path.Circle(new Point(framewidth/2, framewidth), r)
    cut(z,layerEtch)

    layerEtch = new Path.Circle(new Point(wide-framewidth/2, framewidth), r)
    cut(z,layerEtch)

    // Center hole: rounded slot, twice as wide as it is tall
    layerEtch = new Path.Rectangle(new Point(wide/2, framewidth/2),new Size(r*4, r*2), r)
    layerEtch.position = new Point(wide/2,framewidth/2);   
    cut(z,layerEtch)
}



//--------- Interaction functions -----------------------
var interactiontext = "Interactions\nB = Blueprint mode\nV = Export SVG\nP = Export PNG\nC = Export colors as TXT\nE = Show layers\nF = Add floating frame\nL = Format for plotting"

view.onDoubleClick = function(event) {
    alert(interactiontext);
    console.log(project.exportJSON());
    //canvas.toBlob(function(blob) {saveAs(blob, tokenData.hash+'.png');});
};

document.addEventListener('keypress', (event) => {

       //Save as SVG 
       if(event.key == "v") {
        sheet[stacks+1].remove();
            var url = "data:image/svg+xml;utf8," + encodeURIComponent(paper.project.exportSVG({asString:true}));
            var key = [];for (l=stacks;l>0;l--){key[stacks-l] = colors[l-1].Name;}; 
            var svg1 = "<!--"+key+"-->" + paper.project.exportSVG({asString:true})
            var url = "data:image/svg+xml;utf8," + encodeURIComponent(svg1);
            var link = document.createElement("a");
            link.download = fileName;
            link.href = url;
            link.click();
            }


        if(event.key == "f") {
            floatingframe();
            
        }
        
        if(event.key == "1") {
            frameColor = {"Hex":"#4C46380", "Name":"Black"};
            fileName = "FramedBlack-"+$fx.hash;
            woodframe.style = {fillColor: frameColor.Hex}
        }
        if(event.key == "2") {
            frameColor = {"Hex":"#f9f9f9","Name":"White"};
            fileName = "FramedWhite-"+$fx.hash;
            woodframe.style = {fillColor: frameColor.Hex}
        }
        if(event.key == "3") {
            frameColor = {"Hex":"#60513D","Name":"Walnut"};
            fileName = "FramedWalnut-"+$fx.hash;
            woodframe.style = {fillColor: frameColor.Hex}
        }
        if(event.key == "4") {
            frameColor = {"Hex":"#ebd9c0","Name":"Maple"};
            fileName = "FramedMaple-"+$fx.hash;
            woodframe.style = {fillColor: frameColor.Hex}
        }
            
        if(event.key == "V") {
            fileName = "Vector-"+$fx.hash;
        }   


       //Format for Lightburn
       if(event.key == "b") {
        fileName = "blueprint-"+$fx.hash;
            for (z=0;z<stacks;z++){
                sheet[z].style = {fillColor: null,strokeWidth: .1,strokeColor: lightburn[stacks-z-1].Hex,shadowColor: null,shadowBlur: null,shadowOffset: null}
                sheet[z].selected = true;}
            }

       //Format for plotting
       if(event.key == "l") {
            fileName = "Plotting-"+$fx.hash;

            for (z=0;z<stacks;z++){
            sheet[z].style = {fillColor: null,strokeWidth: .1,strokeColor: plottingColors[stacks-z-1].Hex,shadowColor: null,shadowBlur: null,shadowOffset: null}
            sheet[z].selected = true;
            }
        
            for (z=0;z<stacks;z++){
                if (z<stacks-1){
                    for (zs=z+1;zs<stacks;zs++){
                        var _old = sheet[z];
                        sheet[z] = clipSubtract(sheet[z], sheet[zs]);
                        _old.remove();
                    }
                } 
                console.log("optimizing")
            }
        }

        //new hash
        if(event.key == " ") {
            setquery("fxhash",null);
            location.reload();
            }

        //help
       if(event.key == "h" || event.key == "/") {
            alert(interactiontext);
            }
             
        //Save as PNG
        if(event.key == "p") {
            canvas.toBlob(function(blob) {saveAs(blob, fileName+'.png');});
            }

        //Export colors as txt
        if(event.key == "c") {
            content = JSON.stringify(features,null,2);
            console.log(content);
            var filename = "Colors-"+$fx.hash + ".txt";
            var blob = new Blob([content], {type: "text/plain;charset=utf-8"});
            saveAs(blob, filename);
            }

        //send to studio.shawnkemp.art
        if(event.key == "s") {
            sendAllExports()
            }  

       //Explode the layers     
       if(event.key == "e") {   
            //floatingframe();  
            h=0;t=0;maxwidth=3000;
               for (z=0; z<sheet.length; z++) { 
               sheet[z].scale(1000/2300)   
               sheet[z].position = new Point(wide/2,high/2);        
                    sheet[z].position.x += wide*h;
                    sheet[z].position.y += high*t;
                    sheet[z].selected = true;
                    if (wide*(h+2) > panelWide) {maxwidth=wide*(h+1);h=0;t++;} else{h++};
                    }  
            paper.view.viewSize.width = maxwidth;
            paper.view.viewSize.height = high*(t+1);
           }
 
}, false); 
}