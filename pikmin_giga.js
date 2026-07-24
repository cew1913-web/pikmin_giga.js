// =====================================
// Pikmin GIGA Mod - Sandboxels
// File: pikmin_giga.js
// =====================================


// RED PIKMIN
elements.red_pikmin = {
    color: "#ff3030",
    behavior: behaviors.CRAWLER,
    category: "life",
    state: "solid",
    tick: function(pixel) {
        if(Math.random() < 0.05) {
            tryMove(pixel,pixel.x+1,pixel.y);
        }
    }
};


// YELLOW PIKMIN
elements.yellow_pikmin = {
    color: "#ffff00",
    behavior: behaviors.CRAWLER,
    category: "life",
    state: "solid",
    tick: function(pixel) {
        if(Math.random() < 0.05) {
            tryMove(pixel,pixel.x-1,pixel.y);
        }
    }
};


// BLUE PIKMIN
elements.blue_pikmin = {
    color:"#0066ff",
    behavior: behaviors.CRAWLER,
    category:"life",
    state:"solid",
    tick:function(pixel){
        if(Math.random()<0.05){
            tryMove(pixel,pixel.x,pixel.y-1);
        }
    }
};


// PURPLE PIKMIN
elements.purple_pikmin = {
    color:"#800080",
    behavior:behaviors.CRAWLER,
    category:"life",
    state:"solid",
    density:2000
};


// WHITE PIKMIN
elements.white_pikmin = {
    color:"#ffffff",
    behavior:behaviors.CRAWLER,
    category:"life",
    state:"solid",
    tick:function(pixel){
        if(Math.random()<0.1){
            tryMove(pixel,pixel.x+1,pixel.y);
        }
    }
};


// ROCK PIKMIN
elements.rock_pikmin = {
    color:"#777777",
    behavior:behaviors.WALL,
    category:"life",
    state:"solid"
};


// ICE PIKMIN
elements.ice_pikmin = {
    color:"#99ffff",
    behavior:behaviors.CRAWLER,
    category:"life",
    state:"solid"
};


// WINGED PIKMIN
elements.winged_pikmin = {
    color:"#ff99dd",
    behavior:behaviors.CRAWLER,
    category:"life",
    state:"solid",
    tick:function(pixel){
        if(Math.random()<0.15){
            tryMove(pixel,pixel.x,pixel.y-1);
        }
    }
};


// GLOW PIKMIN
elements.glow_pikmin = {
    color:"#66ffff",
    behavior:behaviors.CRAWLER,
    category:"life",
    state:"solid"
};


// PUFFMIN
elements.puffmin = {
    color:"#777777",
    behavior:behaviors.CRAWLER,
    category:"life",
    state:"solid"
};


// BULBMIN
elements.bulbmin = {
    color:"#ffffff",
    behavior:behaviors.CRAWLER,
    category:"life",
    state:"solid"
};


// OLIMAR
elements.olimar = {
    color:"#ffcc99",
    behavior:behaviors.CRAWLER,
    category:"life",
    state:"solid"
};


// LOUIE
elements.louie = {
    color:"#ccff99",
    behavior:behaviors.CRAWLER,
    category:"life",
    state:"solid"
};


// PUFFSHROOM
elements.puffshroom = {
    color:"#aaaaaa",
    behavior:behaviors.STURDYPOWDER,
    category:"life",
    state:"solid",
    tick:function(pixel){

        if(Math.random()<0.01){
            createPixel(
                "puffmin",
                pixel.x,
                pixel.y-1
            );
        }

    }
};


// BULBMIN CAVE
elements.pikmin_cave = {
    color:"#442211",
    behavior:behaviors.WALL,
    category:"structures",
    state:"solid",

    tick:function(pixel){

        if(Math.random()<0.01){
            createPixel(
                "bulbmin",
                pixel.x+1,
                pixel.y
            );
        }

    }
};


// ONIONS

elements.red_onion = {
    color:"#ff3030",
    behavior:behaviors.WALL,
    category:"structures"
};

elements.yellow_onion = {
    color:"#ffff00",
    behavior:behaviors.WALL,
    category:"structures"
};

elements.blue_onion = {
    color:"#0066ff",
    behavior:behaviors.WALL,
    category:"structures"
};


console.log("🌱 Pikmin GIGA Mod Loaded!");
