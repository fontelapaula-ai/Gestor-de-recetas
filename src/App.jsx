import { useState, useRef, useCallback } from "react";

const C = {
  bg:"#F7F3EE",card:"#FFFFFF",dark:"#1A1208",brown:"#5C3D1E",
  accent:"#D46A1A",accentLight:"#F5E6D3",green:"#3D6B4F",greenLight:"#E3EDE8",
  muted:"#9E8C7A",border:"#E8DECE",red:"#B84A3A",gold:"#C9962A",
  goldLight:"#FBF3E0",purple:"#6B4A9E",purpleLight:"#EDE8F5",
  teal:"#3A7A8C",tealLight:"#E0EEF1",
};
const FD="'Playfair Display',Georgia,serif";
const FB="'Lato','Helvetica Neue',sans-serif";
const DAYS=["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"];
const MEALS=["Desayuno","Almuerzo","Merienda","Cena"];
const CATS=["Desayuno","Pastas","Carnes","Pollo","Pescado","Ensaladas","Vegetariano","Sopas","Postres","Merienda","Snacks","Otro"];
const EMOJIS=["🥗","🍝","🥩","🍗","🐟","🥧","🍲","🥣","🍜","🥘","🫕","🍛","🥙","🌮","🥪","🍱","🥞","🧆","🥚","🍰","🧁","🫙","🍳","🥦","🥓","🥑","🌽","🥕","🧀","🫛"];

// ─── ALL COMÉ SIMPLE RECIPES ────────────────────────────────────────────────
const CS_RECIPES = [
  // SEMANA 1
  {id:101,name:"Tarta de Zapallitos",category:"Vegetariano",time:45,servings:4,custom:false,favorite:false,emoji:"🥧",tags:["tarta","vegetariano","zapallito"],
   ingredients:[{name:"Zapallitos",amount:5,unit:"unidades"},{name:"Cebolla",amount:1,unit:"unidad"},{name:"Ajo",amount:2,unit:"dientes"},{name:"Huevos",amount:5,unit:"unidades"},{name:"Queso rallado",amount:1,unit:"taza"},{name:"Masa para tarta",amount:1,unit:"unidad"}],
   instructions:"Cortar y saltear zapallitos, cebolla y ajo. Enfriar. Batir huevos, mezclar con verduras y queso. Blanquear la masa en el molde 5 min. Verter relleno. Gratinar con queso. Hornear a fuego medio hasta que esté firme.",
   mealPrepTips:["Prepará el relleno el domingo y guardalo tapado en la heladera","Blanqueá la masa con anticipación para que no quede húmeda","Hacé doble cantidad: una para hoy, otra para congelar cocida"]},
  {id:102,name:"Guiso de Lentejas",category:"Carnes",time:50,servings:2,custom:false,favorite:true,emoji:"🫕",tags:["guiso","lentejas","invierno","economico"],
   ingredients:[{name:"Lentejas",amount:170,unit:"g"},{name:"Carne de vaca",amount:185,unit:"g"},{name:"Panceta ahumada",amount:80,unit:"g"},{name:"Chorizo colorado",amount:1,unit:"unidad"},{name:"Cebolla",amount:1,unit:"unidad"},{name:"Morrón",amount:0.25,unit:"unidad"},{name:"Zanahoria",amount:0.75,unit:"unidad"},{name:"Ajo",amount:1,unit:"diente"},{name:"Papa",amount:130,unit:"g"},{name:"Calabaza/batata",amount:130,unit:"g"},{name:"Puré de tomate",amount:170,unit:"g"},{name:"Caldo",amount:2,unit:"tazas"},{name:"Laurel, pimentón, sal, pimienta",amount:1,unit:"c/n"}],
   instructions:"Remojar lentejas 3-12 hs. Dorar panceta y chorizo, añadir carne y sellar. Agregar cebolla, morrón, zanahoria y ajo. Sumar tomate, lentejas y caldo. Cocinar 30-40 min a fuego bajo. A mitad de cocción incorporar papas y calabaza. Dejar reposar.",
   mealPrepTips:["Hacé el guiso el domingo: reposa en heladera y concentra sabor","Congelá en porciones individuales, dura hasta 3 meses","Remojar las lentejas la noche anterior para ahorrar tiempo"]},
  {id:103,name:"Milanesas de Pollo con Puré de Zapallo",category:"Pollo",time:40,servings:2,custom:false,favorite:false,emoji:"🍗",tags:["milanesa","pollo","pure","horno"],
   ingredients:[{name:"Churrascos de pollo",amount:6,unit:"unidades"},{name:"Huevos",amount:2,unit:"unidades"},{name:"Pan rallado",amount:1,unit:"taza"},{name:"Provenzal seco",amount:1,unit:"cda"},{name:"Sal y pimienta",amount:1,unit:"c/n"},{name:"Zapallo",amount:550,unit:"g"},{name:"Manteca",amount:25,unit:"g"},{name:"Leche",amount:3,unit:"cdas"},{name:"Nuez moscada",amount:1,unit:"pizca"}],
   instructions:"Batir huevos con provenzal, sal y pimienta. Empanar el pollo. Hornear en placa con aceite a fuego medio hasta dorar de ambos lados. Para el puré: hervir o asar el zapallo, pisar caliente con manteca, leche y nuez moscada.",
   mealPrepTips:["Empanás todo de una y congelás las que no usás crudas","Van directo del freezer al horno sin descongelar (25 min)","Hacé el puré el domingo y guardalo en la heladera hasta 3 días"]},
  {id:104,name:"Ensalada de Garbanzos Crunchy",category:"Ensaladas",time:50,servings:2,custom:false,favorite:false,emoji:"🥗",tags:["ensalada","garbanzos","vegano","proteina"],
   ingredients:[{name:"Garbanzos secos",amount:200,unit:"g"},{name:"Espinaca fresca",amount:2,unit:"atados"},{name:"Zanahorias",amount:2,unit:"unidades"},{name:"Palta",amount:1,unit:"unidad"},{name:"Huevos",amount:4,unit:"unidades"},{name:"Aceite de oliva",amount:2,unit:"cdas"},{name:"Pimentón dulce",amount:1,unit:"cda"},{name:"Sal y pimienta",amount:1,unit:"c/n"}],
   instructions:"Remojar garbanzos 8-12 hs. Hervir 60-90 min hasta tiernos. Secar muy bien. Mezclar con aceite, sal y pimentón. Hornear 30-40 min a 200°C removiendo cada 10 min. Cocinar huevos 7-10 min. Armar ensalada con espinaca, zanahoria rallada, palta, garbanzos y huevos.",
   mealPrepTips:["Hervir los garbanzos el domingo para adelantar cocción","Los garbanzos crunchy duran 2 días guardados secos","Hervir los huevos con anticipación y guardar pelados en heladera"]},
  {id:105,name:"Spaghetti con Bolognesa",category:"Pastas",time:40,servings:2,custom:false,favorite:true,emoji:"🍝",tags:["pasta","bolognesa","carne"],
   ingredients:[{name:"Spaghetti",amount:225,unit:"g"},{name:"Carne picada",amount:300,unit:"g"},{name:"Cebolla",amount:1,unit:"unidad"},{name:"Zanahoria",amount:1,unit:"unidad"},{name:"Ajo",amount:1,unit:"diente"},{name:"Tomate triturado",amount:400,unit:"g"},{name:"Aceite de oliva",amount:2,unit:"cdas"},{name:"Orégano o albahaca",amount:1,unit:"cdita"},{name:"Vino tinto (opcional)",amount:0.5,unit:"taza"}],
   instructions:"Picar cebolla, zanahoria y ajo. Saltear. Agregar carne y dorar separando con cuchara. Sumar tomate y vino. Condimentar. Cocinar a fuego bajo 20-30 min. Hervir pasta al dente. Mezclar con salsa reservando agua de cocción.",
   mealPrepTips:["Hacé la salsa en cantidad y congelá en porciones: dura 3 meses","La salsa mejora su sabor reposando en heladera 24 hs","Hierve la pasta fresca al momento, usá la salsa ya lista"]},
  {id:106,name:"Wok de Pollo con Verduras y Arroz",category:"Pollo",time:35,servings:2,custom:false,favorite:false,emoji:"🍜",tags:["wok","pollo","arroz","rapido"],
   ingredients:[{name:"Pechuga de pollo",amount:1,unit:"grande"},{name:"Arroz integral",amount:1,unit:"taza"},{name:"Zanahoria",amount:1,unit:"unidad"},{name:"Brócoli",amount:1,unit:"arbolito"},{name:"Morrón",amount:0.5,unit:"unidad"},{name:"Cebolla",amount:1,unit:"unidad"},{name:"Ajo",amount:1,unit:"diente"},{name:"Jengibre fresco",amount:1,unit:"trocito"},{name:"Salsa de soja",amount:3,unit:"cdas"}],
   instructions:"Hervir arroz 25-30 min tapado. Cortar pollo en tiras y verduras en juliana. Dorar pollo en wok a fuego alto. Saltear ajo, jengibre, cebolla y verduras. Reunir todo, agregar salsa de soja y mezclar.",
   mealPrepTips:["Hervir el arroz el domingo: dura toda la semana en heladera","Cortar todas las verduras y guardar en tupper hermético","El arroz cocido va directo al wok sin recalentar por separado"]},
  {id:107,name:"Estofado de Carne con Papas y Batatas",category:"Carnes",time:60,servings:2,custom:false,favorite:false,emoji:"🥘",tags:["estofado","carne","papas","invierno"],
   ingredients:[{name:"Carne para guiso",amount:450,unit:"g"},{name:"Papas",amount:2,unit:"medianas"},{name:"Batata",amount:1,unit:"grande"},{name:"Zanahoria",amount:1,unit:"unidad"},{name:"Cebolla",amount:1,unit:"unidad"},{name:"Ajo",amount:1,unit:"diente"},{name:"Tomate triturado",amount:1,unit:"taza"},{name:"Caldo",amount:1,unit:"taza"},{name:"Vino tinto",amount:0.5,unit:"taza"},{name:"Pimentón, laurel, sal, pimienta",amount:1,unit:"c/n"}],
   instructions:"Dorar carne en cubos a fuego fuerte. Retirar. Saltear cebolla, ajo, zanahoria y pimentón. Desglasar con vino. Volver la carne, agregar tomate, caldo y laurel. Cocinar tapado 30 min a fuego bajo. Agregar papas y batatas, cocinar 25 min más.",
   mealPrepTips:["Mejor hacerlo el día anterior: reposa y concentra sabor","Congela perfecto en porciones hasta 3 meses","Pelar papas y batatas el domingo sumergidas en agua para que no se oxiden"]},
  {id:108,name:"Sopa Cremosa de Calabaza",category:"Sopas",time:40,servings:2,custom:false,favorite:false,emoji:"🍲",tags:["sopa","calabaza","invierno","saludable"],
   ingredients:[{name:"Calabaza",amount:0.5,unit:"unidad"},{name:"Cebolla",amount:0.5,unit:"unidad"},{name:"Zanahoria",amount:1,unit:"unidad"},{name:"Ajo",amount:1,unit:"diente"},{name:"Jengibre fresco",amount:1,unit:"trozo"},{name:"Caldo de verdura",amount:1,unit:"litro"},{name:"Semillas de zapallo",amount:2,unit:"cdas"},{name:"Pan para crutones",amount:2,unit:"rodajas"}],
   instructions:"Hornear calabaza, zanahoria y cebolla con aceite, sal y pimienta hasta tiernas. Licuar con ajo, jengibre y agua/caldo hasta conseguir textura deseada. Servir caliente con semillas y crutones.",
   mealPrepTips:["Hervir la calabaza guardando el agua de cocción para licuar","Congelar en porciones hasta 2 meses","El puré de calabaza también sirve de base para otras recetas de la semana"]},
  {id:109,name:"Pescado con Arroz Salteado y Verduras",category:"Pescado",time:30,servings:2,custom:false,favorite:false,emoji:"🐟",tags:["pescado","arroz","wok","saludable"],
   ingredients:[{name:"Filets de trucha o merluza",amount:3,unit:"unidades"},{name:"Arroz integral",amount:1,unit:"taza"},{name:"Zanahoria",amount:0.5,unit:"unidad"},{name:"Cebollita de verdeo",amount:1,unit:"unidad"},{name:"Brócoli",amount:1,unit:"arbolito"},{name:"Zucchini",amount:0.5,unit:"taza"},{name:"Salsa de soja",amount:1,unit:"cda"},{name:"Jengibre rallado",amount:1,unit:"trocito"},{name:"Ajo",amount:1,unit:"diente"}],
   instructions:"Hervir arroz. Macerar el pescado con soja, jengibre y ajo 15 min. Saltear verduras en sartén caliente. Incorporar arroz. Cocinar el pescado en sartén separada sin moverlo hasta que se despegue solo. Servir junto.",
   mealPrepTips:["Si ya tenés el arroz hervido de otra preparación este plato sale en 15 min","Cortar las verduras con anticipación en tupper hermético","Marinar el pescado la noche anterior para más sabor"]},
  {id:110,name:"Pollo al Horno con Ensalada de Remolacha",category:"Pollo",time:75,servings:2,custom:false,favorite:false,emoji:"🍗",tags:["pollo","horno","remolacha","ensalada"],
   ingredients:[{name:"Pollo entero chico",amount:1.3,unit:"kg"},{name:"Aceite de oliva",amount:2,unit:"cdas"},{name:"Ajo",amount:2,unit:"dientes"},{name:"Limón",amount:0.5,unit:"unidad"},{name:"Pimentón, orégano, sal, pimienta",amount:1,unit:"c/n"},{name:"Remolachas",amount:2,unit:"unidades"},{name:"Huevos",amount:2,unit:"unidades"},{name:"Hojas verdes",amount:2,unit:"puñados"},{name:"Semillas",amount:1,unit:"cda"}],
   instructions:"Mezclar aceite, ajo picado, limón y especias. Untar el pollo. Hornear 1 hr a 200°C. Hervir remolachas enteras, enfriar, pelar y cortar. Hervir huevos 8-10 min. Armar ensalada con remolachas, huevos y hojas verdes.",
   mealPrepTips:["Si sobra pollo: wraps, ensalada o pasta el fin de semana","Hervir las remolachas el domingo con tiempo","El pollo asado dura 3-4 días en heladera perfectamente"]},
  // SEMANA 2
  {id:201,name:"Bastones de Pollo Crispy con Batatas",category:"Pollo",time:40,servings:2,custom:false,favorite:true,emoji:"🍗",tags:["pollo","batata","crispy","horno"],
   ingredients:[{name:"Pechugas de pollo",amount:2,unit:"unidades"},{name:"Huevo",amount:1,unit:"unidad"},{name:"Pan rallado o panko",amount:0.5,unit:"taza"},{name:"Queso rallado",amount:2,unit:"cdas"},{name:"Pimentón",amount:1,unit:"cdita"},{name:"Ajo en polvo",amount:0.5,unit:"cdita"},{name:"Batatas",amount:2,unit:"medianas"},{name:"Hojas verdes",amount:1,unit:"atado"}],
   instructions:"Precalentar horno a 200°C. Cortar batatas en bastones, mezclar con aceite y especias, hornear 25-35 min. Cortar pollo en tiras. Pasar por huevo con sal y pimienta, luego por mezcla de pan rallado y especias. Hornear 20-25 min.",
   mealPrepTips:["Empanás el pollo el domingo y guardás crudo en heladera","Va directo del tupper a la placa sin paso extra","Cortar las batatas y dejarlas en remojo en agua para que no se oxiden"]},
  {id:202,name:"Sopa Cremosa de Fideos y Verduras",category:"Sopas",time:25,servings:2,custom:false,favorite:false,emoji:"🍲",tags:["sopa","fideos","verduras","reconfortante"],
   ingredients:[{name:"Fideitos munición",amount:1,unit:"taza"},{name:"Cebolla",amount:1,unit:"unidad"},{name:"Zanahoria",amount:1,unit:"unidad"},{name:"Puerro",amount:1,unit:"varilla"},{name:"Verdeo",amount:1,unit:"unidad"},{name:"Espinaca",amount:1,unit:"puñado"},{name:"Caldo caliente",amount:1,unit:"litro"},{name:"Queso rallado",amount:3,unit:"cdas"},{name:"Crema de leche",amount:2,unit:"cdas"}],
   instructions:"Picar y saltear cebolla, ajo, puerro y verdeo. Tostar los fideos 1-2 min. Agregar caldo de a cucharones revolviendo como risotto 10 min. Cuando estén tiernos, sumar espinaca. Apagar y agregar queso y crema.",
   mealPrepTips:["Picar cebolla, ajo, puerro y verdeo el domingo: lunes a la noche sólo dorás","Congelar la base sin fideos (si se congelan quedan papilla)","Agregar fideos frescos al recalentar"]},
  {id:203,name:"Curry de Garbanzos y Tofu",category:"Vegetariano",time:50,servings:3,custom:false,favorite:false,emoji:"🫕",tags:["curry","garbanzos","tofu","vegano"],
   ingredients:[{name:"Garbanzos secos",amount:0.5,unit:"taza"},{name:"Tofu firme",amount:100,unit:"g"},{name:"Cebolla",amount:1,unit:"unidad"},{name:"Zanahoria",amount:1,unit:"unidad"},{name:"Morrón",amount:0.5,unit:"unidad"},{name:"Coliflor",amount:1,unit:"porción"},{name:"Leche de coco",amount:400,unit:"ml"},{name:"Caldo",amount:100,unit:"ml"},{name:"Curry en polvo",amount:2.5,unit:"cdas"},{name:"Lima y cilantro",amount:1,unit:"c/n"},{name:"Arroz",amount:1,unit:"taza"}],
   instructions:"Remojar y hervir garbanzos 45-60 min. Saltear verduras en cubitos. Agregar tofu y garbanzos. Sumar especias, leche de coco y caldo. Cocinar a fuego bajo tapado. Servir con arroz, lima y cilantro.",
   mealPrepTips:["Hervir garbanzos el domingo adelanta 3 horas","Congela perfecto hasta 3 meses (el arroz por separado)","Picar todas las verduras juntas y guardar en un tupper: martes al mediodía sólo salteás"]},
  {id:204,name:"Tarta de Puerro y Champignones",category:"Vegetariano",time:45,servings:2,custom:false,favorite:false,emoji:"🥧",tags:["tarta","puerro","champignones","pollo"],
   ingredients:[{name:"Puerro",amount:500,unit:"g"},{name:"Cebolla",amount:1,unit:"unidad"},{name:"Champignones",amount:200,unit:"g"},{name:"Pechuga de pollo",amount:1,unit:"unidad"},{name:"Huevos",amount:4,unit:"unidades"},{name:"Queso cremoso",amount:100,unit:"g"},{name:"Crema de leche",amount:50,unit:"ml"},{name:"Masa de tarta",amount:1,unit:"unidad"},{name:"Sal, pimienta, nuez moscada",amount:1,unit:"c/n"}],
   instructions:"Saltear pollo en cubos hasta dorar. En la misma sartén saltear puerro, cebolla y champignones. Dejar enfriar. Mezclar con huevos batidos, queso cremoso y crema. Blanquear masa 5 min. Volcar relleno, gratinar con queso. Hornear 15-20 min.",
   mealPrepTips:["Saltear el relleno el domingo y guardar tapado","A la noche sólo le agregás los huevos y va a la masa","Congelar cocida, recalentar en horno fuerte"]},
  {id:205,name:"Bifes a la Criolla con Papas al Horno",category:"Carnes",time:55,servings:2,custom:false,favorite:false,emoji:"🥩",tags:["bife","criolla","papas","horno"],
   ingredients:[{name:"Bifes de nalga o bola lomo",amount:4,unit:"unidades"},{name:"Papas",amount:2,unit:"unidades"},{name:"Zanahoria",amount:1,unit:"unidad"},{name:"Cebolla",amount:1,unit:"unidad"},{name:"Morrón",amount:1,unit:"unidad"},{name:"Tomates",amount:2,unit:"unidades"},{name:"Puré de tomate",amount:0.5,unit:"taza"},{name:"Caldo",amount:1,unit:"taza"},{name:"Pimentón, orégano, laurel",amount:1,unit:"c/n"}],
   instructions:"Cortar papas en rodajas y hornear. Dorar bifes en olla y retirar. Saltear cebolla, ajo, morrón y zanahoria. Volver la carne, agregar tomate, caldo y laurel. Cocinar a fuego lento 45 min. Servir con papas.",
   mealPrepTips:["Cortar verduras el domingo en rodajas finas","Papas en agua para que no se oxiden","Los bifes a la criolla mejoran al día siguiente"]},
  {id:206,name:"Pasta con Salsa Crema de Brócoli",category:"Pastas",time:25,servings:2,custom:false,favorite:false,emoji:"🍝",tags:["pasta","brocoli","crema","rapido"],
   ingredients:[{name:"Pasta (la que quieras)",amount:500,unit:"g"},{name:"Brócoli",amount:1,unit:"arbolito"},{name:"Crema de leche",amount:1,unit:"pote"},{name:"Ajo",amount:2,unit:"dientes"},{name:"Cebolla o verdeo",amount:0.5,unit:"unidad"},{name:"Queso rallado",amount:3,unit:"cdas"},{name:"Nuez moscada, sal, pimienta",amount:1,unit:"c/n"}],
   instructions:"Saltear cebolla, ajo y brócoli. Agregar crema y condimentar. Hervir pasta. Mezclar en sartén con la salsa. Servir con parmesano y pimienta.",
   mealPrepTips:["La salsa se hace en 10 min: ideal para cuando llegás tarde","Blanquear el brócoli el domingo y guardar listo","Esta receta no requiere casi nada de prep"]},
  {id:207,name:"Milanesas de Carne con Ensalada",category:"Carnes",time:30,servings:2,custom:false,favorite:true,emoji:"🥩",tags:["milanesa","carne","ensalada","clasico"],
   ingredients:[{name:"Carne para milanesa",amount:500,unit:"g"},{name:"Huevos",amount:4,unit:"unidades"},{name:"Pan rallado",amount:1,unit:"taza"},{name:"Ajo, perejil, mostaza",amount:1,unit:"c/n"},{name:"Rúcula",amount:1,unit:"atado"},{name:"Zanahoria",amount:1,unit:"unidad"},{name:"Tomate cherry",amount:150,unit:"g"},{name:"Palta",amount:1,unit:"unidad"}],
   instructions:"Batir huevos con sal, pimienta, mostaza y ajo. Marinar la carne en la mezcla. Empanar. Hornear a fuego medio vuelta y vuelta. Armar ensalada con rúcula, zanahoria rallada, cherry y palta.",
   mealPrepTips:["Armar las milanesas crudas el domingo y congelar","Van directo del freezer a la sartén o horno (10 min)","Marinar en huevo desde la noche anterior intensifica el sabor"]},
  {id:208,name:"Sopa Cremosa de Coliflor Antiinflamatoria",category:"Sopas",time:35,servings:2,custom:false,favorite:false,emoji:"🍲",tags:["sopa","coliflor","antiinflamatorio","saludable"],
   ingredients:[{name:"Coliflor",amount:1,unit:"cabeza"},{name:"Batata",amount:1,unit:"unidad"},{name:"Puerro",amount:1,unit:"varilla"},{name:"Ajo",amount:1.5,unit:"dientes"},{name:"Jengibre",amount:1,unit:"rodaja"},{name:"Agua o caldo",amount:0.75,unit:"litros"},{name:"Aceite de oliva o coco",amount:3,unit:"cdas"},{name:"Cúrcuma, sal, pimienta",amount:1,unit:"c/n"}],
   instructions:"Saltear ajo y puerro. Agregar coliflor y batata en trozos. Sumar jengibre y agua hasta cubrir. Condimentar. Hervir 20-25 min hasta tiernas. Licuar. Ajustar consistencia con agua.",
   mealPrepTips:["Congelar en porciones hasta 2 meses","Ideal hacerla el domingo para la semana","Es de las más rápidas: 30 min y queda lista"]},
  {id:209,name:"Risotto de Calabaza",category:"Pastas",time:35,servings:3,custom:false,favorite:false,emoji:"🍚",tags:["risotto","calabaza","arroz","cremoso"],
   ingredients:[{name:"Arroz arborio o carnaroli",amount:200,unit:"g"},{name:"Calabaza",amount:0.5,unit:"unidad"},{name:"Caldo de verduras",amount:400,unit:"ml"},{name:"Cebolla",amount:1,unit:"unidad"},{name:"Manteca",amount:1,unit:"cda"},{name:"Queso parmesano rallado",amount:3,unit:"cdas"},{name:"Aceite de oliva, sal, pimienta",amount:1,unit:"c/n"}],
   instructions:"Hervir calabaza en caldo. Nacarar arroz con cebolla y ajo. Incorporar el agua de cocción de calabaza de a cucharones revolviendo constantemente 20 min. Agregar cubos de calabaza. Mantecar y agregar parmesano.",
   mealPrepTips:["El risotto no se puede preparar con mucha anticipación, pero sí hervir la calabaza","Guardar el caldo de calabaza para usarlo al cocinar","Si sobra risotto: hacer croquetas empanadas"]},
  {id:210,name:"Tortilla de Papas con Ensalada",category:"Vegetariano",time:30,servings:2,custom:false,favorite:true,emoji:"🥚",tags:["tortilla","papas","economico","clasico"],
   ingredients:[{name:"Papas",amount:3,unit:"medianas"},{name:"Huevos",amount:4,unit:"unidades"},{name:"Cebolla",amount:0.5,unit:"unidad"},{name:"Aceite",amount:0.5,unit:"taza"},{name:"Repollo morado",amount:0.5,unit:"unidad"},{name:"Cebolla morada",amount:0.5,unit:"unidad"},{name:"Tahini, miel, limón",amount:1,unit:"c/n"}],
   instructions:"Freír papas en rodajas finas con cebolla a aceite tibio 10-15 min. Colar el aceite. Batir huevos con sal. Agregar papas y cebolla. Cocinar en sartén a fuego bajo 4-6 min por lado. Para ensalada: repollo y cebolla morada con aderezo de tahini, miel y limón.",
   mealPrepTips:["Hervir las papas en lugar de freírlas para una versión más liviana","Cocinás las papas el día anterior y la tortilla se hace en 10 min","Dura 4 días en heladera, ideal para llevar de vianda"]},
  // SEMANA 3
  {id:301,name:"Tarta de Jamón y Queso",category:"Otro",time:35,servings:2,custom:false,favorite:false,emoji:"🥧",tags:["tarta","jamon","queso","facil"],
   ingredients:[{name:"Jamón cocido",amount:175,unit:"g"},{name:"Queso cremoso o mozzarella",amount:225,unit:"g"},{name:"Huevos",amount:3,unit:"unidades"},{name:"Crema de leche",amount:3,unit:"cdas"},{name:"Nuez moscada, sal, pimienta",amount:1,unit:"c/n"},{name:"Masa de tarta",amount:1,unit:"unidad"}],
   instructions:"Blanquear masa 5 min en horno. Cortar jamón y queso. Batir huevos con crema y condimentos. Mezclar con jamón y queso. Verter en masa. Gratinar con queso. Hornear 15-20 min hasta firme.",
   mealPrepTips:["Podés hornear la tarta completa el domingo y guardar en heladera","El lunes sólo calentás","Congelar cocida hasta 2 meses; recalentar en horno fuerte"]},
  {id:302,name:"Fajitas con Verduras y Carne",category:"Carnes",time:30,servings:2,custom:false,favorite:false,emoji:"🌮",tags:["fajitas","carne","morrón","tex-mex"],
   ingredients:[{name:"Carne de res",amount:300,unit:"g"},{name:"Morrón rojo",amount:1,unit:"unidad"},{name:"Morrón verde",amount:1,unit:"unidad"},{name:"Cebolla",amount:1,unit:"unidad"},{name:"Zanahoria",amount:1,unit:"unidad"},{name:"Ajo",amount:1,unit:"diente"},{name:"Paltas para guacamole",amount:2,unit:"unidades"},{name:"Harina, aceite, sal, pimienta",amount:1,unit:"c/n (para masa)"}],
   instructions:"Cortar carne en tiras y saltear con condimentos. Retirar. Saltear verduras en la misma sartén. Reunir todo. Para fajitas caseras: mezclar harina con aceite, sal y agua hasta formar masa suave. Estirar fino y cocinar en sartén. Armar con guacamole.",
   mealPrepTips:["Cortar verduras y carne el domingo en tiritas, guardar en tupper","Masa de fajitas se puede preparar con anticipación","Si sobraron fajitas: hacer quesadillas al día siguiente"]},
  {id:303,name:"Pollo a la Cacerola Estilo Portuguesa",category:"Pollo",time:50,servings:2,custom:false,favorite:true,emoji:"🍗",tags:["pollo","cacerola","portuguesa","arroz"],
   ingredients:[{name:"Presa de pollo",amount:600,unit:"g"},{name:"Morrón rojo",amount:1,unit:"unidad"},{name:"Cebolla",amount:1,unit:"unidad"},{name:"Tomates perita",amount:200,unit:"g"},{name:"Ajo",amount:2,unit:"dientes"},{name:"Vino blanco",amount:80,unit:"ml"},{name:"Caldo",amount:120,unit:"ml"},{name:"Pimentón, ají molido, laurel",amount:1,unit:"c/n"},{name:"Arroz",amount:1,unit:"taza"}],
   instructions:"Nacarar y hervir el arroz. Sellar pollo salpimentado. Retirar. Saltear cebolla, morrón, ajo y pimentón. Volver pollo, sumar vino, tomate y caldo. Tapar y cocinar 30-35 min a fuego bajo.",
   mealPrepTips:["Cortar el pollo y picar cebolla, morrón y ajo el domingo","El lunes sólo sellás y estofás","Congela perfecto hasta 3 meses; mejora de sabor congelado"]},
  {id:304,name:"Revuelto Gramajo Saludable",category:"Otro",time:25,servings:2,custom:false,favorite:false,emoji:"🥚",tags:["gramajo","papas","jamon","clasico"],
   ingredients:[{name:"Papas",amount:3,unit:"medianas"},{name:"Huevos",amount:5,unit:"unidades"},{name:"Jamón",amount:150,unit:"g"},{name:"Cebolla",amount:0.5,unit:"unidad"},{name:"Manteca o aceite",amount:20,unit:"g"},{name:"Arvejas cocidas",amount:2,unit:"cdas"},{name:"Sal y pimienta",amount:1,unit:"c/n"}],
   instructions:"Cortar papas en bastones finitos. Enjuagar, secar bien y hornear 25-30 min a 220°C. Saltear cebolla y jamón. Bajar el fuego y agregar huevos batidos. Revolver hasta cremosos. Incorporar papas y arvejas.",
   mealPrepTips:["Cortar y remojar papas el domingo para que queden crocantes","Las papas se pueden hornear con anticipación","La clave: papas bien secas antes de hornear"]},
  {id:305,name:"Matambrito al Horno con Batatas y Manzana",category:"Carnes",time:70,servings:3,custom:false,favorite:false,emoji:"🥩",tags:["matambrito","cerdo","batata","manzana","horno"],
   ingredients:[{name:"Matambrito de cerdo",amount:600,unit:"g"},{name:"Batatas",amount:2,unit:"medianas"},{name:"Manzanas",amount:1.5,unit:"unidades"},{name:"Aceite de oliva",amount:2,unit:"cdas"},{name:"Ajo",amount:2,unit:"dientes"},{name:"Limón",amount:0.5,unit:"unidad"},{name:"Mostaza",amount:1,unit:"cda"},{name:"Pimentón, sal, pimienta",amount:1,unit:"c/n"}],
   instructions:"Marinar cerdo con aceite, ajo, limón, mostaza y pimentón 30 min. Hornear 30 min a 180°C. Agregar batatas en cubos y manzanas en gajos. Cocinar 30-40 min más dando vuelta la carne.",
   mealPrepTips:["Marinar el cerdo la noche del martes para el miércoles","Si sobra: desmenuzar y hacer tacos","Congela en porciones hasta 3 meses"]},
  {id:306,name:"Pasta con Pesto de Albahaca",category:"Pastas",time:20,servings:2,custom:false,favorite:true,emoji:"🍝",tags:["pasta","pesto","albahaca","vegano","rapido"],
   ingredients:[{name:"Spaghetti",amount:500,unit:"g"},{name:"Albahaca fresca",amount:50,unit:"g"},{name:"Aceite de oliva",amount:4,unit:"cdas"},{name:"Nueces o piñones",amount:20,unit:"g"},{name:"Queso parmesano",amount:2,unit:"cdas"},{name:"Ajo",amount:2,unit:"dientes"},{name:"Sal",amount:1,unit:"c/n"}],
   instructions:"Procesar albahaca, nueces, ajo, parmesano y aceite hasta obtener pesto. Hervir pasta. Mezclar con el pesto. Servir.",
   mealPrepTips:["El pesto dura en un frasco tapado 5 días en heladera","Congelar el pesto en cubetera de hielo: porciones listas","Hacé doble cantidad de pesto para tener durante la semana"]},
  {id:307,name:"Quinoa con Vegetales y Huevo Poché",category:"Vegetariano",time:35,servings:2,custom:false,favorite:false,emoji:"🥗",tags:["quinoa","bowl","saludable","huevo"],
   ingredients:[{name:"Quinoa",amount:150,unit:"g"},{name:"Zapallo o batata",amount:325,unit:"g"},{name:"Zucchini",amount:1,unit:"mediano"},{name:"Morrón",amount:1,unit:"unidad"},{name:"Cebolla morada",amount:0.5,unit:"unidad"},{name:"Huevos",amount:4,unit:"unidades"},{name:"Tahini",amount:2,unit:"cdas"},{name:"Limón",amount:2,unit:"cdas"},{name:"Aceite de oliva, sal",amount:1,unit:"c/n"}],
   instructions:"Hornear vegetales con aceite y especias 25 min a 220°C. Enjuagar y hervir quinoa 12-15 min tapada. Preparar aderezo de tahini, limón, ajo y agua. Hervir huevos 3 min para poché. Armar bowl.",
   mealPrepTips:["Preparar aderezo tahini y guardar en frasco","Hervir la quinoa el domingo: dura toda la semana","Cocinar los huevos poché el mismo día para que queden bien"]},
  {id:308,name:"Pescado a la Plancha con Boniato al Romero",category:"Pescado",time:35,servings:2,custom:false,favorite:false,emoji:"🐟",tags:["pescado","boniato","romero","plancha"],
   ingredients:[{name:"Pescado (pez pollo, merluza)",amount:350,unit:"g"},{name:"Boniato",amount:1,unit:"unidad"},{name:"Zanahoria",amount:1,unit:"unidad"},{name:"Cebolla",amount:1,unit:"unidad"},{name:"Ajo",amount:1,unit:"diente"},{name:"Limón",amount:0.5,unit:"unidad"},{name:"Romero",amount:1,unit:"c/n"},{name:"Aceite, sal, pimienta",amount:1,unit:"c/n"}],
   instructions:"Cortar y hornear boniatos, zanahorias y cebolla con aceite, sal y romero hasta dorados. Cocinar el pescado en sartén con ajo y limón al final, vuelta y vuelta hasta dorado exterior y blanco interior.",
   mealPrepTips:["Hornear los boniatos y las verduras primero; el pescado se hace último","Las verduras se pueden hornear con anticipación","Cocinar el pescado siempre al momento"]},
  {id:309,name:"Burger de Carne con Papas Rústicas",category:"Carnes",time:30,servings:2,custom:false,favorite:false,emoji:"🥩",tags:["hamburguesa","carne","papas","clasico"],
   ingredients:[{name:"Carne picada",amount:500,unit:"g"},{name:"Chorizo crudo",amount:0.5,unit:"unidad"},{name:"Cebollita de verdeo",amount:1,unit:"unidad"},{name:"Ajo",amount:1,unit:"diente"},{name:"Pimentón, perejil, sal",amount:1,unit:"c/n"},{name:"Papas",amount:2,unit:"grandes"},{name:"Rúcula, tomate cherry, paltA",amount:1,unit:"c/n"}],
   instructions:"Mezclar carne con relleno de chorizo, cebolla, ajo y condimentos. Formar hamburguesas. Hornear papas en gajos con aceite. Cocinar hamburguesas en sartén u horno. Armar ensalada.",
   mealPrepTips:["Formar hamburguesas el domingo y congelar crudas con separadores","Van directo del freezer a la sartén sin descongelar","Hacer 8-10 de una vez: tenés para varias semanas"]},
  {id:310,name:"Canelones Gratinados de Espinaca y Ricota",category:"Pastas",time:50,servings:2,custom:false,favorite:false,emoji:"🍝",tags:["canelones","espinaca","ricota","gratinado"],
   ingredients:[{name:"Huevos",amount:1,unit:"unidad"},{name:"Harina",amount:1,unit:"taza"},{name:"Leche",amount:1,unit:"taza"},{name:"Espinaca",amount:200,unit:"g"},{name:"Ricota",amount:200,unit:"g"},{name:"Champignones",amount:150,unit:"g"},{name:"Cebolla",amount:1,unit:"unidad"},{name:"Queso rallado",amount:2,unit:"cdas"},{name:"Salsa de tomate",amount:1,unit:"taza"},{name:"Crema de leche",amount:3,unit:"cdas"},{name:"Queso para gratinar",amount:65,unit:"g"}],
   instructions:"Hacer panqueques finitos. Saltear cebolla, champignones y espinaca hasta que no quede líquido. Mezclar con ricota, queso y condimentos. Rellenar panqueques y enrollar. Cubrir con salsa rosa. Gratinar 20-25 min a 180°C.",
   mealPrepTips:["Hacer panqueques el domingo y apilar tapados","Preparar el relleno también el domingo","Armar canelones y congelar sin cocinar: van directo del freezer al horno"]},
  // SEMANA 4
  {id:401,name:"Tarta Mix de Vegetales y Queso",category:"Vegetariano",time:45,servings:2,custom:false,favorite:false,emoji:"🥧",tags:["tarta","vegetales","queso","colorida"],
   ingredients:[{name:"Harina integral",amount:240,unit:"g"},{name:"Aceite de oliva",amount:60,unit:"ml"},{name:"Zanahoria",amount:1,unit:"unidad"},{name:"Morrón rojo",amount:1,unit:"unidad"},{name:"Cebolla morada",amount:1,unit:"unidad"},{name:"Zapallitos",amount:2.5,unit:"unidades"},{name:"Huevos",amount:4,unit:"unidades"},{name:"Queso mozzarella",amount:150,unit:"g"},{name:"Queso parmesano",amount:50,unit:"g"}],
   instructions:"Hacer masa integral con harina, aceite y agua. Blanquear 5 min. Saltear verduras. Batir huevos, mezclar con verduras y queso cremoso. Volcar en masa, parmesano arriba, hornear a fuego medio hasta firme.",
   mealPrepTips:["Hacer la masa y blanquearla el domingo","Saltear las verduras y guardar en tupper","El lunes sólo mezclás, rellená y hornéas"]},
  {id:402,name:"Omelette de Queso y Champignon",category:"Otro",time:15,servings:2,custom:false,favorite:false,emoji:"🥚",tags:["omelette","champignon","queso","rapido"],
   ingredients:[{name:"Huevos",amount:6,unit:"unidades"},{name:"Cebolla",amount:1,unit:"mediana"},{name:"Champignones",amount:150,unit:"g"},{name:"Queso",amount:90,unit:"g"},{name:"Rúcula",amount:2,unit:"puñados"},{name:"Tomate",amount:1,unit:"grande"},{name:"Zanahoria",amount:1,unit:"unidad"},{name:"Sal, pimienta, nuez moscada",amount:1,unit:"c/n"}],
   instructions:"Saltear cebolla y champignones. Reservar. Batir 3 huevos por omelette con sal. Volcar en sartén caliente. Cuando coagule agregar relleno y doblar. Servir con ensalada.",
   mealPrepTips:["Saltear cebolla y champignones el domingo y guardar","El lunes a la noche el omelette se resuelve en 2 minutos","Lavar y secar la rúcula con anticipación"]},
  {id:403,name:"Carne al Horno con Espárragos y Verduras",category:"Carnes",time:60,servings:3,custom:false,favorite:false,emoji:"🥩",tags:["carne","horno","esparragos","coliflor"],
   ingredients:[{name:"Carne para horno",amount:600,unit:"g"},{name:"Espárragos",amount:1,unit:"atado"},{name:"Repollitos de Bruselas",amount:200,unit:"g"},{name:"Coliflor",amount:0.5,unit:"unidad"},{name:"Ajo",amount:2,unit:"dientes"},{name:"Limón",amount:0.5,unit:"unidad"},{name:"Pimentón, romero, sal, pimienta",amount:1,unit:"c/n"},{name:"Aceite de oliva",amount:3,unit:"cdas"}],
   instructions:"Marinar carne con aceite, ajo, limón y especias. Hornear 25-30 min a 190°C. Agregar verduras alrededor y volver al horno 25-30 min más hasta dorar.",
   mealPrepTips:["Marinar la carne el domingo a la noche","Lavar y cortar verduras el domingo","El martes va todo directo a la fuente y al horno"]},
  {id:404,name:"Ñoquis de Calabaza con Salsa Rosa",category:"Pastas",time:45,servings:2,custom:false,favorite:false,emoji:"🍝",tags:["ñoquis","calabaza","salsa rosa","pasta"],
   ingredients:[{name:"Calabaza",amount:500,unit:"g"},{name:"Huevo",amount:1,unit:"unidad"},{name:"Harina",amount:0.6,unit:"taza"},{name:"Queso rallado",amount:2,unit:"cdas"},{name:"Salsa de tomate",amount:1,unit:"taza"},{name:"Crema de leche",amount:1,unit:"chorrito"},{name:"Sal, pimienta, nuez moscada",amount:1,unit:"c/n"}],
   instructions:"Hornear calabaza en cubos hasta tierna. Hacer puré y enfriar. Mezclar con huevo, queso, sal y harina de a poco hasta masa suave. Formar ñoquis y hervir hasta que suban. Calentar salsa con crema. Mezclar y servir.",
   mealPrepTips:["El puré frío pide menos harina: hacerlo el día anterior","Ñoquis formados se congelan crudos: directo del freezer al agua hirviendo","Asar toda la calabaza junta: parte para ñoquis, parte para rellena"]},
  {id:405,name:"Pastel de Carne y Papa",category:"Carnes",time:60,servings:3,custom:false,favorite:true,emoji:"🥘",tags:["pastel","carne","papa","pure","clasico"],
   ingredients:[{name:"Carne en cubos o picada",amount:400,unit:"g"},{name:"Cebolla",amount:1,unit:"unidad"},{name:"Zanahoria",amount:1,unit:"unidad"},{name:"Ajo",amount:1,unit:"diente"},{name:"Morrón",amount:0.5,unit:"unidad"},{name:"Caldo",amount:0.5,unit:"taza"},{name:"Papas",amount:3,unit:"medianas"},{name:"Manteca",amount:1,unit:"cda"},{name:"Leche",amount:3,unit:"cdas"},{name:"Pimentón, sal, pimienta",amount:1,unit:"c/n"},{name:"Huevo duro y aceitunas (opcional)",amount:1,unit:"c/n"}],
   instructions:"Sellar carne, agregar verduras picadas y caldo. Cocinar a fuego bajo 30-40 min. Desmenuzar. Hervir papas y hacer puré. Armar en fuente con carne abajo y puré arriba. Hornear 20-25 min a 180°C.",
   mealPrepTips:["Hacer el guisado de carne el domingo y guardar en heladera","El miércoles sólo armás capas y gratinás","Congela perfecto en porciones hasta 3 meses"]},
  {id:406,name:"Calabaza Rellena al Horno",category:"Vegetariano",time:55,servings:2,custom:false,favorite:false,emoji:"🫕",tags:["calabaza","rellena","pollo","gratinado"],
   ingredients:[{name:"Calabaza redonda grande",amount:1,unit:"unidad"},{name:"Pechuga de pollo",amount:1,unit:"unidad"},{name:"Cebolla",amount:1,unit:"unidad"},{name:"Choclo en grano",amount:1,unit:"lata"},{name:"Champignones",amount:250,unit:"g"},{name:"Queso cremoso",amount:200,unit:"g"},{name:"Queso parmesano",amount:100,unit:"g"},{name:"Sal, pimienta, aceite",amount:1,unit:"c/n"}],
   instructions:"Hornear calabaza abierta al medio con aceite, sal y pimienta hasta tierna. Caramelizar cebolla 20-25 min. Saltear pollo en cubos. Mezclar calabaza interior, cebolla, champignones, choclo, pollo y quesos. Rellenar la cáscara, gratinar.",
   mealPrepTips:["Saltear pollo y caramelizar cebolla el domingo","El miércoles sólo mezclás con quesos y al horno","Congela armada y cocida hasta 2 meses"]},
  {id:407,name:"Risotto Cremoso de Remolacha",category:"Pastas",time:35,servings:2,custom:false,favorite:false,emoji:"🍚",tags:["risotto","remolacha","feta","cremoso","especial"],
   ingredients:[{name:"Arroz carnaroli",amount:160,unit:"g"},{name:"Remolacha cocida",amount:200,unit:"g"},{name:"Caldo de verduras caliente",amount:750,unit:"ml"},{name:"Cebolla chica",amount:1,unit:"unidad"},{name:"Ajo",amount:1,unit:"diente"},{name:"Vino blanco",amount:80,unit:"ml"},{name:"Manteca fría",amount:25,unit:"g"},{name:"Queso de cabra o feta",amount:80,unit:"g"},{name:"Queso rallado",amount:30,unit:"g"}],
   instructions:"Procesar remolacha cocida en puré. Saltear cebolla y ajo, nacarar arroz. Desglasar con vino. Agregar caldo de a cucharones revolviendo 20 min. A los 10 min sumar puré de remolacha. Mantecar y agregar quesos fuera del fuego.",
   mealPrepTips:["Hervir remolachas el domingo y procesarlas: el jueves ganás mucho tiempo","El risotto se cocina al momento, pero con el puré listo va mucho más rápido","Si sobra: hacer croquetas empanadas al horno"]},
  {id:408,name:"Pescado con Milhojas de Papa",category:"Pescado",time:45,servings:2,custom:false,favorite:false,emoji:"🐟",tags:["pescado","papa","gratinado","crema"],
   ingredients:[{name:"Filets de trucha o merluza",amount:4,unit:"unidades"},{name:"Papas",amount:4,unit:"unidades"},{name:"Crema de leche",amount:500,unit:"ml"},{name:"Queso cremoso",amount:100,unit:"g"},{name:"Queso rallado",amount:50,unit:"g"},{name:"Manteca",amount:1,unit:"nube"},{name:"Sal, pimienta, nuez moscada",amount:1,unit:"c/n"}],
   instructions:"Pelar y cortar papas en rodajas finas. Armar en fuente intercalando capas de papa, queso rallado y crema, condimentando cada capa. Hornear 30 min a fuego medio. Al terminar cocinar el pescado vuelta y vuelta en sartén con aceite. Servir junto.",
   mealPrepTips:["El milhojas se hace el mismo jueves (la papa se oxida si se corta antes)","El pescado siempre al momento, tarda 5 min","Armar el milhojas con anticipación y refrigerar crudo hasta 6 hs antes de hornear"]},
  {id:409,name:"Cerdo Barbacoa con Papas Rústicas",category:"Carnes",time:35,servings:2,custom:false,favorite:false,emoji:"🥩",tags:["cerdo","barbacoa","papas","rusticas"],
   ingredients:[{name:"Bife de cerdo o costeletas",amount:480,unit:"g"},{name:"Papas",amount:2,unit:"unidades"},{name:"Ketchup",amount:120,unit:"g"},{name:"Mostaza",amount:1,unit:"cda"},{name:"Vinagre de manzana",amount:1,unit:"cda"},{name:"Miel o azúcar mascabo",amount:1,unit:"cda"},{name:"Ajo",amount:1,unit:"diente"},{name:"Pimentón ahumado",amount:0.5,unit:"cdita"}],
   instructions:"Hornear papas en rodajas o cuñas con aceite y condimentos 20-25 min a 200°C. Preparar salsa barbacoa en cacerola pequeña cocinando todos los ingredientes 8-10 min a fuego bajo. Sellar cerdo 3-4 min por lado. Pincelar con salsa y cocinar 5-8 min más glaseando.",
   mealPrepTips:["Hacer la salsa barbacoa el domingo y guardar en frasco","Se puede marinar el cerdo con la salsa la noche anterior","Si sobra cerdo: sándwich o tacos al día siguiente"]},
  {id:410,name:"Bowl de Arroz Integral con Huevo y Verduras",category:"Vegetariano",time:25,servings:2,custom:false,favorite:false,emoji:"🥗",tags:["bowl","arroz","huevo","saludable","rapido"],
   ingredients:[{name:"Arroz integral",amount:1,unit:"taza"},{name:"Zanahoria",amount:1,unit:"unidad"},{name:"Morrón",amount:0.5,unit:"unidad"},{name:"Zucchini",amount:1,unit:"unidad"},{name:"Cebolla",amount:0.5,unit:"unidad"},{name:"Ajo",amount:1,unit:"diente"},{name:"Huevos",amount:4,unit:"unidades"},{name:"Palta",amount:1,unit:"unidad"},{name:"Semillas de sésamo (opcional)",amount:1,unit:"c/n"}],
   instructions:"Lavar y hervir arroz. Cortar y saltear verduras hasta tiernas. Hervir huevos 3 min para poché o hacer revueltos. Armar bowl con arroz, verduras, huevos, palta y semillas.",
   mealPrepTips:["Hervir el arroz integral el miércoles o jueves: dura toda la semana","El bowl se arma en 5 minutos si tenés el arroz listo","Condimentar con soja, aceite de oliva o lo que tengas"]},
  // RECETAS ORIGINALES DE LA APP
  {id:1,name:"Avena con Frutas",category:"Desayuno",time:10,servings:1,custom:false,favorite:false,emoji:"🥣",tags:["desayuno","saludable","rapido"],
   ingredients:[{name:"Avena arrollada",amount:80,unit:"g"},{name:"Leche",amount:200,unit:"ml"},{name:"Banana",amount:1,unit:"unidad"},{name:"Frutillas",amount:100,unit:"g"},{name:"Miel",amount:1,unit:"cdita"}],
   instructions:"Cocinar la avena con la leche a fuego medio 3-4 min. Servir con banana en rodajas, frutillas y miel.",
   mealPrepTips:["Overnight oats: avena + leche en frasco, dejar en heladera","Preparar 5 frascos el domingo para toda la semana","Cortar las frutas la noche anterior y guardar tapadas"]},
  {id:2,name:"Wok de Vegetales con Fideos de Arroz",category:"Vegetariano",time:20,servings:2,custom:false,favorite:false,emoji:"🍜",tags:["vegetariano","rapido","wok"],
   ingredients:[{name:"Fideos de arroz",amount:200,unit:"g"},{name:"Morrón",amount:1,unit:"unidad"},{name:"Zanahoria",amount:1,unit:"unidad"},{name:"Zucchini",amount:1,unit:"unidad"},{name:"Brotes de soja",amount:1,unit:"taza"},{name:"Salsa de soja",amount:3,unit:"cdas"},{name:"Jengibre",amount:1,unit:"cdita"},{name:"Aceite de sésamo",amount:1,unit:"cda"}],
   instructions:"Cortar verduras en juliana. Saltear a fuego muy alto 5 min. Agregar fideos remojados y salsa de soja. Mezclar rápido y servir.",
   mealPrepTips:["Cortar todas las verduras el domingo","Los fideos de arroz se remojan en 5 min","Hacé doble de verduras y usá la mitad para otro plato"]},
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────
let _nextId=500;
const newId=()=>++_nextId;
const fmt=(n)=>{const r=Math.round(n*100)/100;return r===Math.floor(r)?String(r):String(r);};
const scale=(amount,base,target)=>{if(!target||target===base)return amount;return Math.round((amount/base*target)*100)/100;};

// ─── MEAL PREP ENGINE ────────────────────────────────────────────────────────
function buildMealPrep(menu,recipes){
  const assigned=[];
  Object.entries(menu).forEach(([day,meals])=>{
    Object.entries(meals).forEach(([meal,slot])=>{
      if(!slot?.recipeId)return;
      const r=recipes.find(x=>x.id===slot.recipeId);
      if(r)assigned.push({day,meal,recipe:r,diners:slot.diners||r.servings});
    });
  });
  if(!assigned.length)return null;
  const byRecipe={};
  assigned.forEach(a=>{if(!byRecipe[a.recipe.id])byRecipe[a.recipe.id]={recipe:a.recipe,slots:[]};byRecipe[a.recipe.id].slots.push(a);});
  const uniqueRecipes=Object.values(byRecipe);
  const withTips=uniqueRecipes.filter(r=>r.recipe.mealPrepTips?.length>0);
  const basic={label:"Mínimo Viable",time:"15–20 min",icon:"🌱",color:C.green,colorLight:C.greenLight,
    description:"Solo lo urgente. Si estás agotad@, hacé esto y salvás parte de la semana.",
    tasks:[...withTips.slice(0,2).map(r=>({title:r.recipe.name,emoji:r.recipe.emoji,steps:[r.recipe.mealPrepTips[0]],time:Math.round(r.recipe.time*0.3)+" min"})),
      {title:"Picar verduras base",emoji:"🔪",steps:["Cortá cebolla, ajo y las verduras más usadas esta semana","Guardá en tuppers herméticos en la heladera"],time:"15 min"}]};
  const medio={label:"Modo Estándar",time:"45–60 min",icon:"⚡",color:C.accent,colorLight:C.accentLight,
    description:"Para organizarte con ventaja y ganar tiempo real en la semana.",
    tasks:[...withTips.slice(0,Math.min(4,withTips.length)).map(r=>({title:r.recipe.name,emoji:r.recipe.emoji,steps:r.recipe.mealPrepTips.slice(0,2),time:Math.round(r.recipe.time*0.6)+" min"})),
      {title:"Bases de cereales",emoji:"🍚",steps:["Hervir arroz integral o quinoa en cantidad","Dura toda la semana en heladera"],time:"20 min"},
      {title:"Lavar hojas verdes",emoji:"🥬",steps:["Lavá y secá bien todas las hojas verdes","Guardá en tupper con papel absorbente: duran más"],time:"5 min"}]};
  const completo={label:"Modo Pro",time:"90+ min",icon:"🏆",color:C.purple,colorLight:C.purpleLight,
    description:"Para las semanas donde tenés el entusiasmo a tope y querés paz mental absoluta.",
    tasks:[...uniqueRecipes.map(r=>({title:r.recipe.name,emoji:r.recipe.emoji,steps:r.recipe.mealPrepTips||["Prepará con anticipación y guardá en porciones"],time:r.recipe.time+" min"})),
      {title:"Organización de recipientes",emoji:"📦",steps:["Etiquetá cada recipiente con el día y la comida","Organizá la heladera por día: adelante = hoy","Congelá lo que no usarás antes del jueves"],time:"15 min"}]};
  return{basic,medio,completo,totalMeals:assigned.length,uniqueCount:uniqueRecipes.length};
}

// ─── CSS ──────────────────────────────────────────────────────────────────────
const GS=`
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Lato:wght@300;400;700&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}body{background:${C.bg};}
  input,textarea,select{outline:none;}button{font-family:${FB};}
  ::-webkit-scrollbar{width:4px;}::-webkit-scrollbar-thumb{background:${C.border};border-radius:4px;}
  @keyframes slideUp{from{transform:translateY(28px);opacity:0}to{transform:translateY(0);opacity:1}}
  @keyframes fadeIn{from{opacity:0}to{opacity:1}}
  @keyframes toastIn{from{opacity:0;transform:translateX(-50%) translateY(-10px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}
`;

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App(){
  const[tab,setTab]=useState("home");
  const[recipes,setRecipes]=useState(CS_RECIPES);
  const[menu,setMenu]=useState({});
  const[checkedItems,setCheckedItems]=useState({});
  const[shoppingList,setShoppingList]=useState([]);
  const[toast,setToast]=useState(null);
  const[modal,setModal]=useState(null);
  const[modalData,setModalData]=useState(null);
  const[pickerCtx,setPickerCtx]=useState(null);
  const showToast=useCallback((msg,type="ok")=>{setToast({msg,type});setTimeout(()=>setToast(null),3000);},[]);
  const openRecipe=(r)=>{setModalData(r);setModal("recipe");};
  const openPicker=(day,meal)=>{setPickerCtx({day,meal});setModal("picker");};
  const assignRecipe=(recipeId,diners)=>{setMenu(p=>({...p,[pickerCtx.day]:{...(p[pickerCtx.day]||{}),[pickerCtx.meal]:{recipeId,diners}}}));setModal(null);showToast("Receta asignada ✓");};
  const updateDiners=(day,meal,diners)=>{setMenu(p=>({...p,[day]:{...(p[day]||{}),[meal]:{...(p[day]?.[meal]||{}),diners}}}));};
  const removeFromMenu=(day,meal)=>{setMenu(p=>{const d={...(p[day]||{})};delete d[meal];return{...p,[day]:d};});};
  const generateShopping=()=>{
    const map={};
    Object.values(menu).forEach(dayMeals=>{Object.values(dayMeals).forEach(slot=>{
      if(!slot?.recipeId)return;
      const r=recipes.find(x=>x.id===slot.recipeId);if(!r)return;
      const d=slot.diners||r.servings;
      r.ingredients.forEach(ing=>{const k=ing.name.toLowerCase().trim();const sc=scale(ing.amount,r.servings,d);
        if(map[k]){map[k].total+=sc;map[k].count++;}else map[k]={name:ing.name,total:sc,unit:ing.unit,count:1};
      });
    });});
    setShoppingList(Object.values(map));setCheckedItems({});setTab("shopping");showToast("Lista generada ✓");
  };
  const saveRecipe=(data)=>{
    if(data.id&&recipes.find(r=>r.id===data.id)){setRecipes(p=>p.map(r=>r.id===data.id?data:r));showToast("Receta actualizada ✓");}
    else{setRecipes(p=>[...p,{...data,id:newId(),custom:true,favorite:false}]);showToast("Receta guardada ✓");}
    setModal(null);
  };
  const deleteRecipe=(id)=>{setRecipes(p=>p.filter(r=>r.id!==id));const m=JSON.parse(JSON.stringify(menu));Object.keys(m).forEach(day=>Object.keys(m[day]).forEach(meal=>{if(m[day][meal]?.recipeId===id)delete m[day][meal];}));setMenu(m);setModal(null);showToast("Receta eliminada");};
  const toggleFav=(id)=>setRecipes(p=>p.map(r=>r.id===id?{...r,favorite:!r.favorite}:r));
  const menuCount=Object.values(menu).reduce((a,d)=>a+Object.values(d).filter(s=>s?.recipeId).length,0);
  const mealPrepData=buildMealPrep(menu,recipes);
  return(
    <div style={{minHeight:"100vh",background:C.bg,fontFamily:FB,color:C.dark,paddingBottom:72}}>
      <style>{GS}</style>
      {toast&&<div style={{position:"fixed",top:18,left:"50%",transform:"translateX(-50%)",background:toast.type==="ok"?C.green:C.red,color:"#fff",padding:"10px 22px",borderRadius:30,fontSize:13,fontWeight:700,zIndex:9999,whiteSpace:"nowrap",boxShadow:"0 4px 20px rgba(0,0,0,.25)",animation:"toastIn .25s ease"}}>{toast.msg}</div>}
      <header style={{background:C.dark,padding:"16px 20px 14px",position:"sticky",top:0,zIndex:100}}>
        <div style={{color:C.accent,fontSize:10,letterSpacing:3,textTransform:"uppercase",fontWeight:700,marginBottom:2}}>Mi Cocina Personal</div>
        <div style={{fontFamily:FD,color:"#fff",fontSize:24,fontWeight:700,letterSpacing:-0.5}}>Recetario · Comé Simple</div>
      </header>
      {tab==="home"&&<HomeView setTab={setTab} menuCount={menuCount} recipes={recipes} setModal={setModal} setModalData={setModalData} openRecipe={openRecipe} mealPrepData={mealPrepData}/>}
      {tab==="recipes"&&<RecipesView recipes={recipes} openRecipe={openRecipe} setModal={setModal} setModalData={setModalData} toggleFav={toggleFav}/>}
      {tab==="menu"&&<MenuView menu={menu} recipes={recipes} openPicker={openPicker} removeFromMenu={removeFromMenu} updateDiners={updateDiners} generateShopping={generateShopping} mealPrepData={mealPrepData} setTab={setTab}/>}
      {tab==="shopping"&&<ShoppingView shoppingList={shoppingList} checkedItems={checkedItems} setCheckedItems={setCheckedItems} generateShopping={generateShopping} menuCount={menuCount}/>}
      {tab==="mealprep"&&<MealPrepView mealPrepData={mealPrepData} setTab={setTab}/>}
      {modal==="recipe"&&<RecipeModal recipe={modalData} onClose={()=>setModal(null)} onDelete={deleteRecipe} onEdit={()=>setModal("newRecipe")} onFav={toggleFav}/>}
      {modal==="newRecipe"&&<NewRecipeModal initial={modalData} onSave={saveRecipe} onClose={()=>setModal(null)}/>}
      {modal==="picker"&&<PickerModal recipes={recipes} ctx={pickerCtx} onAssign={assignRecipe} onClose={()=>setModal(null)}/>}
      {modal==="import"&&<ImportModal onAdd={r=>{setRecipes(p=>[...p,{...r,id:newId(),custom:true,favorite:false,mealPrepTips:[]}]);setModal(null);showToast("Receta importada ✓");}} onClose={()=>setModal(null)} showToast={showToast}/>}
      {modal==="suggest"&&<SuggestModal recipes={recipes} onClose={()=>setModal(null)} onView={openRecipe}/>}
      <nav style={{position:"fixed",bottom:0,left:0,right:0,background:C.dark,display:"flex",zIndex:200}}>
        {[{id:"home",label:"Inicio",icon:"⌂"},{id:"recipes",label:"Recetas",icon:"◎"},{id:"menu",label:"Menú",icon:"▦"},{id:"mealprep",label:"Meal Prep",icon:"🥡"},{id:"shopping",label:"Compras",icon:"⊕"}].map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{flex:1,background:"none",border:"none",cursor:"pointer",padding:"10px 0 13px",display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
            <span style={{fontSize:t.id==="mealprep"?18:20,color:tab===t.id?C.accent:C.muted,transition:"color .2s"}}>{t.icon}</span>
            <span style={{fontSize:9,letterSpacing:.5,textTransform:"uppercase",color:tab===t.id?C.accent:C.muted,fontWeight:tab===t.id?700:400}}>{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

// ─── HOME ─────────────────────────────────────────────────────────────────────
function HomeView({setTab,menuCount,recipes,setModal,setModalData,openRecipe,mealPrepData}){
  const favs=recipes.filter(r=>r.favorite);
  const csCount=recipes.filter(r=>!r.custom).length;
  const customCount=recipes.filter(r=>r.custom).length;
  const cards=[
    {icon:"📖",label:"Mis Recetas",sub:`${csCount} de Comé Simple + ${customCount} propias`,color:C.accent,tab:"recipes"},
    {icon:"📅",label:"Menú Semanal",sub:`${menuCount} comidas planeadas`,color:C.green,tab:"menu"},
    {icon:"🥡",label:"Meal Prep",sub:mealPrepData?"Plan listo →":"Planificá el menú primero",color:C.purple,tab:"mealprep"},
    {icon:"🛒",label:"Lista de Compras",sub:"Ajustada por comensales",color:C.brown,tab:"shopping"},
    {icon:"🔗",label:"Importar URL",sub:"Receta desde la web con IA",color:C.teal,action:"import"},
    {icon:"💡",label:"Sugerir Recetas",sub:"Con lo que tengo en casa",color:C.red,action:"suggest"},
    {icon:"✍️",label:"Nueva Receta",sub:"Crear receta propia",color:"#6B4A9E",action:"newRecipe"},
  ];
  return(
    <div style={{padding:"20px 16px"}}>
      <div style={{marginBottom:18}}>
        <h2 style={{fontFamily:FD,fontSize:22,fontWeight:600,marginBottom:4}}>¡Bienvenido!</h2>
        <p style={{color:C.muted,fontSize:13}}>4 semanas de Comé Simple · Otoño/Invierno 2026</p>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:11,marginBottom:20}}>
        {cards.map(c=>(
          <Tap key={c.label} onClick={()=>c.tab?setTab(c.tab):setModal(c.action)} style={{background:C.card,borderRadius:16,padding:"15px 13px",textAlign:"left",borderTop:`3px solid ${c.color}`,border:`1px solid ${C.border}`,borderTopWidth:3,borderTopColor:c.color}}>
            <div style={{fontSize:24,marginBottom:7}}>{c.icon}</div>
            <div style={{fontWeight:700,fontSize:13,color:C.dark,marginBottom:2,lineHeight:1.2}}>{c.label}</div>
            <div style={{fontSize:11,color:C.muted,lineHeight:1.4}}>{c.sub}</div>
          </Tap>
        ))}
      </div>
      {mealPrepData&&(
        <Tap onClick={()=>setTab("mealprep")} style={{background:C.purpleLight,borderRadius:16,padding:"14px",border:`1.5px solid #C4B0E8`,marginBottom:18,display:"flex",alignItems:"center",gap:12}}>
          <span style={{fontSize:32}}>🥡</span>
          <div><div style={{fontWeight:700,fontSize:14,color:C.dark,marginBottom:2}}>¡Tenés un plan de Meal Prep listo!</div>
          <div style={{fontSize:12,color:"#6B4A9E"}}>{mealPrepData.totalMeals} comidas · 3 niveles de energía → Ver →</div></div>
        </Tap>
      )}
      {favs.length>0&&(
        <div>
          <div style={{fontFamily:FD,fontSize:17,fontWeight:600,marginBottom:10}}>⭐ Favoritas</div>
          {favs.slice(0,3).map(r=>(
            <Tap key={r.id} onClick={()=>openRecipe(r)} style={{background:C.goldLight,borderRadius:12,padding:"12px 14px",display:"flex",alignItems:"center",gap:12,border:`1px solid #E8D4A0`,marginBottom:8}}>
              <span style={{fontSize:26}}>{r.emoji}</span>
              <div><div style={{fontWeight:700,fontSize:13}}>{r.name}</div><div style={{fontSize:11,color:C.muted}}>{r.category} · {r.time} min</div></div>
            </Tap>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── RECIPES VIEW ──────────────────────────────────────────────────────────────
function RecipesView({recipes,openRecipe,setModal,setModalData,toggleFav}){
  const[search,setSearch]=useState("");
  const[cat,setCat]=useState("Todas");
  const[onlyFavs,setOnlyFavs]=useState(false);
  const[onlyCustom,setOnlyCustom]=useState(false);
  const filtered=recipes.filter(r=>(cat==="Todas"||r.category===cat)&&(!onlyFavs||r.favorite)&&(!onlyCustom||r.custom)&&(r.name.toLowerCase().includes(search.toLowerCase())||r.tags?.some(t=>t.includes(search.toLowerCase()))));
  return(
    <div style={{padding:16}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
        <h2 style={{fontFamily:FD,fontSize:22,fontWeight:600}}>Recetas <span style={{fontSize:14,color:C.muted,fontWeight:400}}>({filtered.length})</span></h2>
        <div style={{display:"flex",gap:7}}>
          <button onClick={()=>setOnlyFavs(p=>!p)} style={{background:onlyFavs?C.gold:C.card,border:`1.5px solid ${onlyFavs?C.gold:C.border}`,borderRadius:20,padding:"5px 11px",fontSize:12,cursor:"pointer",color:onlyFavs?"#fff":C.muted,fontWeight:700}}>⭐</button>
          <button onClick={()=>{setModalData(null);setModal("newRecipe");}} style={{background:C.accent,color:"#fff",border:"none",borderRadius:20,padding:"5px 13px",fontSize:12,cursor:"pointer",fontWeight:700}}>+ Nueva</button>
          <button onClick={()=>setModal("import")} style={{background:C.teal,color:"#fff",border:"none",borderRadius:20,padding:"5px 11px",fontSize:12,cursor:"pointer",fontWeight:700}}>🔗</button>
        </div>
      </div>
      <div style={{position:"relative",marginBottom:10}}>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar por nombre o etiqueta…" style={{width:"100%",padding:"10px 14px 10px 32px",borderRadius:10,border:`1.5px solid ${C.border}`,fontSize:14,background:C.card,color:C.dark,fontFamily:FB}}/>
        <span style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",color:C.muted}}>🔍</span>
      </div>
      <div style={{display:"flex",gap:6,overflowX:"auto",marginBottom:12,paddingBottom:3}}>
        {["Todas",...CATS].map(c=>(
          <button key={c} onClick={()=>setCat(c)} style={{background:cat===c?C.dark:C.card,color:cat===c?"#fff":C.muted,border:`1.5px solid ${cat===c?C.dark:C.border}`,borderRadius:20,padding:"4px 12px",fontSize:11,cursor:"pointer",whiteSpace:"nowrap",fontWeight:700}}>{c}</button>
        ))}
      </div>
      <div style={{display:"flex",gap:8,marginBottom:14}}>
        <button onClick={()=>setOnlyCustom(p=>!p)} style={{background:onlyCustom?C.accentLight:C.card,border:`1.5px solid ${onlyCustom?C.accent:C.border}`,borderRadius:20,padding:"4px 14px",fontSize:11,cursor:"pointer",color:onlyCustom?C.accent:C.muted,fontWeight:700}}>✍️ Solo mis recetas</button>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:9}}>
        {filtered.map(r=>(
          <div key={r.id} style={{background:C.card,borderRadius:14,border:`1px solid ${C.border}`,display:"flex",alignItems:"center",gap:12,padding:13}}>
            <Tap onClick={()=>openRecipe(r)} style={{display:"flex",alignItems:"center",gap:12,flex:1,textAlign:"left"}}>
              <div style={{width:46,height:46,background:C.accentLight,borderRadius:11,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,flexShrink:0}}>{r.emoji}</div>
              <div style={{flex:1}}>
                <div style={{fontWeight:700,fontSize:14,marginBottom:2}}>{r.name}</div>
                <div style={{fontSize:11,color:C.muted}}>{r.category} · ⏱ {r.time} min · 👥 {r.servings} porc.</div>
                <div style={{display:"flex",gap:5,marginTop:3,flexWrap:"wrap"}}>
                  {r.custom&&<span style={{background:C.accentLight,color:C.accent,fontSize:9,borderRadius:6,padding:"1px 6px",fontWeight:700}}>PROPIA</span>}
                  {r.mealPrepTips?.length>0&&<span style={{background:C.purpleLight,color:C.purple,fontSize:9,borderRadius:6,padding:"1px 6px",fontWeight:700}}>🥡 TIPS</span>}
                </div>
              </div>
            </Tap>
            <button onClick={()=>toggleFav(r.id)} style={{background:"none",border:"none",fontSize:18,cursor:"pointer",opacity:r.favorite?1:.3,transition:"opacity .2s",flexShrink:0}}>⭐</button>
          </div>
        ))}
        {!filtered.length&&<div style={{textAlign:"center",color:C.muted,padding:40}}>No se encontraron recetas</div>}
      </div>
    </div>
  );
}

// ─── MENU VIEW ────────────────────────────────────────────────────────────────
function MenuView({menu,recipes,openPicker,removeFromMenu,updateDiners,generateShopping,mealPrepData,setTab}){
  const[openDay,setOpenDay]=useState("Lunes");
  const menuCount=Object.values(menu).reduce((a,d)=>a+Object.values(d).filter(s=>s?.recipeId).length,0);
  return(
    <div style={{padding:16}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
        <div><h2 style={{fontFamily:FD,fontSize:22,fontWeight:600}}>Menú Semanal</h2><p style={{fontSize:12,color:C.muted}}>{menuCount} comidas planificadas</p></div>
        <button onClick={generateShopping} style={{background:C.green,color:"#fff",border:"none",borderRadius:20,padding:"8px 14px",fontSize:12,cursor:"pointer",fontWeight:700}}>🛒 Lista</button>
      </div>
      {mealPrepData&&(
        <Tap onClick={()=>setTab("mealprep")} style={{background:C.purpleLight,borderRadius:13,padding:"12px 14px",border:`1px solid #C4B0E8`,marginBottom:14,display:"flex",alignItems:"center",gap:10}}>
          <span style={{fontSize:22}}>🥡</span>
          <div style={{flex:1}}><div style={{fontWeight:700,fontSize:13,color:C.dark}}>Ver plan de Meal Prep</div><div style={{fontSize:11,color:"#6B4A9E"}}>3 niveles: 15 min · 45 min · 90+ min</div></div>
          <span style={{color:"#6B4A9E",fontSize:16}}>→</span>
        </Tap>
      )}
      {DAYS.map(day=>{
        const isOpen=openDay===day;
        const slots=menu[day]||{};
        const count=Object.values(slots).filter(s=>s?.recipeId).length;
        return(
          <div key={day} style={{background:C.card,borderRadius:14,border:`1px solid ${C.border}`,marginBottom:9,overflow:"hidden"}}>
            <button onClick={()=>setOpenDay(isOpen?null:day)} style={{width:"100%",background:"none",border:"none",cursor:"pointer",padding:"13px 16px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={{display:"flex",alignItems:"center",gap:9}}><span style={{fontFamily:FD,fontWeight:700,fontSize:16}}>{day}</span>{count>0&&<span style={{background:C.greenLight,color:C.green,fontSize:10,borderRadius:10,padding:"2px 8px",fontWeight:700}}>{count} comida{count>1?"s":""}</span>}</div>
              <span style={{color:C.muted,transform:isOpen?"rotate(180deg)":"none",transition:"transform .2s",fontSize:18}}>⌄</span>
            </button>
            {isOpen&&(
              <div style={{padding:"0 13px 13px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,animation:"slideUp .2s"}}>
                {MEALS.map(meal=>{
                  const slot=slots[meal];const recipe=slot?.recipeId?recipes.find(r=>r.id===slot.recipeId):null;
                  return(
                    <div key={meal}>
                      <div style={{fontSize:10,color:C.muted,textTransform:"uppercase",letterSpacing:.5,fontWeight:700,marginBottom:4}}>{meal}</div>
                      {recipe?(
                        <div style={{background:C.accentLight,borderRadius:10,padding:"10px"}}>
                          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
                            <div style={{fontSize:12,fontWeight:700,flex:1,lineHeight:1.3}}>{recipe.emoji} {recipe.name}</div>
                            <button onClick={()=>removeFromMenu(day,meal)} style={{background:"none",border:"none",cursor:"pointer",color:C.muted,fontSize:16,padding:0,marginLeft:4,lineHeight:1}}>×</button>
                          </div>
                          <div style={{display:"flex",alignItems:"center",gap:5}}>
                            <span style={{fontSize:11}}>👥</span>
                            <input type="number" min={1} max={20} value={slot.diners||recipe.servings} onChange={e=>updateDiners(day,meal,parseInt(e.target.value)||1)} style={{width:34,padding:"2px 4px",borderRadius:6,border:`1px solid ${C.border}`,fontSize:12,textAlign:"center",background:"#fff",color:C.dark,fontFamily:FB}}/>
                            <span style={{fontSize:11,color:C.muted}}>com.</span>
                          </div>
                        </div>
                      ):(
                        <button onClick={()=>openPicker(day,meal)} style={{width:"100%",background:"none",border:`1.5px dashed ${C.border}`,borderRadius:10,padding:"17px 6px",fontSize:12,color:C.muted,cursor:"pointer",fontFamily:FB}}>+ Agregar</button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── MEAL PREP VIEW ────────────────────────────────────────────────────────────
function MealPrepView({mealPrepData,setTab}){
  const[level,setLevel]=useState("medio");
  if(!mealPrepData){
    return(
      <div style={{padding:"60px 20px",textAlign:"center"}}>
        <div style={{fontSize:48,marginBottom:14}}>🥡</div>
        <div style={{fontFamily:FD,fontSize:20,fontWeight:600,marginBottom:10}}>Sin menú planificado</div>
        <p style={{color:C.muted,fontSize:14,marginBottom:22}}>Armá el menú semanal y el plan de meal prep se genera solo</p>
        <Tap onClick={()=>setTab("menu")} style={{background:C.dark,color:C.accent,borderRadius:12,padding:"12px 24px",display:"inline-block",fontWeight:700,fontSize:14,fontFamily:FD}}>Ir al Menú →</Tap>
      </div>
    );
  }
  const levels=[{id:"basic",data:mealPrepData.basic},{id:"medio",data:mealPrepData.medio},{id:"completo",data:mealPrepData.completo}];
  const current=levels.find(l=>l.id===level).data;
  return(
    <div style={{padding:16}}>
      <div style={{marginBottom:14}}>
        <h2 style={{fontFamily:FD,fontSize:22,fontWeight:600,marginBottom:4}}>🥡 Meal Prep Semanal</h2>
        <p style={{color:C.muted,fontSize:13}}>{mealPrepData.totalMeals} comidas · {mealPrepData.uniqueCount} recetas · Elegí tu nivel de energía</p>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:18}}>
        {levels.map(l=>{const active=level===l.id;return(
          <button key={l.id} onClick={()=>setLevel(l.id)} style={{background:active?l.data.color:C.card,color:active?"#fff":C.muted,border:`2px solid ${active?l.data.color:C.border}`,borderRadius:14,padding:"12px 6px",cursor:"pointer",transition:"all .2s",display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
            <span style={{fontSize:22}}>{l.data.icon}</span>
            <span style={{fontWeight:700,fontSize:11}}>{l.data.label}</span>
            <span style={{fontSize:10,opacity:.8}}>{l.data.time}</span>
          </button>
        );})}
      </div>
      <div style={{background:current.colorLight,borderRadius:16,padding:"14px 16px",marginBottom:14,border:`1.5px solid ${current.color}33`}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:6}}>
          <span style={{fontSize:28}}>{current.icon}</span>
          <div><div style={{fontFamily:FD,fontWeight:700,fontSize:18,color:current.color}}>Nivel {current.label}</div><div style={{fontSize:12,color:C.brown}}>{current.time} de preparación</div></div>
        </div>
        <p style={{fontSize:13,color:C.dark,lineHeight:1.6}}>{current.description}</p>
      </div>
      <div style={{fontFamily:FD,fontWeight:600,fontSize:16,marginBottom:10}}>Qué preparar hoy</div>
      <div style={{display:"flex",flexDirection:"column",gap:10}}>
        {current.tasks.map((task,i)=><TaskCard key={i} task={task} accentColor={current.color} lightColor={current.colorLight}/>)}
      </div>
      <div style={{marginTop:18,background:C.card,borderRadius:14,border:`1px solid ${C.border}`,padding:16}}>
        <div style={{fontWeight:700,fontSize:13,marginBottom:10}}>💡 Tips generales de Maca</div>
        {["Usá recipientes herméticos y etiquetá con fecha y contenido","La regla de los 4 días: lo que está en heladera, 4 días máximo","Congelá en porciones individuales, no en un bloque grande","Los guisos y salsas saben mejor después de estar congelados","Papas y batatas sumergidas en agua no se oxidan"].map((tip,i)=>(
          <div key={i} style={{display:"flex",gap:8,marginBottom:7,alignItems:"flex-start"}}>
            <span style={{color:current.color,fontSize:13,flexShrink:0,marginTop:1}}>●</span>
            <span style={{fontSize:13,color:C.brown,lineHeight:1.5}}>{tip}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TaskCard({task,accentColor,lightColor}){
  const[done,setDone]=useState(false);
  return(
    <div style={{background:done?"#f0f0f0":C.card,borderRadius:13,border:`1px solid ${done?C.border:accentColor+"33"}`,padding:"13px",opacity:done?.6:1,transition:"all .2s"}}>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
        <span style={{fontSize:22}}>{task.emoji}</span>
        <div style={{flex:1}}><div style={{fontWeight:700,fontSize:14,textDecoration:done?"line-through":"none"}}>{task.title}</div><div style={{fontSize:11,color:accentColor,fontWeight:600}}>⏱ {task.time}</div></div>
        <button onClick={()=>setDone(p=>!p)} style={{width:28,height:28,borderRadius:"50%",border:`2px solid ${done?C.green:C.border}`,background:done?C.green:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,transition:"all .2s"}}>
          {done&&<span style={{color:"#fff",fontSize:14}}>✓</span>}
        </button>
      </div>
      {task.steps.map((step,i)=>(
        <div key={i} style={{display:"flex",gap:8,marginBottom:5,alignItems:"flex-start"}}>
          <span style={{background:lightColor,color:accentColor,borderRadius:"50%",width:18,height:18,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700,flexShrink:0,marginTop:1}}>{i+1}</span>
          <span style={{fontSize:13,color:C.brown,lineHeight:1.5}}>{step}</span>
        </div>
      ))}
    </div>
  );
}

// ─── SHOPPING VIEW ─────────────────────────────────────────────────────────────
function ShoppingView({shoppingList,checkedItems,setCheckedItems,generateShopping,menuCount}){
  const toggle=k=>setCheckedItems(p=>({...p,[k]:!p[k]}));
  const pending=shoppingList.filter(i=>!checkedItems[i.name]);
  const checked=shoppingList.filter(i=>checkedItems[i.name]);
  return(
    <div style={{padding:16}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
        <div><h2 style={{fontFamily:FD,fontSize:22,fontWeight:600}}>Lista de Compras</h2>{shoppingList.length>0&&<p style={{fontSize:12,color:C.muted}}>{Object.values(checkedItems).filter(Boolean).length}/{shoppingList.length} listos · cantidades ajustadas por comensales</p>}</div>
        {menuCount>0&&<button onClick={generateShopping} style={{background:C.green,color:"#fff",border:"none",borderRadius:20,padding:"8px 14px",fontSize:12,cursor:"pointer",fontWeight:700}}>↻ Regenerar</button>}
      </div>
      {!shoppingList.length?(
        <div style={{textAlign:"center",padding:"60px 20px"}}>
          <div style={{fontSize:48,marginBottom:14}}>🛒</div>
          <div style={{fontFamily:FD,fontSize:18,marginBottom:8}}>Lista vacía</div>
          <p style={{color:C.muted,fontSize:14}}>Planificá el menú y generá la lista automáticamente con cantidades ajustadas por comensales</p>
        </div>
      ):(
        <div style={{background:C.card,borderRadius:16,border:`1px solid ${C.border}`,overflow:"hidden"}}>
          {pending.map((item,i)=><ItemRow key={item.name} item={item} checked={false} toggle={toggle} last={i===pending.length-1&&!checked.length}/>)}
          {checked.length>0&&<><div style={{padding:"9px 16px",background:C.bg,fontSize:11,color:C.muted,fontWeight:700,textTransform:"uppercase",letterSpacing:.5}}>Completados ({checked.length})</div>{checked.map((item,i)=><ItemRow key={item.name} item={item} checked toggle={toggle} last={i===checked.length-1}/>)}</>}
        </div>
      )}
    </div>
  );
}
function ItemRow({item,checked,toggle,last}){
  return(
    <div onClick={()=>toggle(item.name)} style={{display:"flex",alignItems:"center",gap:14,padding:"13px 16px",borderBottom:last?"none":`1px solid ${C.border}`,cursor:"pointer",opacity:checked?.5:1,transition:"opacity .2s"}}>
      <div style={{width:22,height:22,borderRadius:"50%",flexShrink:0,border:`2px solid ${checked?C.green:C.border}`,background:checked?C.green:"none",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .2s"}}>
        {checked&&<span style={{color:"#fff",fontSize:13}}>✓</span>}
      </div>
      <div style={{flex:1}}>
        <div style={{fontSize:14,textDecoration:checked?"line-through":"none",fontWeight:500}}>{item.name}</div>
        {item.count>1&&<div style={{fontSize:11,color:C.muted}}>{item.count} recetas</div>}
      </div>
      <div style={{fontSize:13,color:C.muted,fontWeight:600}}>{fmt(item.total)} {item.unit}</div>
    </div>
  );
}

// ─── RECIPE MODAL ──────────────────────────────────────────────────────────────
function RecipeModal({recipe,onClose,onDelete,onEdit,onFav}){
  const[diners,setDiners]=useState(recipe.servings);
  return(
    <Sheet onClose={onClose}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
        <span style={{fontSize:44}}>{recipe.emoji}</span>
        <div style={{display:"flex",gap:7}}>
          <button onClick={()=>onFav(recipe.id)} style={{background:recipe.favorite?C.goldLight:C.bg,border:`1.5px solid ${recipe.favorite?C.gold:C.border}`,borderRadius:10,padding:"5px 11px",fontSize:16,cursor:"pointer"}}>⭐</button>
          {recipe.custom&&<button onClick={()=>onEdit(recipe)} style={{background:C.accentLight,border:"none",borderRadius:10,padding:"5px 11px",fontSize:12,cursor:"pointer",color:C.accent,fontWeight:700}}>Editar</button>}
          <button onClick={onClose} style={{background:C.bg,border:"none",borderRadius:10,padding:"5px 11px",fontSize:18,cursor:"pointer",color:C.muted}}>✕</button>
        </div>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
        <h2 style={{fontFamily:FD,fontSize:20,fontWeight:700,flex:1}}>{recipe.name}</h2>
        {recipe.custom&&<span style={{background:C.accentLight,color:C.accent,fontSize:10,borderRadius:6,padding:"3px 8px",fontWeight:700,marginLeft:8}}>PROPIA</span>}
      </div>
      <div style={{fontSize:12,color:C.muted,marginBottom:16}}>{recipe.category} · ⏱ {recipe.time} min</div>
      <div style={{background:C.accentLight,borderRadius:12,padding:"11px 14px",marginBottom:16,display:"flex",alignItems:"center",gap:12}}>
        <span style={{fontSize:13,color:C.brown,fontWeight:600}}>👥 Base: {recipe.servings} porc.</span>
        <div style={{display:"flex",alignItems:"center",gap:8,marginLeft:"auto"}}>
          <span style={{fontSize:12,color:C.muted}}>Ver para:</span>
          <button onClick={()=>setDiners(d=>Math.max(1,d-1))} style={{width:28,height:28,borderRadius:"50%",border:`1.5px solid ${C.border}`,background:"#fff",cursor:"pointer",fontSize:16}}>−</button>
          <span style={{fontWeight:700,fontSize:16,minWidth:20,textAlign:"center"}}>{diners}</span>
          <button onClick={()=>setDiners(d=>d+1)} style={{width:28,height:28,borderRadius:"50%",border:`1.5px solid ${C.border}`,background:"#fff",cursor:"pointer",fontSize:16}}>+</button>
        </div>
      </div>
      <Sec>Ingredientes</Sec>
      {recipe.ingredients.map((ing,i)=>(
        <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"9px 0",borderBottom:`1px solid ${C.border}`}}>
          <span style={{fontSize:14}}>{ing.name}</span>
          <span style={{fontSize:14,color:C.brown,fontWeight:600}}>{fmt(scale(ing.amount,recipe.servings,diners))} {ing.unit}</span>
        </div>
      ))}
      {recipe.instructions&&<><Sec style={{marginTop:16}}>Preparación</Sec><p style={{fontSize:14,color:C.brown,lineHeight:1.8}}>{recipe.instructions}</p></>}
      {recipe.mealPrepTips?.length>0&&(
        <><Sec style={{marginTop:16}}>🥡 Tips de Meal Prep</Sec>
        <div style={{background:C.purpleLight,borderRadius:12,padding:"12px 14px"}}>
          {recipe.mealPrepTips.map((tip,i)=>(
            <div key={i} style={{display:"flex",gap:8,marginBottom:i<recipe.mealPrepTips.length-1?8:0,alignItems:"flex-start"}}>
              <span style={{color:C.purple,fontSize:12,flexShrink:0,marginTop:2}}>●</span>
              <span style={{fontSize:13,color:C.dark,lineHeight:1.5}}>{tip}</span>
            </div>
          ))}
        </div></>
      )}
      {recipe.custom&&<button onClick={()=>onDelete(recipe.id)} style={{marginTop:20,width:"100%",background:"none",border:`1.5px solid ${C.red}`,color:C.red,borderRadius:10,padding:12,fontSize:14,cursor:"pointer",fontWeight:600}}>Eliminar receta</button>}
    </Sheet>
  );
}

// ─── NEW RECIPE MODAL ──────────────────────────────────────────────────────────
function NewRecipeModal({initial,onSave,onClose}){
  const[form,setForm]=useState(initial||{name:"",category:"Pastas",time:"",servings:4,emoji:"🍝",ingredients:[{name:"",amount:"",unit:""}],instructions:"",tags:""});
  const setF=(k,v)=>setForm(p=>({...p,[k]:v}));
  const setIng=(i,k,v)=>setF("ingredients",form.ingredients.map((x,idx)=>idx===i?{...x,[k]:v}:x));
  const handleSave=()=>{
    if(!form.name.trim())return;
    const tags=typeof form.tags==="string"?form.tags.split(",").map(t=>t.trim().toLowerCase()).filter(Boolean):form.tags;
    onSave({...form,id:initial?.id,time:parseInt(form.time)||30,servings:parseInt(form.servings)||2,ingredients:form.ingredients.filter(i=>i.name.trim()).map(i=>({...i,amount:parseFloat(i.amount)||1})),tags,mealPrepTips:[]});
  };
  const inp={padding:"9px 12px",borderRadius:10,border:`1.5px solid ${C.border}`,fontSize:14,background:"#fff",color:C.dark,fontFamily:FB,width:"100%"};
  return(
    <Sheet onClose={onClose} tall>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}><h2 style={{fontFamily:FD,fontSize:20,fontWeight:700}}>{initial?.id?"Editar":"Nueva"} Receta</h2><button onClick={onClose} style={{background:"none",border:"none",fontSize:20,cursor:"pointer",color:C.muted}}>✕</button></div>
      <Lbl>Ícono</Lbl>
      <div style={{display:"flex",flexWrap:"wrap",gap:5,margin:"6px 0 12px"}}>{EMOJIS.map(e=><button key={e} onClick={()=>setF("emoji",e)} style={{fontSize:20,background:form.emoji===e?C.accentLight:C.bg,border:`1.5px solid ${form.emoji===e?C.accent:C.border}`,borderRadius:8,padding:"3px 5px",cursor:"pointer"}}>{e}</button>)}</div>
      <Lbl>Nombre *</Lbl>
      <input value={form.name} onChange={e=>setF("name",e.target.value)} placeholder="Ej: Tarta de espinaca" style={{...inp,marginBottom:10}}/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:10}}>
        <div><Lbl>Categoría</Lbl><select value={form.category} onChange={e=>setF("category",e.target.value)} style={inp}>{CATS.map(c=><option key={c}>{c}</option>)}</select></div>
        <div><Lbl>Tiempo (min)</Lbl><input type="number" value={form.time} onChange={e=>setF("time",e.target.value)} placeholder="30" style={inp}/></div>
        <div><Lbl>Porciones</Lbl><input type="number" value={form.servings} onChange={e=>setF("servings",e.target.value)} style={inp}/></div>
      </div>
      <Lbl>Etiquetas (coma)</Lbl>
      <input value={typeof form.tags==="string"?form.tags:form.tags?.join(", ")} onChange={e=>setF("tags",e.target.value)} placeholder="pollo, rapido, horno…" style={{...inp,marginBottom:12}}/>
      <Lbl>Ingredientes</Lbl>
      {form.ingredients.map((ing,i)=>(
        <div key={i} style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr auto",gap:6,marginBottom:7}}>
          <input value={ing.name} onChange={e=>setIng(i,"name",e.target.value)} placeholder="Ingrediente" style={inp}/>
          <input value={ing.amount} onChange={e=>setIng(i,"amount",e.target.value)} placeholder="Cant." style={inp}/>
          <input value={ing.unit} onChange={e=>setIng(i,"unit",e.target.value)} placeholder="Unidad" style={inp}/>
          <button onClick={()=>setF("ingredients",form.ingredients.filter((_,idx)=>idx!==i))} style={{background:"none",border:"none",cursor:"pointer",fontSize:18,color:C.red}}>×</button>
        </div>
      ))}
      <button onClick={()=>setF("ingredients",[...form.ingredients,{name:"",amount:"",unit:""}])} style={{background:"none",border:`1.5px dashed ${C.border}`,color:C.muted,borderRadius:10,padding:"6px 14px",fontSize:13,cursor:"pointer",marginBottom:12,fontFamily:FB}}>+ Ingrediente</button>
      <Lbl>Preparación</Lbl>
      <textarea value={form.instructions} onChange={e=>setF("instructions",e.target.value)} placeholder="Describí los pasos…" rows={4} style={{...inp,resize:"vertical",marginBottom:18}}/>
      <button onClick={handleSave} disabled={!form.name.trim()} style={{width:"100%",background:form.name.trim()?C.dark:C.border,color:form.name.trim()?C.accent:C.muted,border:"none",borderRadius:12,padding:14,fontSize:15,cursor:form.name.trim()?"pointer":"not-allowed",fontFamily:FD,fontWeight:700}}>Guardar Receta</button>
    </Sheet>
  );
}

// ─── PICKER MODAL ──────────────────────────────────────────────────────────────
function PickerModal({recipes,ctx,onAssign,onClose}){
  const[search,setSearch]=useState("");
  const[diners,setDiners]=useState(2);
  const filtered=recipes.filter(r=>r.name.toLowerCase().includes(search.toLowerCase())||r.category.toLowerCase().includes(search.toLowerCase()));
  return(
    <Sheet onClose={onClose} tall>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}>
        <div><div style={{fontFamily:FD,fontWeight:700,fontSize:18}}>{ctx.day}</div><div style={{fontSize:13,color:C.muted}}>{ctx.meal}</div></div>
        <button onClick={onClose} style={{background:"none",border:"none",fontSize:20,cursor:"pointer",color:C.muted}}>✕</button>
      </div>
      <div style={{background:C.accentLight,borderRadius:12,padding:"10px 14px",marginBottom:10,display:"flex",alignItems:"center",gap:10}}>
        <span style={{fontSize:13,color:C.brown,fontWeight:600}}>👥 Comensales:</span>
        <button onClick={()=>setDiners(d=>Math.max(1,d-1))} style={{width:26,height:26,borderRadius:"50%",border:`1.5px solid ${C.border}`,background:"#fff",cursor:"pointer"}}>−</button>
        <span style={{fontWeight:700,fontSize:16,minWidth:18,textAlign:"center"}}>{diners}</span>
        <button onClick={()=>setDiners(d=>d+1)} style={{width:26,height:26,borderRadius:"50%",border:`1.5px solid ${C.border}`,background:"#fff",cursor:"pointer"}}>+</button>
        <span style={{fontSize:11,color:C.muted,marginLeft:4}}>La lista de compras se ajustará</span>
      </div>
      <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar receta…" style={{width:"100%",padding:"10px 14px",borderRadius:10,border:`1.5px solid ${C.border}`,fontSize:14,marginBottom:10,fontFamily:FB,color:C.dark,background:"#fff"}}/>
      <div style={{overflowY:"auto",maxHeight:"45vh"}}>
        {filtered.map(r=>(
          <Tap key={r.id} onClick={()=>onAssign(r.id,diners)} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:"12px 14px",marginBottom:7,display:"flex",alignItems:"center",gap:12}}>
            <span style={{fontSize:25}}>{r.emoji}</span>
            <div style={{flex:1}}>
              <div style={{fontSize:14,fontWeight:700}}>{r.name}</div>
              <div style={{fontSize:11,color:C.muted}}>{r.category} · {r.time} min · base {r.servings} porc.</div>
            </div>
            {r.custom&&<span style={{background:C.accentLight,color:C.accent,fontSize:9,borderRadius:6,padding:"2px 7px",fontWeight:700}}>PROPIA</span>}
            {r.favorite&&<span style={{fontSize:13}}>⭐</span>}
          </Tap>
        ))}
      </div>
    </Sheet>
  );
}

// ─── IMPORT MODAL ──────────────────────────────────────────────────────────────
function ImportModal({onAdd,onClose,showToast}){
  const[url,setUrl]=useState("");
  const[loading,setLoading]=useState(false);
  const[preview,setPreview]=useState(null);
  const fetchRecipe=async()=>{
    if(!url.trim())return;setLoading(true);setPreview(null);
    try{
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1500,
          system:`Extraés recetas de URLs. Respondé SOLO con JSON válido (sin markdown):
{"name":"","category":"Desayuno|Pastas|Carnes|Pollo|Pescado|Ensaladas|Vegetariano|Sopas|Postres|Merienda|Snacks|Otro","emoji":"emoji","time":minutos,"servings":porciones,"ingredients":[{"name":"","amount":número,"unit":""}],"instructions":"pasos","tags":["tag"]}
Si no podés: {"error":"motivo"}`,
          messages:[{role:"user",content:`Extraé la receta de: ${url}`}]})});
      const data=await res.json();
      const text=data.content?.map(b=>b.text||"").join("").replace(/```json|```/g,"").trim();
      const parsed=JSON.parse(text);
      if(parsed.error)showToast("No se pudo extraer: "+parsed.error,"err");else setPreview(parsed);
    }catch{showToast("Error al procesar. Verificá el link.","err");}
    setLoading(false);
  };
  return(
    <Sheet onClose={onClose} tall>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}>
        <div><h2 style={{fontFamily:FD,fontSize:20,fontWeight:700}}>Importar desde URL</h2><p style={{fontSize:12,color:C.muted}}>Cualquier web de recetas — la IA extrae todo</p></div>
        <button onClick={onClose} style={{background:"none",border:"none",fontSize:20,cursor:"pointer",color:C.muted}}>✕</button>
      </div>
      <div style={{display:"flex",gap:8,marginBottom:14}}>
        <input value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://..." style={{flex:1,padding:"10px 14px",borderRadius:10,border:`1.5px solid ${C.border}`,fontSize:14,fontFamily:FB,color:C.dark,background:"#fff"}}/>
        <button onClick={fetchRecipe} disabled={loading||!url.trim()} style={{background:loading||!url.trim()?C.muted:C.teal,color:"#fff",border:"none",borderRadius:10,padding:"10px 14px",fontSize:13,cursor:loading||!url.trim()?"not-allowed":"pointer",fontWeight:700}}>{loading?"⏳":"Extraer"}</button>
      </div>
      {loading&&<div style={{textAlign:"center",padding:36,color:C.muted}}><div style={{fontSize:30,marginBottom:8}}>🤖</div><div>Analizando con IA…</div></div>}
      {preview&&!loading&&(
        <div style={{animation:"slideUp .3s ease"}}>
          <div style={{background:C.greenLight,borderRadius:12,padding:"9px 14px",marginBottom:12,fontSize:13,color:C.green,fontWeight:700}}>✓ Receta encontrada</div>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
            <span style={{fontSize:36}}>{preview.emoji}</span>
            <div><div style={{fontFamily:FD,fontWeight:700,fontSize:17}}>{preview.name}</div><div style={{fontSize:12,color:C.muted}}>{preview.category} · {preview.time} min · {preview.servings} porc.</div></div>
          </div>
          <div style={{fontSize:11,fontWeight:700,color:C.muted,marginBottom:5}}>INGREDIENTES ({preview.ingredients?.length})</div>
          <div style={{background:C.card,borderRadius:10,border:`1px solid ${C.border}`,marginBottom:12,overflow:"hidden"}}>
            {preview.ingredients?.map((ing,i)=>(
              <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"8px 12px",borderBottom:i<preview.ingredients.length-1?`1px solid ${C.border}`:"none"}}>
                <span style={{fontSize:13}}>{ing.name}</span><span style={{fontSize:13,color:C.muted}}>{ing.amount} {ing.unit}</span>
              </div>
            ))}
          </div>
          <Tap onClick={()=>onAdd({...preview,mealPrepTips:[]})} style={{width:"100%",background:C.dark,color:C.accent,borderRadius:12,padding:14,fontSize:15,textAlign:"center",fontFamily:FD,fontWeight:700}}>Guardar en mis recetas</Tap>
        </div>
      )}
    </Sheet>
  );
}

// ─── SUGGEST MODAL ─────────────────────────────────────────────────────────────
function SuggestModal({recipes,onClose,onView}){
  const[ingredients,setIngredients]=useState("");
  const[results,setResults]=useState(null);
  const[loading,setLoading]=useState(false);
  const suggest=async()=>{
    setLoading(true);setResults(null);
    const list=recipes.map(r=>`- ${r.name} (${r.ingredients.map(i=>i.name).join(", ")})`).join("\n");
    try{
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:600,
          system:`Sos asistente de cocina. Analizá qué recetas del recetario se pueden hacer con los ingredientes disponibles. Respondé SOLO con JSON: {"suggestions":[{"name":"nombre exacto","reason":"por qué en 1 frase","match":1-10}],"tip":"consejo breve"} Máximo 4 sugerencias. Sin markdown.`,
          messages:[{role:"user",content:`Ingredientes que tengo: ${ingredients}\n\nRecetario:\n${list}`}]})});
      const data=await res.json();
      const text=data.content?.map(b=>b.text||"").join("").replace(/```json|```/g,"").trim();
      setResults(JSON.parse(text));
    }catch{}
    setLoading(false);
  };
  return(
    <Sheet onClose={onClose} tall>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}>
        <div><h2 style={{fontFamily:FD,fontSize:20,fontWeight:700}}>Sugerir Recetas</h2><p style={{fontSize:12,color:C.muted}}>¿Qué tenés en casa?</p></div>
        <button onClick={onClose} style={{background:"none",border:"none",fontSize:20,cursor:"pointer",color:C.muted}}>✕</button>
      </div>
      <textarea value={ingredients} onChange={e=>setIngredients(e.target.value)} placeholder="Ej: pollo, limón, papas, ajo…" rows={3} style={{width:"100%",padding:"10px 14px",borderRadius:10,border:`1.5px solid ${C.border}`,fontSize:14,fontFamily:FB,marginBottom:12,resize:"none",color:C.dark,background:"#fff"}}/>
      <button onClick={suggest} disabled={loading||!ingredients.trim()} style={{width:"100%",background:loading||!ingredients.trim()?C.muted:C.teal,color:"#fff",border:"none",borderRadius:12,padding:12,fontSize:14,cursor:loading||!ingredients.trim()?"not-allowed":"pointer",fontWeight:700,marginBottom:14}}>
        {loading?"⏳ Analizando…":"💡 Sugerir recetas"}
      </button>
      {results&&(
        <div style={{animation:"slideUp .3s"}}>
          {results.tip&&<div style={{background:C.accentLight,borderRadius:10,padding:"10px 14px",fontSize:13,color:C.brown,marginBottom:12}}>💡 {results.tip}</div>}
          {results.suggestions?.map((s,i)=>{
            const recipe=recipes.find(r=>r.name.toLowerCase()===s.name.toLowerCase());
            return(
              <div key={i} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:13,marginBottom:8}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:4}}>
                  <div style={{fontWeight:700,fontSize:14}}>{recipe?recipe.emoji+" ":""}{s.name}</div>
                  <div style={{background:s.match>=8?C.greenLight:C.accentLight,color:s.match>=8?C.green:C.accent,borderRadius:8,padding:"2px 8px",fontSize:12,fontWeight:700}}>{s.match}/10</div>
                </div>
                <p style={{fontSize:13,color:C.muted,marginBottom:recipe?8:0}}>{s.reason}</p>
                {recipe&&<Tap onClick={()=>onView(recipe)} style={{background:C.dark,color:"#fff",borderRadius:8,padding:"5px 14px",fontSize:12,fontWeight:700,display:"inline-block"}}>Ver receta →</Tap>}
              </div>
            );
          })}
        </div>
      )}
    </Sheet>
  );
}

// ─── SHARED ────────────────────────────────────────────────────────────────────
function Sheet({children,onClose,tall}){
  return(
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.55)",zIndex:500,display:"flex",alignItems:"flex-end",animation:"fadeIn .2s"}} onClick={onClose}>
      <div style={{background:C.bg,borderRadius:"22px 22px 0 0",padding:"20px 18px 28px",width:"100%",maxHeight:tall?"92vh":"82vh",overflowY:"auto",animation:"slideUp .25s ease"}} onClick={e=>e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}
function Tap({onClick,style,children}){
  return(<div onClick={onClick} style={{cursor:"pointer",...style}} onMouseDown={e=>e.currentTarget.style.opacity=".75"} onMouseUp={e=>e.currentTarget.style.opacity="1"} onMouseLeave={e=>e.currentTarget.style.opacity="1"}>{children}</div>);
}
function Sec({children,style}){return<div style={{fontFamily:FD,fontWeight:600,fontSize:16,marginBottom:10,...style}}>{children}</div>;}
function Lbl({children}){return<div style={{fontSize:11,fontWeight:700,color:C.muted,letterSpacing:.5,textTransform:"uppercase",marginBottom:5}}>{children}</div>;}
