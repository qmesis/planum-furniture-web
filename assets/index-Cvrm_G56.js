(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={format:1,id:`apothecary-chest`,name:{en:`Chest of drawers with label pulls`,ru:`Комод с ящиками и латунными ручками`},category:`storage`,params:{W:{type:`length`,min:800,max:1800,default:1300,step:10},D:{type:`length`,min:420,max:600,default:500,step:10},H:{type:`length`,min:700,max:1100,default:850,step:10}},presets:[{W:900},{W:1300},{W:1700}],areas:{wood:{name:{en:`Wood`,ru:`Дерево`},kinds:[`wood`,`paint`],material:`walnut`},pulls:{name:{en:`Handles`,ru:`Ручки`},kinds:[`metal`],material:`brass`}},placement:{backs:!0,clearance:{front:700}},parts:[{let:{n:`max(2, round(W / 430))`,o:20,pl:84,cw:`(W - 2 * o - 30) / n`,rows:`max(2, round((H - pl - 50) / 250))`,rh:`(H - pl - 50) / rows`}},{name:`top`,area:`wood`,box:[0,0,`W`,`D`],r:5,body:{z:[`H - 30`,`H`],edge:9,grain:`x`}},{name:`back rail`,only:`plan`,area:`wood`,line:[0,24,`W`,24]},{name:`in 3D`,only:`3d`,area:`wood`,group:[{name:`case`,box:[`o`,4,`W - o`,`D - o - 14`],body:{z:[`pl - 10`,`H - 29`],edge:2,grain:`x`}},{name:`plinth`,box:[`o - 8`,2,`W - o + 8`,`D - o - 2`],body:{z:[0,`pl`],edge:7,grain:`x`}},{name:`drawers`,repeat:`n * rows`,each:{x:`o + 15 + (i % n) * cw`,z:`pl + 10 + floor(i / n) * rh`},group:[{name:`front`,panel:[`x + 4`,`z + 4`,`x + cw - 4`,`z + rh - 4`],y:[`D - o - 15`,`D - o + 4`],edge:5,grain:`x`},{name:`label`,area:`pulls`,tube:[[`x + cw / 2 - 46`,`D - o + 6`,`z + rh * 0.42`],[`x + cw / 2 + 46`,`D - o + 6`,`z + rh * 0.42`],[`x + cw / 2 + 46`,`D - o + 6`,`z + rh * 0.62`],[`x + cw / 2 - 46`,`D - o + 6`,`z + rh * 0.62`]],closed:!0,bend:6,section:[5,10],r:2},{name:`pull`,area:`pulls`,bar:[`x + cw / 2 - 40`,`D - o + 9`,`z + rh * 0.4`,`x + cw / 2 + 40`,`D - o + 9`,`z + rh * 0.4`],d:18,edge:5}]}]}]},t={format:1,id:`arc-lamp`,name:{en:`Arc floor lamp`,ru:`Напольный светильник-дуга`},category:`decor`,params:{W:{type:`length`,min:900,max:1500,default:1200,step:10},D:{type:`length`,min:300,max:420,default:360,step:10},H:{type:`length`,min:1700,max:2150,default:1950,step:10}},areas:{metal:{name:{en:`Arc and shade`,ru:`Дуга и плафон`},kinds:[`metal`,`paint`],material:`brass`},base:{name:{en:`Base`,ru:`Основание`},kinds:[`stone`,`metal`],material:`marble-white`},inside:{name:{en:`Inside of the shade`,ru:`Внутри плафона`},material:`enamel-white`,fixed:!0}},placement:{backs:!1},parts:[{let:{d:`D / 2`,x0:130,x1:`W - d`,zs:`H * 0.74`,m:`(x0 + x1) / 2`,rx:`(x1 - x0) / 2`,zb:`H * 0.78`}},{name:`base`,area:`base`,box:[0,`d - 130`,260,`d + 130`],r:8,body:{z:[0,60],edge:4}},{name:`arc from above`,only:`plan`,area:`metal`,box:[`x0 - 13`,`d - 13`,`x1`,`d + 13`],r:13},{name:`shade from above`,only:`plan`,area:`metal`,ellipse:[`x1`,`d`,`d`]},{name:`top of the shade`,only:`plan`,area:`metal`,ellipse:[`x1`,`d`,34]},{name:`in 3D`,only:`3d`,area:`metal`,group:[{name:`foot`,bar:[`x0`,`d`,58,`x0`,`d`,84],d:60,edge:4},{name:`arc`,tube:[[`x0`,`d`,58],[`x0`,`d`,`zb * 0.5`],{repeat:13,each:{a:`i * 15`},points:[[`m - rx * cos(a)`,`d`,`zb + (H - 14 - zb) * sin(a)`]]},[`x1`,`d`,`zs + 20`]],d:25},{name:`shade`,tube:[[`x1`,`d`,`zs - 170`],[`x1`,`d`,`zs + 34`]],d:[`2 * d - 4`,`2 * d - 14`,`1.8 * d`,`1.4 * d`,`0.8 * d`,50],edge:3},{name:`light`,area:`inside`,ellipse:[`x1`,`d`,`d - 14`],body:{z:[`zs - 173`,`zs - 168`],edge:1}}]}]},n={format:1,id:`baby-cot`,name:{en:`Baby cot`,ru:`Детская кроватка`},category:`beds`,params:{W:{type:`length`,min:1240,max:1440,default:1240,step:200},D:{type:`length`,min:660,max:760,default:660,step:100},H:{type:`length`,min:820,max:1e3,default:900,step:10}},presets:[{W:1240,D:660},{W:1440,D:760}],areas:{frame:{name:{en:`Frame`,ru:`Каркас`},kinds:[`wood`,`paint`],material:`birch`},bedding:{name:{en:`Sheet and pillow`,ru:`Простыня и подушка`},kinds:[`fabric`],material:`cotton-white`},blanket:{name:{en:`Blanket`,ru:`Одеяло`},kinds:[`fabric`],material:`linen-sage`}},placement:{backs:!0,clearance:{front:700}},parts:[{note:`for a mattress of 1200 x 600 or 1400 x 700`,let:{p:42,top:420,n:`round((W - 2 * p) / 82)`,s:`(W - 2 * p) / n`,k:`round((D - 2 * p) / 82)`,q:`(D - 2 * p) / k`}},{name:`frame from above`,only:`plan`,area:`frame`,box:[0,0,`W`,`D`],r:10},{name:`mattress`,area:`bedding`,box:[24,32,`W - 24`,`D - 32`],r:24,body:{z:[`top - 110`,`top`],edge:22,dome:6}},{name:`pillow`,area:`bedding`,pillow:[200,`D / 2`,260,380],seed:3,creases:!0,body:{z:`top + 3`,thick:70,prop:6}},{name:`blanket`,area:`blanket`,path:[[`W * 0.42`,38,{bulge:6}],[`W - 40`,38,{r:20}],[`W - 40`,`D - 38`,{r:20}],[`W * 0.4`,`D - 38`,{bulge:10}]],body:{z:[`top - 30`,`top + 30`],edge:[20,28],dome:8,wrinkle:1.8}},{name:`fold`,only:`plan`,curve:[[`W * 0.55`,`D - 130`],[`W * 0.68`,`D * 0.6`],[`W * 0.86`,`D * 0.48`]]},{name:`in 3D`,only:`3d`,area:`frame`,group:[{name:`posts`,mirrorX:`W / 2`,repeat:2,each:{y:`i * (D - p)`},box:[0,`y`,`p`,`y + p`],r:8,body:{z:[0,`H`],edge:8,grain:`z`}},{name:`long sides`,repeat:2,as:`g`,each:{y:`g == 0 ? p / 2 : D - p / 2`},group:[{name:`rails`,repeat:2,each:{z:`i == 0 ? 250 : H - 70`},box:[`p - 2`,`y - 13`,`W - p + 2`,`y + 13`],body:{z:[`z`,`z + 48`],edge:8,grain:`x`}},{name:`bars`,repeat:`n - 1`,bar:[`p + (i + 1) * s`,`y`,290,`p + (i + 1) * s`,`y`,`H - 66`],d:15}]},{name:`short sides`,mirrorX:`W / 2`,group:[{name:`rails`,repeat:2,each:{z:`i == 0 ? 250 : H - 70`},box:[`p / 2 - 13`,`p - 2`,`p / 2 + 13`,`D - p + 2`],body:{z:[`z`,`z + 48`],edge:8,grain:`y`}},{name:`bars`,repeat:`k - 1`,bar:[`p / 2`,`p + (i + 1) * q`,290,`p / 2`,`p + (i + 1) * q`,`H - 66`],d:15}]},{name:`base`,box:[20,20,`W - 20`,`D - 20`],body:{z:[`top - 128`,`top - 109`],edge:2}}]}]},r={format:1,id:`bed`,name:{en:`Bed`,ru:`Кровать`},category:`beds`,params:{W:{type:`length`,min:800,max:2e3,default:1600,step:10},D:{type:`length`,min:1900,max:2200,default:2050,step:10},H:{type:`length`,min:700,max:1400,default:1050,step:10}},presets:[{W:900},{W:1400},{W:1600},{W:1800}],areas:{frame:{name:{en:`Frame and headboard`,ru:`Каркас и изголовье`},kinds:[`fabric`,`leather`,`wood`],material:`linen-sage`},bedding:{name:{en:`Bedding`,ru:`Бельё`},kinds:[`fabric`],material:`cotton-white`},blanket:{name:{en:`Blanket`,ru:`Покрывало`},kinds:[`fabric`],material:`wool-green`},legs:{name:{en:`Legs`,ru:`Ножки`},kinds:[`wood`,`metal`],material:`oak`}},placement:{backs:!0,clearance:{left:600,right:600,front:600}},parts:[{let:{n:`W >= 1400 ? 2 : 1`,slot:`(W - 80) / n`,pw:`min(slot - 60, 680)`,fold:640,top:500}},{name:`mattress`,area:`bedding`,box:[25,60,`W - 25`,`D`],r:[0,0,70,70],body:{z:[270,`top`],inset:14,edge:[45,40],dome:8}},{name:`headboard`,area:`frame`,box:[0,0,`W`,70],r:25,body:{z:[0,`H`],edge:22}},{name:`pillows`,area:`bedding`,repeat:`n`,pillow:[`40 + (i + 0.5) * slot`,330,`pw`,430],seed:`i + 4`,creases:!0,body:{z:`top + 2`,thick:150,prop:9}},{name:`blanket`,area:`blanket`,path:[[25,`fold`,{bulge:-22}],[`W - 25`,`fold + 20`],[`W - 25`,`D`,{r:70}],[25,`D`,{r:70}]]},{name:`turned edge`,area:`bedding`,path:[[25,`fold`,{bulge:-22}],[`W - 25`,`fold + 20`],[`W - 25`,`fold + 190`,{bulge:22}],[25,`fold + 170`]]},{name:`long fold`,curve:[[`W * 0.18`,`D - 260`],[`W * 0.32`,`D - 520`],[`W * 0.58`,`D - 700`]]},{name:`short fold`,curve:[[`W * 0.18`,`D - 140`],[`W * 0.27`,`D - 260`],[`W * 0.38`,`D - 340`]]},{name:`in 3D`,only:`3d`,group:[{name:`base`,area:`frame`,box:[30,60,`W - 30`,`D - 20`],r:50,body:{z:[70,295],edge:15}},{name:`legs`,area:`legs`,bar:[110,`D - 110`,0,110,`D - 110`,80],d:50,mirrorX:`W / 2`},{name:`blanket`,area:`blanket`,box:[8,`fold + 10`,`W - 8`,`D`],r:75,body:{z:[215,`top + 26`],edge:50,dome:14}},{name:`turned edge`,area:`bedding`,box:[2,`fold`,`W - 2`,`fold + 190`],r:20,body:{z:[225,`top + 46`],edge:[20,40],dome:6}}]}]},i={format:1,id:`block-bed`,name:{en:`Soft block bed`,ru:`Мягкая кровать из блоков`},category:`beds`,params:{W:{type:`length`,min:1700,max:2100,default:1900,step:200},D:{type:`length`,min:2470,max:2470,default:2470},H:{type:`length`,min:700,max:1e3,default:750,step:10}},presets:[{W:1700},{W:1900},{W:2100}],areas:{frame:{name:{en:`Upholstery`,ru:`Обивка`},kinds:[`fabric`,`leather`],material:`velvet-taupe`},accent:{name:{en:`Small pillows`,ru:`Маленькие подушки`},kinds:[`fabric`],material:`velvet-sand`},throw:{name:{en:`Throw`,ru:`Плед`},kinds:[`fabric`],material:`wool-graphite`},plinth:{name:{en:`Plinth`,ru:`Цоколь`},material:`plastic-black`,fixed:!0},bedding:{name:{en:`Sheet and pillows`,ru:`Простыня и подушки`},kinds:[`fabric`],material:`cotton-white`},blanket:{name:{en:`Blanket`,ru:`Одеяло`},kinds:[`fabric`],material:`cotton-grey`},turned:{name:{en:`Turned edge`,ru:`Отворот одеяла`},kinds:[`fabric`],material:`cotton-grey`}},placement:{backs:!0,clearance:{left:600,right:600,front:600}},define:{duvet:[{name:`blanket`,area:`blanket`,path:[[`a`,`fold + 60`,{bulge:-14}],[`b`,`fold + 80`],[`b`,`end`,{r:55,bulge:6}],[`a`,`end`,{r:55}]],body:{z:[`low`,`top + 34`],edge:[40,60],dome:16,wrinkle:2,rise:`11 * sin(x * 0.55 + y * 0.35) + 8 * sin(y * 0.8 - x * 0.3) + 5 * sin(x * 1.3 + y * 0.9)`}},{name:`turned edge`,area:`turned`,path:[[`a - 8`,`fold`,{bulge:-20}],[`b + 8`,`fold + 24`],[`b + 8`,`fold + 250`,{bulge:20}],[`a - 8`,`fold + 226`]],body:{z:[`low + 6`,`top + 54`],edge:[36,60],dome:12,wrinkle:2,rise:`11 * sin(x * 0.55 + y * 0.35) + 8 * sin(y * 0.8 - x * 0.3) + 5 * sin(x * 1.3 + y * 0.9)`}},{name:`long fold`,only:`plan`,let:{w:`b - a`,l:`end - fold - 250`},curve:[[`a + w * 0.12`,`end - l * 0.16`],[`a + w * 0.3`,`end - l * 0.42`],[`a + w * 0.62`,`end - l * 0.62`]]},{name:`short fold`,only:`plan`,let:{w:`b - a`,l:`end - fold - 250`},curve:[[`a + w * 0.7`,`end - l * 0.1`],[`a + w * 0.78`,`end - l * 0.26`],[`a + w * 0.92`,`end - l * 0.4`]]}]},parts:[{note:`a mattress of 2000 by W - 300; the rail t is as thick in front as at the sides, and the mattress sinks 30 into its soft inner edge`,let:{hb:270,t:180,z0:26,side:340,top:440,R:130,q:`R * (1 - cos(45))`,x0:150,n:`round(W / 380)`,cw:`W / n`,m:`round((D - hb) / 365)`,sl:`(D - hb) / m`,slot:`(W - 2 * x0) / 2`,pw:`min(slot - 40, 720)`,seam:`H - 250`}},{name:`mattress`,area:`bedding`,box:[`x0`,`hb + 5`,`W - x0`,`D - t - 15`],r:40,body:{z:[200,`top`],edge:40,dome:6}},{name:`rail from above`,only:`plan`,area:`frame`,group:[{name:`sides`,mirrorX:`W / 2`,group:[{name:`side blocks`,repeat:`m - 1`,box:[0,`hb + i * sl`,`t`,`hb + (i + 1) * sl`],r:24},{name:`corner of the side`,path:[[0,`D - sl`,{r:24}],[`t`,`D - sl`,{r:24}],[`t`,`D - t`],[`q`,`D - q`,{arc:`R * (1 - cos(22.5))`}],[0,`D - R`]]},{name:`corner of the foot`,path:[[`t`,`D - t`],[`cw`,`D - t`,{r:24}],[`cw`,`D`,{r:24}],[`R`,`D`,{arc:`R * (1 - cos(22.5))`}],[`q`,`D - q`]]}]},{name:`foot blocks`,repeat:`n - 2`,box:[`(i + 1) * cw`,`D - t`,`(i + 2) * cw`,`D`],r:24},{name:`headboard blocks`,repeat:`n`,box:[`i * cw`,0,`(i + 1) * cw`,`hb`],r:[`i == 0 ? 70 : 24`,`i == n - 1 ? 70 : 24`,`i == n - 1 ? 70 : 24`,`i == 0 ? 70 : 24`]}]},{note:`in 3D neighbours reach o into each other: the edges stay round and the seams between them narrow`,name:`rail`,only:`3d`,area:`frame`,let:{o:13},group:[{name:`sides`,mirrorX:`W / 2`,group:[{name:`side blocks`,repeat:`m - 1`,box:[0,`hb + i * sl - (i > 0 ? o : 0)`,`t`,`hb + (i + 1) * sl + o`],r:48,body:{z:[`z0`,`side`],edge:[36,88],dome:10,belly:12}},{name:`corner of the side`,path:[[0,`D - sl - o`,{r:48}],[`t`,`D - sl - o`,{r:48}],[`t`,`D - t + 45`,{r:20}],[`q + 8`,`D - q + 8`,{r:38}],[0,`D - 2 * q`,{r:70}]],body:{z:[`z0`,`side`],edge:[36,88],dome:10,belly:12}},{name:`corner of the foot`,path:[[`t - 45`,`D - t`,{r:20}],[`cw + o`,`D - t`,{r:48}],[`cw + o`,`D`,{r:48}],[`2 * q`,`D`,{r:70}],[`q - 8`,`D - q - 8`,{r:38}]],body:{z:[`z0`,`side`],edge:[36,88],dome:10,belly:12}}]},{name:`foot blocks`,repeat:`n - 2`,box:[`(i + 1) * cw - o`,`D - t`,`(i + 2) * cw + o`,`D`],r:48,body:{z:[`z0`,`side`],edge:[36,88],dome:10,belly:12}},{name:`headboard blocks`,repeat:`n`,box:[`i * cw - (i > 0 ? o : 0)`,0,`(i + 1) * cw + (i < n - 1 ? o : 0)`,`hb`],r:[`i == 0 ? 80 : 48`,`i == n - 1 ? 80 : 48`,`i == n - 1 ? 80 : 48`,`i == 0 ? 80 : 48`],body:[{z:[`z0`,`seam + 26`],edge:[36,60],belly:12},{z:[`seam - 26`,`H - 10`],edge:[60,88],dome:10,belly:12}]}]},{name:`pillows`,area:`bedding`,repeat:2,pillow:[`x0 + (i + 0.5) * slot`,460,`pw`,450],seed:`i + 7`,creases:!0,body:{z:`top + 4`,thick:160,prop:36}},{name:`small pillows`,area:`accent`,repeat:2,pillow:[`x0 + (i + 0.5) * slot`,630,`min(pw - 80, 600)`,330],seed:`i + 21`,body:{z:`top + 4`,thick:120,prop:48}},{let:{a:`x0 - 24`,b:`W - x0 + 24`,fold:860,end:`D - t + 14`,low:`side - 40`},name:`bedclothes`,use:`duvet`},{name:`throw`,area:`throw`,overhang:!0,group:[{name:`throw from above`,only:`plan`,path:[[`W * 0.45`,1208,{bulge:8}],[`W * 0.75`,1200,{bulge:5}],[`W * 0.755`,`D + 6`],[`W * 0.445`,`D + 6`,{bulge:5}]]},{name:`throw`,tube:[[`W * 0.6`,1200,`top + 62`],[`W * 0.6`,`D - t + 36`,`top + 60`],[`W * 0.6`,`D - t + 44`,`side + 32`],[`W * 0.6`,`D + 12`,`side + 26`],[`W * 0.6`,`D + 12`,130]],bend:48,section:[`W * 0.3`,34],r:15,edge:8}]},{name:`plinth`,only:`3d`,area:`plinth`,box:[60,40,`W - 60`,`D - 60`],r:[10,10,110,110],body:{z:[0,210],edge:2}}]},a={format:1,id:`bunk-bed`,name:{en:`Bunk bed with a wide lower bed`,ru:`Двухъярусная кровать с широким низом`},category:`beds`,params:{W:{type:`length`,min:1720,max:2120,default:2120,step:10},D:{type:`length`,min:1260,max:1560,default:1360,step:10},H:{type:`length`,min:1500,max:1850,default:1640,step:10},ladder:{type:`choice`,values:[`right`,`left`],default:`right`,label:{en:`Ladder`,ru:`Лестница`}},made:{type:`toggle`,default:!0,label:{en:`Mattresses and bedding`,ru:`Матрасы и бельё`}}},presets:[{W:1720},{W:2020},{W:2120},{W:2120,D:1560}],areas:{frame:{name:{en:`Frame and ladder`,ru:`Каркас и лестница`},kinds:[`paint`,`wood`],material:`paint-stone`},slats:{name:{en:`Slats`,ru:`Рейки`},kinds:[`wood`],material:`birch`},bedding:{name:{en:`Sheets and pillows`,ru:`Простыни и подушки`},kinds:[`fabric`],material:`cotton-white`},blanket:{name:{en:`Blankets`,ru:`Одеяла`},kinds:[`fabric`],material:`cotton-grey`},throw:{name:{en:`Throw`,ru:`Плед`},kinds:[`fabric`],material:`linen-oat`}},placement:{backs:!0,clearance:{front:800}},define:{ends:[{name:`end board`,area:`frame`,box:[17,30,41,`to - 30`],body:{z:[`z`,`z + h`],edge:3},mirrorX:`W / 2`}],long:[{name:`long board`,area:`frame`,box:[`x0`,`y`,`x1`,`y + 24`],body:{z:[`z`,`z + h`],edge:3}}]},parts:[{note:`F is the front of the lower bed, U of the upper one; the ladder stands before both`,let:{p:60,q:50,F:`D - 85`,U:`F - 300`,low:240,up:`H - 410`,h:95,g:80,gx:`W - 2 * p - 440`,lx:`gx + p - 14`,rx:`W - p - 6`,t1:455,t2:`up + 205`,k:`(U - F + 25) / (up - 300)`}},{name:`all`,flip:`ladder == 'left'`,group:[{name:`lower frame from above`,only:`plan`,area:`frame`,box:[0,0,`W`,`F`],r:4},{name:`lower bed`,when:`made`,group:[{name:`lower mattress`,area:`bedding`,box:[62,42,`W - 62`,`F - 44`],r:30,body:{z:[313,`t1`],edge:30,dome:5}},{name:`lower pillow`,area:`bedding`,pillow:[330,`F - 390`,460,640],seed:6,creases:!0,body:{z:`t1 + 3`,thick:150,prop:8}},{name:`lower blanket`,area:`blanket`,path:[[`W * 0.46`,60,{bulge:10}],[`W - 74`,60],[`W - 74`,`F - 52`],[`W * 0.46`,`F - 52`,{bulge:14}]],body:{z:[350,`t1 + 32`],edge:[34,50],dome:10,wrinkle:2,rise:`8 * sin(x * 0.55 + y * 0.4) + 6 * sin(y * 0.9 - x * 0.3)`}},{name:`throw from above`,only:`plan`,area:`throw`,path:[[`W * 0.36`,200,{bulge:8}],[`W * 0.54`,190],[`W * 0.56`,`F + 12`,{bulge:6}],[`W * 0.35`,`F + 12`]]},{name:`throw`,area:`throw`,tube:[[`W * 0.45`,200,`t1 + 44`],[`W * 0.45`,`F - 50`,`t1 + 44`],[`W * 0.455`,`F - 36`,362],[`W * 0.455`,`F + 14`,356],[`W * 0.457`,`F + 14`,110]],bend:34,section:[`W * 0.19`,24],r:11,edge:6}]},{name:`upper frame from above`,only:`plan`,area:`frame`,box:[0,0,`W`,`U`],r:4},{name:`upper inside from above`,only:`plan`,when:`!made`,area:`slats`,box:[44,38,`W - 44`,`U - 38`]},{name:`upper bed`,when:`made`,group:[{name:`upper mattress`,area:`bedding`,box:[62,42,`W - 62`,`U - 44`],r:30,body:{z:[`up + 74`,`t2`],edge:30,dome:5}},{name:`upper pillow`,area:`bedding`,pillow:[320,`U / 2`,440,620],seed:9,creases:!0,body:{z:`t2 + 3`,thick:150,prop:8}},{name:`upper blanket`,area:`blanket`,path:[[`W * 0.36`,56,{bulge:8}],[`W - 72`,56],[`W - 72`,`U - 56`],[`W * 0.34`,`U - 56`,{bulge:16}]],body:{z:[`up + 100`,`t2 + 32`],edge:[34,50],dome:10,wrinkle:2,rise:`8 * sin(x * 0.55 + y * 0.4) + 6 * sin(y * 0.9 - x * 0.3)`}},{name:`fold`,only:`plan`,curve:[[`W * 0.5`,`U - 150`],[`W * 0.62`,`U * 0.62`],[`W * 0.84`,`U * 0.5`]]}]},{name:`slats from above`,only:`plan`,when:`!made`,repeat:12,each:{x:`W * (i + 1) / 13`},line:[`x`,38,`x`,`U - 38`]},{name:`ladder from above`,only:`plan`,area:`frame`,group:[{name:`steps`,repeat:3,each:{y:`U + 40 + i * 115`},box:[`lx + 20`,`y`,`rx - 20`,`y + 85`]},{name:`left side`,box:[`lx`,`U`,`lx + 28`,`D`]},{name:`right side`,box:[`rx - 28`,`U`,`rx`,`D`]}]},{name:`in 3D`,only:`3d`,area:`frame`,group:[{name:`posts`,mirrorX:`W / 2`,group:[{name:`back post`,box:[0,0,`p`,`q`],body:{z:[0,`H`],edge:3}},{name:`lower front post`,box:[0,`F - q`,`p`,`F`],body:{z:[0,690],edge:3}},{name:`upper front post`,box:[0,`U - q`,`p`,`U`],body:{z:[480,`H`],edge:3}}]},{name:`gate post`,box:[`gx`,`U - q`,`gx + p`,`U`],body:{z:[`up + 4`,`H`],edge:3}},{name:`lower ends`,repeat:3,let:{to:`F`},each:{z:`i == 0 ? low : i == 1 ? 440 : 588`},use:`ends`},{name:`upper ends`,repeat:3,let:{to:`U`,gap:160},each:{z:`i == 0 ? up : i == 1 ? H - 250 : H - 95`,h:`i == 0 ? 95 : g`},use:`ends`},{name:`lower rails`,repeat:2,let:{x0:`p - 8`,x1:`W - p + 8`,z:`low`},each:{y:`i == 0 ? 13 : F - 37`},use:`long`},{name:`upper rails`,repeat:2,let:{x0:`p - 8`,x1:`W - p + 8`,z:`up`},each:{y:`i == 0 ? 13 : U - 37`},use:`long`},{name:`back guards`,repeat:2,let:{x0:`p - 8`,x1:`W - p + 8`,y:13,h:`g`},each:{z:`i == 0 ? H - 250 : H - 95`},use:`long`},{name:`front guards`,repeat:2,let:{x0:`p - 8`,x1:`gx + 8`,y:`U - 37`,h:`g`},each:{z:`i == 0 ? H - 250 : H - 95`},use:`long`},{name:`lower slats`,area:`slats`,repeat:14,each:{x:`100 + i * (W - 270) / 13`},box:[`x`,30,`x + 70`,`F - 30`],body:{z:[298,314],edge:2}},{name:`upper slats`,area:`slats`,repeat:14,each:{x:`100 + i * (W - 270) / 13`},box:[`x`,30,`x + 70`,`U - 30`],body:{z:[`up + 58`,`up + 75`],edge:2}},{name:`sides of the ladder`,repeat:2,face:[[`F - 13`,145],[`D - 2`,145,{r:12}],[`D - 2`,335,{r:30}],[`U + 78`,`up + 60`,{r:40}],[`U + 2`,`up + 88`,{r:20}],[`U + 2`,`up - 10`],[`F - 13`,290,{r:20}]],y:[-28,0],edge:3,rotate:[90,0,0],move:[`i == 0 ? lx : rx - 28`,0]},{name:`steps`,repeat:4,each:{z:`225 + i * (up - 255) / 4`,y:`F + 36 + max(0, 225 + i * (up - 255) / 4 - 300) * k`},box:[`lx + 26`,`y - 44`,`rx - 26`,`y + 42`],body:{z:[`z`,`z + 24`],edge:3}}]}]}]},o={format:1,id:`chaise-sofa`,name:{en:`Chaise sofa`,ru:`Диван с оттоманкой`},category:`seating`,params:{W:{type:`length`,min:2100,max:3800,default:2910,step:10},D:{type:`length`,min:1350,max:1900,default:1600,step:10},H:{type:`length`,min:760,max:920,default:820,step:10},chaise:{type:`choice`,values:[`left`,`right`],default:`right`,label:{en:`Chaise`,ru:`Оттоманка`}},pillows:{type:`toggle`,default:!0,label:{en:`Pillows`,ru:`Подушки`}}},presets:[{W:2110,D:1600},{W:2910,D:1600},{W:3720,D:1700}],areas:{upholstery:{name:{en:`Upholstery`,ru:`Обивка`},kinds:[`fabric`,`leather`],material:`velvet-sand`},pillows:{name:{en:`Large pillows`,ru:`Большие подушки`},kinds:[`fabric`,`leather`],material:`velvet-graphite`},small:{name:{en:`Small pillows`,ru:`Малые подушки`},kinds:[`fabric`,`leather`],material:`velvet-sand`},feet:{name:{en:`Feet`,ru:`Опоры`},kinds:[`plastic`,`wood`,`metal`],material:`plastic-black`}},placement:{backs:!0,clearance:{front:450}},parts:[{note:`Drawn with the chaise on the right. F: the depth of the other seats; rim: the seam round a seat's top; sb: where the back cushions end`,let:{arm:245,n:`max(2, round((W - 2 * arm) / 800))`,cw:`(W - 2 * arm) / n`,F:`clamp(D * 0.625, 940, 1060)`,sb:285,rim:385,seat:428,foot:32}},{name:`sofa`,flip:`chaise == 'left'`,group:[{name:`back`,area:`upholstery`,box:[`arm - 30`,0,`W - arm + 30`,`sb`],r:30},{name:`arms`,area:`upholstery`,box:[0,0,`arm`,`F - 14`],r:[40,20,24,24],mirrorX:`W / 2`},{name:`arm seams`,line:[`arm * 0.4`,30,`arm * 0.4`,`F - 14`],mirrorX:`W / 2`},{name:`back cushions`,area:`upholstery`,repeat:`n`,box:[`arm + i * cw`,95,`arm + (i + 1) * cw`,`sb - 20`],r:30,bulge:[0,0,20,0]},{name:`seats`,area:`upholstery`,repeat:`n`,each:{x:`arm + i * cw`,end:`i == n - 1 ? D : F`},path:[[`x`,`sb - 20`,{bulge:-20}],[`x + cw`,`sb - 20`],[`x + cw`,`end - 8`,{r:45,bulge:8}],[`x`,`end - 8`,{r:45}]]},{name:`large pillows`,area:`pillows`,when:`pillows`,repeat:2,each:{x:`i == 0 ? arm + 95 : W - arm - 95`},pillow:[`x`,420,400,330],seed:`i + 3`,rotate:[`i == 0 ? -52 : 52`,`x`,420]},{name:`small pillows`,area:`small`,when:`pillows`,repeat:2,each:{x:`i == 0 ? arm + 385 : W - arm - 385`},pillow:[`x`,420,360,230],seed:`i + 6`,rotate:[`i == 0 ? -14 : 14`,`x`,420]},{name:`in 3D`,only:`3d`,area:`upholstery`,group:[{name:`seats`,repeat:`n`,each:{x:`arm + i * cw`,end:`i == n - 1 ? D : F`},box:[`x + 1`,130,`x + cw - 1`,`end`],r:[24,24,65,65],body:{z:[`foot`,`rim`],edge:[20,18],belly:9,dome:[58,0],piping:8}},{name:`back frame`,box:[`arm - 60`,0,`W - arm + 60`,170],r:40,body:{z:[`foot`,`H - 130`],edge:30}},{name:`back cushions`,repeat:`n`,panel:[`arm + i * cw + 2`,`seat - 45`,`arm + (i + 1) * cw - 2`,`H`],y:[120,255],r:[120,120,60,60],bulge:[10,0,0,0],edge:[20,20],belly:12,dome:[48,10],piping:8,lean:[7,130,`seat`]},{name:`arms`,mirrorX:`W / 2`,face:[[8,`foot`,{r:20,bulge:10}],[10,548,{r:14,arc:78}],[`arm - 3`,300],[`arm - 3`,`foot`,{r:14}]],y:[0,`F - 14`],edge:[14,14],dome:[10,0],piping:8},{name:`feet`,area:`feet`,repeat:`4 * n + 4`,each:{k:`floor(i / 4)`,x:`k == n ? (i % 4 < 2 ? arm / 2 : W - arm / 2) : arm + k * cw + (i % 4 < 2 ? 100 : cw - 100)`,y:`i % 2 == 0 ? 90 : F - 100`},bar:[`x`,`y`,0,`x`,`y`,`foot + 6`],d:[44,50]},{name:`chaise feet`,area:`feet`,repeat:2,each:{x:`i == 0 ? W - arm - cw + 95 : W - arm - 95`},bar:[`x`,`D - 95`,0,`x`,`D - 95`,`foot + 6`],d:[44,50]},{name:`large pillows`,overhang:!0,area:`pillows`,when:`pillows`,repeat:2,each:{x:`i == 0 ? arm + 160 : W - arm - 160`},pillow:[`x`,492,480,460],seed:`i + 3`,body:{z:`seat - 50`,thick:150,prop:66,spin:`i == 0 ? 7 : -7`},rotate:[`i == 0 ? -18 : 18`,`x`,445]},{name:`small pillows`,overhang:!0,area:`small`,when:`pillows`,repeat:2,each:{x:`i == 0 ? arm + 480 : W - arm - 480`},pillow:[`x`,490,390,350],seed:`i + 6`,body:{z:`seat - 24`,thick:130,prop:64,spin:`i == 0 ? -5 : 5`},rotate:[`i == 0 ? -8 : 8`,`x`,500]}]}]}]},s={format:1,id:`chesterfield`,name:{en:`Chesterfield sofa`,ru:`Диван Честерфилд`},category:`seating`,params:{W:{type:`length`,min:1600,max:3e3,default:2160,step:10},D:{type:`length`,min:960,max:1160,default:1080,step:10},H:{type:`length`,min:700,max:900,default:780,step:10},pillows:{type:`toggle`,default:!0,label:{en:`Pillows`,ru:`Подушки`}}},presets:[{W:1700},{W:2160},{W:2500}],areas:{upholstery:{name:{en:`Upholstery`,ru:`Обивка`},kinds:[`leather`,`fabric`],material:`leather-cognac`},pillows:{name:{en:`Pillows`,ru:`Подушки`},kinds:[`fabric`,`leather`],material:`cotton-white`},middle:{name:{en:`Middle pillows`,ru:`Средние подушки`},kinds:[`fabric`,`leather`],material:`wool-green`},nails:{name:{en:`Nailheads`,ru:`Гвозди`},kinds:[`metal`],material:`brass`},legs:{name:{en:`Legs`,ru:`Ножки`},kinds:[`wood`,`metal`],material:`walnut`}},placement:{backs:!0,clearance:{front:450}},define:{nail:[{bar:[`nx`,`D - 36`,`nz`,`nx`,`D - 28`,`nz`],d:13,edge:4,area:`nails`}]},parts:[{let:{arm:150,in:`W - 2 * arm`,n:`round(in / 310)`,pw:`in / n`,np:`pillows ? floor(in / 580) : 0`,pitch:`max(490, in / (np + 0.75))`,row:`W / 2 - 24`,roll:153,bk:476,ft:`D - 20`}},{name:`seat panels`,area:`upholstery`,repeat:`n`,box:[`arm + i * pw`,`bk - 60`,`arm + (i + 1) * pw`,`ft`],bulge:[0,0,20,0]},{name:`seat tufts`,repeat:`n - 1`,each:{x:`arm + (i + 1) * pw`},line:[`x - 40`,`(bk + ft) / 2`,`x + 40`,`(bk + ft) / 2`]},{name:`back roll`,area:`upholstery`,path:[[`arm`,80],[`arm + 14`,44,{r:10,bulge:15}],{repeat:`n - 1`,points:[[`arm + (i + 1) * pw`,46,{bulge:17}]]},[`W - arm - 14`,44,{r:10}],[`W - arm`,80],[`W - arm`,`roll + 20`,{hide:!0}],[`arm`,`roll + 20`]]},{name:`back panels`,area:`upholstery`,repeat:`n`,box:[`arm + i * pw`,`roll`,`arm + (i + 1) * pw`,`bk`],bulge:[-11,0,14,0]},{name:`back tufts`,repeat:`n - 1`,each:{x:`arm + (i + 1) * pw`,near:`clamp(round((x - row) / pitch + (np - 1) / 2), 0, max(0, np - 1))`,gap:`abs(x - row - (near - (np - 1) / 2) * pitch)`},when:`np == 0 || gap > 190`,path:[[`x - 50`,328,{bulge:4}],[`x`,312,{bulge:4}],[`x + 60`,326]],closed:!1},{name:`end tufts`,curve:[[`arm`,310],[`arm + 50`,323],[`arm + 98`,328]],mirrorX:`W / 2`},{name:`bolsters`,area:`upholstery`,box:[`arm + 26`,513,`arm + 140`,`D - 50`],bulge:[13,0,13,0],mirrorX:`W / 2`},{name:`arms`,area:`upholstery`,box:[0,0,`arm`,`D - 26`],mirrorX:`W / 2`},{name:`pillows`,repeat:`np`,pick:`i % 3 == 1`,of:[{area:`pillows`,pillow:[`row + (i - (np - 1) / 2) * pitch`,413,467,314],style:`crumpled`,seed:`i`},{area:`middle`,pillow:[`row + (i - (np - 1) / 2) * pitch`,413,467,314],style:`crumpled`,seed:`i`}]},{name:`in 3D`,only:`3d`,area:`upholstery`,group:[{let:{seat:430,sb:250,sm:`(sb + ft) / 2 + 40`,bl:`H - 105 - 385`,scroll:`H - 75`,ph:`min(390, (H - seat) * 1.1)`,nd:`round((H - 330) / 46)`}},{name:`legs`,area:`legs`,repeat:2,each:{ly:`i == 0 ? 75 : D - 85`},bar:[72,`ly`,0,72,`ly`,85],d:[40,68],edge:5,mirrorX:`W / 2`},{name:`base`,box:[30,20,`W - 30`,`D - 34`],r:12,body:{z:[80,275],edge:10}},{name:`back frame`,box:[`arm - 20`,18,`W - arm + 20`,135],r:10,body:{z:[80,`H - 70`],edge:10}},{name:`arm panels`,box:[24,10,`arm - 12`,`D - 32`],r:12,mirrorX:`W / 2`,body:{z:[80,`H - 60`],edge:10}},{name:`arm rolls`,bar:[`arm / 2`,4,`scroll`,`arm / 2`,`D - 26`,`scroll`],d:`arm`,edge:10,mirrorX:`W / 2`},{name:`back roll`,bar:[`arm * 0.6`,77,`scroll`,`W - arm * 0.6`,77,`scroll`],d:146,edge:10},{name:`seat quilts`,repeat:`2 * n`,each:{c:`i % n`,f:`i >= n`},box:[`arm + c * pw`,`f ? sm : sb`,`arm + (c + 1) * pw`,`f ? ft : sm`],r:40,bulge:[0,0,`f ? 18 : 0`,0],body:{z:[265,`seat - 6`],edge:[`f ? 34 : 30`,`f ? 50 : 34`],dome:26}},{name:`seat buttons`,repeat:`n - 1`,ellipse:[`arm + (i + 1) * pw`,`sm`,16],body:{z:[380,`seat - 14`],edge:[14,10]}},{name:`back`,lean:[22,300,385],group:[{name:`quilts`,repeat:`2 * n`,each:{c:`i % n`,z0:`i < n ? 385 : 385 + bl / 2`},panel:[`arm + c * pw`,`z0`,`arm + (c + 1) * pw`,`z0 + bl / 2 + (i < n ? 0 : 34)`],y:[210,292],r:34,edge:[28,34],dome:[24,0]},{name:`buttons`,repeat:`n - 1`,bar:[`arm + (i + 1) * pw`,240,`385 + bl / 2`,`arm + (i + 1) * pw`,290,`385 + bl / 2`],d:32,edge:10}]},{name:`bolsters`,bar:[`arm + 66`,560,487,`arm + 66`,`D - 50`,487],d:116,edge:16,dome:8,mirrorX:`W / 2`},{name:`pillows`,repeat:`np`,pick:`i % 3 == 1`,of:[{area:`pillows`,pillow:[`row + (i - (np - 1) / 2) * pitch`,`195 + ph / 2`,470,`ph`],seed:`i + 2`,body:{z:`seat - 30`,thick:140,prop:56,spin:`rand(i + 5, -7, 7)`}},{area:`middle`,pillow:[`row + (i - (np - 1) / 2) * pitch`,`195 + ph / 2`,470,`ph`],seed:`i + 2`,body:{z:`seat - 30`,thick:140,prop:56,spin:`rand(i + 5, -7, 7)`}}]},{name:`nails round the scroll`,mirrorX:`W / 2`,group:[{repeat:16,each:{nx:`arm / 2 + 62 * cos(i * 22.5)`,nz:`scroll + 62 * sin(i * 22.5)`},use:`nail`,move:[0,5]}]},{name:`nails down the arm`,repeat:`2 * nd`,each:{nz:`100 + floor(i / 2) * (H - 270) / nd`,nx:`i % 2 == 0 ? 40 : arm - 28`},use:`nail`,mirrorX:`W / 2`},{name:`nails along the rail`,repeat:`round(in / 48)`,each:{nz:100,nx:`arm + (i + 0.5) * in / round(in / 48)`},use:`nail`,move:[0,-2]}]}]},c={format:1,id:`chevron-coffee-table`,name:{en:`Coffee table of stone and wood`,ru:`Журнальный стол из камня и дерева`},category:`tables`,params:{W:{type:`length`,min:900,max:1500,default:1200,step:10},D:{type:`length`,min:500,max:800,default:600,step:10},H:{type:`length`,min:340,max:460,default:390,step:10}},presets:[{W:900},{W:1200},{W:1400,D:700}],areas:{top:{name:{en:`Top`,ru:`Столешница`},kinds:[`stone`,`paint`],material:`concrete`},wood:{name:{en:`Wood`,ru:`Дерево`},kinds:[`wood`,`paint`],material:`oak`}},placement:{backs:!1,clearance:{front:400,back:400,left:400,right:400}},parts:[{let:{b:74,q:`W * 0.11`,t:84}},{name:`top`,area:`top`,box:[1,1,`W - 1`,`D - 1`],body:{z:[`H - t + 1`,`H - 0.6`],edge:3}},{name:`chevrons`,area:`wood`,mirrorX:`W / 2`,path:[[0,0],[`b`,0],[`b + q`,`D / 2`],[`b`,`D`],[0,`D`],[`q`,`D / 2`]],body:{z:[`H - t`,`H`],edge:1,grain:`y`}},{name:`legs`,only:`3d`,area:`wood`,mirrorX:`W / 2`,group:[{name:`posts`,repeat:2,each:{y:`i * (D - 60)`},box:[0,`y`,`b`,`y + 60`],body:{z:[0,`H - t + 1`],edge:2}},{name:`foot rail`,box:[1,58,`b - 1`,`D - 58`],body:{z:[0,46],edge:2,grain:`y`}}]}]},l={format:1,id:`classic-settee`,name:{en:`Classic settee with a carved line`,ru:`Классический диванчик с фигурной спинкой`},category:`seating`,params:{W:{type:`length`,min:1300,max:1900,default:1600,step:10},D:{type:`length`,min:680,max:800,default:740,step:10},H:{type:`length`,min:850,max:1050,default:940,step:10}},presets:[{W:1300},{W:1600},{W:1900}],areas:{cloth:{name:{en:`Upholstery`,ru:`Обивка`},kinds:[`fabric`,`leather`],material:`linen-oat`},wood:{name:{en:`Frame`,ru:`Каркас`},kinds:[`wood`,`paint`,`metal`],material:`walnut`}},placement:{backs:!0,clearance:{front:450}},parts:[{let:{c:`W / 2`,sw:`W - 176`,n:2,f:`D - 30`,arm:630}},{name:`frame from above`,only:`plan`,area:`wood`,path:[[20,40,{r:30}],[`W - 20`,40,{r:30}],[`W`,`f - 60`,{r:40}],[`W - 60`,`f`,{bulge:10}],[`c`,`D - 8`,{r:160,bulge:10}],[60,`f`],[0,`f - 60`,{r:40}]]},{name:`seat cushions`,area:`cloth`,repeat:`n`,box:[`88 + i * sw / n`,130,`88 + (i + 1) * sw / n`,`f - 8`],r:24,bulge:[0,0,12,0],body:{z:[350,470],edge:[34,34],dome:26,piping:7}},{name:`back from above`,only:`plan`,area:`cloth`,box:[40,26,`W - 40`,140],r:30,bulge:[0,0,10,0]},{name:`rail from above`,only:`plan`,area:`wood`,box:[8,0,`W - 8`,34],r:14},{name:`arms from above`,only:`plan`,area:`wood`,mirrorX:`c`,path:[[8,30],[46,30],[46,`D * 0.5`],[50,`f - 130`,{r:22}],[2,`f - 130`,{r:22}],[6,`D * 0.5`]]},{name:`in 3D`,only:`3d`,group:[{name:`back`,lean:[6,106,360],group:[{name:`back pad`,area:`cloth`,face:[[36,340],[`W - 36`,340],{repeat:21,each:{u:`1 - i / 10`},points:[[`c + u * (c - 36)`,`H - 14 - 110 * (1 - cos(180 * u)) / 2 - 40 * abs(u * u * u * u * u * u)`]]}],y:[94,168],edge:[16,26],dome:[22,4]},{name:`carved rim`,area:`wood`,tube:[[36,122,350],[36,122,560],{repeat:21,each:{u:`i / 10 - 1`},points:[[`c + u * (c - 38)`,122,`H - 6 - 110 * (1 - cos(180 * u)) / 2 - 40 * abs(u * u * u * u * u * u)`]]},[`W - 36`,122,560],[`W - 36`,122,350]],section:[54,34],r:14}]},{name:`sides`,mirrorX:`c`,group:[{name:`side pad`,area:`cloth`,box:[26,96,92,`f - 150`],r:20,body:{z:[330,`arm - 14`],edge:[20,24],belly:5,rise:`(D * 0.4 - y) * 0.08`}},{name:`arm`,area:`wood`,tube:[[30,60,`arm + 52`],[28,`D * 0.35`,`arm + 14`],[26,`f - 190`,`arm`],[26,`f - 134`,`arm - 26`],[32,`f - 150`,`arm - 90`],[40,`f - 100`,`arm - 170`],[40,`f - 46`,380],[38,`f - 40`,300]],section:[44,34],r:13,edge:10},{name:`front leg`,area:`wood`,tube:[[42,`f - 42`,350],[30,`f - 24`,250],[42,`f - 44`,110],[36,`f - 30`,30],[30,`f - 12`,14]],d:[70,62,38,30,34],edge:10},{name:`back leg`,area:`wood`,tube:[[44,90,350],[44,76,150],[44,46,5]],d:[50,40,30]}]},{name:`middle leg`,area:`wood`,when:`W > 1450`,tube:[[`c`,`f - 30`,340],[`c`,`f - 6`,250],[`c`,`f - 30`,110],[`c`,`f - 14`,14]],d:[70,60,36,32],edge:10},{name:`base`,area:`cloth`,path:[[34,80],[`W - 34`,80],[`W - 34`,`f - 40`,{r:30}],[`c`,`f - 10`,{r:200}],[34,`f - 40`,{r:30}]],body:{z:[290,366],edge:10}},{name:`apron`,area:`wood`,tube:[[42,`f - 36`,300],[`W * 0.27`,`f - 20`,326],[`c`,`f + 6`,284],[`W * 0.73`,`f - 20`,326],[`W - 42`,`f - 36`,300]],section:[34,52],r:12}]}]},u={format:1,id:`corner-sofa`,name:{en:`Corner sofa`,ru:`Угловой диван`},category:`seating`,params:{W:{type:`length`,min:1900,max:3200,default:2400,step:10},D:{type:`length`,min:1200,max:2600,default:1700,step:10},H:{type:`length`,min:700,max:1e3,default:800,step:10},corner:{type:`choice`,values:[`left`,`right`],default:`right`,label:{en:`Corner`,ru:`Угол`}},pillows:{type:`count`,min:0,max:2,default:2,label:{en:`Pillows`,ru:`Подушки`}}},presets:[{W:2e3,D:1200},{W:2400,D:1700},{W:2800,D:2e3},{W:3200,D:2400}],areas:{upholstery:{name:{en:`Upholstery`,ru:`Обивка`},kinds:[`fabric`,`leather`],material:`linen-oat`},pillows:{name:{en:`Pillows`,ru:`Подушки`},kinds:[`fabric`,`leather`],material:`velvet-ochre`},legs:{name:{en:`Legs`,ru:`Ножки`},kinds:[`wood`,`metal`],material:`walnut`}},placement:{backs:!0,clearance:{front:450}},parts:[{note:`Drawn with its corner on the right, and flipped for the left. F is the depth of the long run, S the front of its seats, c the depth of the seats on the side run.`,let:{arm:`clamp(W * 0.0765, 150, 220)`,back:208,seat:430,F:`clamp(min(D * 0.4 + 220, W * 0.35), 700, 950)`,S:`F - 50`,c:`clamp(S - back, 545, 690)`,K:`W - back - c`,n:`max(1, round((K - arm) / 620))`,cw:`(K - arm) / n`,G:`K - 60`,Y:`D - arm`,k:`max(1, round((Y - S) / 640))`,cd:`(Y - S) / k`}},{name:`sofa`,flip:`corner == 'left'`,group:[{name:`frame`,area:`upholstery`,path:[[0,0,{r:35}],[`W`,0,{r:75}],[`W`,`D`,{r:30}],[`G`,`D`,{r:30}],[`G`,`Y`,{r:30}],[`K + 60`,`Y`],[`K + 60`,`S - 60`],[`arm`,`S - 60`],[`arm`,`F`,{r:30}],[0,`F`,{r:30}]]},{name:`long seats`,area:`upholstery`,repeat:`n`,each:{x:`arm + i * cw`},box:[`x`,`back`,`x + cw`,`S`],r:[0,0,28,28],body:{z:[255,`seat`],edge:[32,45],dome:26,inset:1}},{name:`corner seat`,area:`upholstery`,let:{x:`K`},box:[`x`,`back`,`x + c`,`S`],r:[0,0,28,28],body:{z:[255,`seat`],edge:[32,45],dome:26,inset:1}},{name:`side seats`,area:`upholstery`,repeat:`k`,each:{x:`K`},box:[`x`,`S + i * cd`,`x + c`,`S + (i + 1) * cd`],r:[28,0,0,28],body:{z:[255,`seat`],edge:[32,45],dome:26,inset:1}},{name:`long back cushions`,repeat:`n + 1`,each:{a:`arm + i * cw`,b:`i < n ? a + cw : W - back`},path:[[`a`,`back`],[`b`,`back`,{bulge:48}]],fill:!1},{name:`side back cushions`,repeat:`k + 1`,each:{a:`i == 0 ? back : S + (i - 1) * cd`,b:`i == 0 ? S : a + cd`},path:[[`W - back`,`a`],[`W - back`,`b`,{bulge:45}]],fill:!1},{name:`back rest`,area:`upholstery`,path:[[62,55,{r:25}],[`W - 55`,55,{r:25}],[`W - 55`,`D - 60`,{r:25}],[`W - back`,`D - 60`,{r:25}],[`W - back`,`back`],[62,`back`,{r:25}]]},{name:`corner pillow`,area:`pillows`,when:`pillows >= 1`,let:{x:`W - 350`},pillow:[`x`,458,312,312],seed:3,rotate:[45,`x`,458]},{name:`end pillow`,area:`pillows`,when:`pillows >= 2`,let:{x:`arm + 130`},pillow:[`x`,390,318,318],seed:8,rotate:[-14,`x`,390]},{name:`in 3D`,only:`3d`,area:`upholstery`,group:[{name:`base`,path:[[20,20,{r:40}],[`W - 20`,20,{r:40}],[`W - 20`,`D - 20`,{r:40}],[`K + 14`,`D - 20`,{r:40}],[`K + 14`,`S - 14`],[20,`S - 14`,{r:40}]],body:{z:[100,270],edge:15}},{name:`end arm`,let:{x:0},box:[`x`,0,`x + arm - 3`,`F`],r:45,body:{z:[100,590],edge:45}},{name:`side arm`,let:{x:`G`},box:[`x`,`Y + 3`,`x + W - G`,`D`],r:45,body:{z:[100,590],edge:45}},{name:`back frame`,path:[[`arm - 40`,0,{r:40}],[`W`,0,{r:75}],[`W`,`Y + 40`,{r:40}],[`W - 160`,`Y + 40`,{r:40}],[`W - 160`,160],[`arm - 40`,160,{r:40}]],body:{z:[100,`H - 70`],edge:40}},{name:`long back cushions`,repeat:`n + 1`,each:{a:`arm + i * cw + 3`,b:`i < n ? a + cw - 6 : W - back + 40`,x0:`a`},panel:[`x0`,`seat - 20`,`x0 + b - a`,`H`],y:[125,235],r:75,edge:[45,50],dome:[38,0],lean:[7,150,`seat`]},{name:`side back cushions`,repeat:`k + 1`,each:{a:`i == 0 ? 246 : S + (i - 1) * cd + 3`,b:`i == 0 ? S - 3 : a + cd - 6`,h:`(b - a) / 2`},panel:[`-h`,`seat - 20`,`h`,`H`],y:[125,235],r:75,edge:[45,50],dome:[38,0],lean:[7,150,`seat`],rotate:[90,0,0],move:[`W`,`(a + b) / 2`]},{name:`legs`,area:`legs`,repeat:6,each:{u:`i < 2 ? 80 : i < 4 ? W - 80 : i == 4 ? G + 80 : K + 90`,y:`i == 0 || i == 2 ? 80 : i == 1 ? F - 80 : i == 5 ? S - 90 : D - 75`,x:`u`},bar:[`x`,`y`,0,`x`,`y`,115],d:[26,42]},{name:`middle legs`,area:`legs`,repeat:2,each:{x:`i == 0 ? K / 2 : K + 80`,y:`i == 0 ? S - 80 : (S + D) / 2`},when:`i == 0 ? W > 2600 : D > 2200`,bar:[`x`,`y`,0,`x`,`y`,115],d:[26,42]},{let:{size:`min(400, (H - seat) * 0.98)`}},{name:`corner pillow`,area:`pillows`,when:`pillows >= 1`,let:{x:`W - 450`},pillow:[`x`,450,`size + 15`,`size`],seed:3,body:{z:`seat - 6`,thick:150,prop:64,spin:6},rotate:[45,`x`,450]},{name:`end pillow`,area:`pillows`,when:`pillows >= 2`,pillow:[`arm + 205`,`back + 25 + size / 2`,`size + 15`,`size`],seed:8,body:{z:`seat + 8`,thick:150,prop:64,spin:-8}}]}]}]},d={format:1,id:`cube-shelf`,name:{en:`Cube shelving with boxes`,ru:`Стеллаж с ячейками и коробами`},category:`storage`,params:{W:{type:`length`,min:400,max:1800,default:1110,step:10},D:{type:`length`,min:300,max:450,default:370,step:10},H:{type:`length`,min:780,max:2200,default:1510,step:10},decor:{type:`toggle`,default:!0,label:{en:`Books and vases`,ru:`Книги и вазы`}}},presets:[{W:760,H:1510},{W:1110,H:1110},{W:1110,H:1510},{W:1460,H:1510}],areas:{wood:{name:{en:`Shelving`,ru:`Стеллаж`},kinds:[`wood`,`paint`],material:`oak`},boxes:{name:{en:`Boxes`,ru:`Короба`},kinds:[`fabric`,`paint`,`wood`],material:`cotton-grey`},b1:{name:{en:`Book`,ru:`Книга`},material:`linen-oat`,fixed:!0},b2:{name:{en:`Book`,ru:`Книга`},material:`paint-blue`,fixed:!0},b3:{name:{en:`Book`,ru:`Книга`},material:`terracotta`,fixed:!0}},placement:{backs:!0,clearance:{front:700}},define:{books:[{name:`books`,repeat:`m`,as:`k`,each:{s:`sd * 17 + k`,bx:`x + k * 33`,bw:`rand(s, 22, 32)`,bh:`min(rand(s + 50, 190, 262), room)`},pick:`floor(rand(s + 90, 0, 2.99))`,of:[{name:`book`,area:`b1`,box:[`bx`,`y0`,`bx + bw`,`y0 + 170`],body:{z:[`z`,`z + bh`],edge:3}},{name:`book`,area:`b2`,box:[`bx`,`y0`,`bx + bw`,`y0 + 180`],body:{z:[`z`,`z + bh`],edge:3}},{name:`book`,area:`b3`,box:[`bx`,`y0`,`bx + bw`,`y0 + 160`],body:{z:[`z`,`z + bh`],edge:3}}]}],vase:[{name:`vase`,area:`b1`,tube:[[`x`,`y`,`z`],[`x`,`y`,`z + h`]],d:[`h * 0.42`,`h * 0.62`,`h * 0.7`,`h * 0.5`,`h * 0.26`,`h * 0.32`],edge:3}]},parts:[{let:{t:24,n:`max(1, round((W - t) / 362))`,cw:`(W - t) / n`,rows:`max(2, round((H - t) / 372))`,rh:`(H - t) / rows`}},{name:`top`,area:`wood`,box:[0,0,`W`,`D`],body:{z:[`H - t`,`H`],edge:2,grain:`x`}},{name:`uprights from above`,only:`plan`,area:`wood`,repeat:`max(0, n - 1)`,line:[`(i + 1) * cw + t / 2`,0,`(i + 1) * cw + t / 2`,`D`]},{name:`in 3D`,only:`3d`,group:[{name:`uprights`,area:`wood`,repeat:`n + 1`,box:[`i * cw`,.5,`i * cw + t`,`D - (i == 0 || i == n ? 0 : 3)`],body:{z:[0,`H - t + 1`],edge:2,grain:`z`}},{name:`shelves`,area:`wood`,repeat:`rows`,box:[`t - 1`,1,`W - t + 1`,`D - 4`],body:{z:[`i * rh + 0.5`,`i * rh + t`],edge:2,grain:`x`}},{name:`boxes`,area:`boxes`,repeat:`n`,group:[{name:`box`,box:[`i * cw + t + 5`,20,`(i + 1) * cw - 5`,`D - 12`],r:6,body:{z:[`t - 0.5`,`rh - 16`],edge:5}},{name:`grip`,area:`wood`,panel:[`(i + 0.5) * cw + t / 2 - 44`,`rh - 74`,`(i + 0.5) * cw + t / 2 + 44`,`rh - 50`],y:[`D - 14`,`D - 9`],r:12,edge:2}]},{name:`things`,when:`decor`,repeat:`n * (rows - 1)`,as:`q`,each:{col:`q % n`,row:`1 + floor(q / n)`,what:`floor(rand(q * 13 + 6, 0, 3.4))`},group:[{let:{x:`col * cw + t + 12`,y0:50,z:`row * rh + t`,m:`what == 0 ? 8 : what == 1 ? 5 : 0`,sd:`q + 1`,room:`rh - t - 20`},name:`books`,use:`books`},{let:{x:`(col + 0.5) * cw + t / 2`,y:`D * 0.55`,z:`row * rh + t`,h:`min(210, rh - t - 40)`},name:`vase`,when:`what == 2`,use:`vase`}]}]}]},f={format:1,id:`dining-armchair`,name:{en:`Dining armchair`,ru:`Стул с подлокотниками`},category:`seating`,params:{W:{type:`length`,min:480,max:720,default:560,step:10},D:{type:`length`,min:480,max:680,default:550,step:10},H:{type:`length`,min:720,max:950,default:820,step:10}},areas:{seat:{name:{en:`Seat and back`,ru:`Сиденье и спинка`},kinds:[`fabric`,`leather`],material:`linen-sage`},frame:{name:{en:`Frame`,ru:`Каркас`},kinds:[`wood`,`metal`],material:`oak`}},placement:{backs:!1,clearance:{front:300}},parts:[{name:`brackets`,area:`frame`,repeat:2,each:{y:`D * (0.4 + 0.3 * i)`},box:[20,`y`,`W - 20`,`y + 24`],body:{z:[385,409],edge:3}},{name:`posts`,area:`frame`,box:[70,100,`W - 70`,240]},{name:`arms`,area:`frame`,box:[0,110,32,`D - 10`],r:4,mirrorX:`W / 2`,body:{z:[630,655],edge:8}},{name:`seat`,area:`seat`,box:[50,170,`W - 50`,`D - 34`],r:30,bulge:[30,0,34,0],body:{z:[405,465],edge:[24,28],dome:22}},{name:`back`,area:`seat`,path:[[40,145,{bulge:-12}],[`W - 40`,145,{r:14}],[`W - 50`,0,{r:76}],[50,0,{r:76}]]},{name:`back line`,path:[[62,95,{bulge:48}],[`W - 62`,95]],closed:!1},{name:`in 3D`,only:`3d`,area:`frame`,group:[{name:`legs`,mirrorX:`W / 2`,group:[{name:`front leg`,bar:[16,`D - 38`,0,16,`D - 50`,636],section:[26,32],r:6},{name:`back leg`,bar:[16,96,0,16,140,636],section:[26,32],r:6}]},{name:`side rails`,bar:[16,122,397,16,`D - 46`,397],section:[20,30],r:4,mirrorX:`W / 2`},{name:`back posts`,bar:[16,136,560,52,122,590],section:[22,22],mirrorX:`W / 2`},{name:`back`,area:`seat`,panel:[40,480,`W - 40`,`H + 4`],y:[78,116],r:60,bulge:[0,0,14,0],edge:[16,18],dome:[14,0],wrap:38,lean:[10,110,480]}]}]},p={format:1,id:`drawer-shelf`,name:{en:`Open shelf with drawers`,ru:`Стеллаж с ящиками на стальной раме`},category:`storage`,params:{W:{type:`length`,min:800,max:1400,default:1140,step:10},D:{type:`length`,min:380,max:500,default:450,step:10},H:{type:`length`,min:1500,max:2100,default:1880,step:10},decor:{type:`toggle`,default:!0,label:{en:`Books and vases`,ru:`Книги и вазы`}}},presets:[{W:800},{W:1140},{W:1400}],areas:{wood:{name:{en:`Shelves and drawers`,ru:`Полки и ящики`},kinds:[`wood`,`paint`],material:`oak`},frame:{name:{en:`Frame`,ru:`Рама`},kinds:[`metal`,`paint`],material:`steel-black`},b1:{name:{en:`Book`,ru:`Книга`},material:`linen-oat`,fixed:!0},b2:{name:{en:`Book`,ru:`Книга`},material:`paint-blue`,fixed:!0},b3:{name:{en:`Book`,ru:`Книга`},material:`terracotta`,fixed:!0}},placement:{backs:!0,clearance:{front:700}},define:{books:[{name:`books`,repeat:`m`,as:`k`,each:{s:`sd * 17 + k`,bx:`x + k * 33`,bw:`rand(s, 22, 32)`,bh:`min(rand(s + 50, 190, 262), room)`},pick:`floor(rand(s + 90, 0, 2.99))`,of:[{name:`book`,area:`b1`,box:[`bx`,`y0`,`bx + bw`,`y0 + 170`],body:{z:[`z`,`z + bh`],edge:3}},{name:`book`,area:`b2`,box:[`bx`,`y0`,`bx + bw`,`y0 + 180`],body:{z:[`z`,`z + bh`],edge:3}},{name:`book`,area:`b3`,box:[`bx`,`y0`,`bx + bw`,`y0 + 160`],body:{z:[`z`,`z + bh`],edge:3}}]}],vase:[{name:`vase`,area:`b1`,tube:[[`x`,`y`,`z`],[`x`,`y`,`z + h`]],d:[`h * 0.42`,`h * 0.62`,`h * 0.7`,`h * 0.5`,`h * 0.26`,`h * 0.32`],edge:3}]},parts:[{let:{p:34,z0:300,dh:118,z1:`z0 + 4 * dh + 24`,n:`max(2, round((H - z1) / 340))`,sh:`(H - 60 - z1) / n`}},{name:`top shelf`,area:`wood`,box:[`p - 1`,8,`W - p + 1`,`D - 8`],body:{z:[`H - 82`,`H - 60`],edge:2,grain:`x`}},{name:`posts`,area:`frame`,mirrorX:`W / 2`,repeat:2,each:{y:`i * (D - 36)`},box:[0,`y`,`p`,`y + 36`],body:{z:[0,`H - 12`],edge:3}},{name:`side rail from above`,only:`plan`,area:`frame`,mirrorX:`W / 2`,box:[6,36,28,`D - 36`]},{name:`in 3D`,only:`3d`,group:[{name:`sides`,area:`frame`,mirrorX:`W / 2`,group:[{name:`rails`,repeat:3,each:{z:`i == 0 ? 96 : i == 1 ? z0 - 6 : H - 30`},bar:[`p / 2`,20,`z`,`p / 2`,`D - 20`,`z`],section:[20,36],r:3},{name:`side panel`,box:[7,34,27,`D - 34`],body:{z:[`z0 - 6`,`z1`],edge:2}}]},{name:`shelves`,area:`wood`,repeat:`n`,box:[`p - 1`,8,`W - p + 1`,`D - 8`],body:{z:[`z1 - 22 + i * sh`,`z1 + i * sh`],edge:2,grain:`x`}},{name:`chest`,area:`wood`,box:[`p - 1`,10,`W - p + 1`,`D - 30`],body:{z:[`z0`,`z1 - 21`],edge:2,grain:`x`}},{name:`drawers`,area:`wood`,repeat:4,panel:[`p + 3`,`z0 + i * dh + 2`,`W - p - 3`,`z0 + (i + 1) * dh - 12`],y:[`D - 31`,`D - 8`],edge:4,grain:`x`},{name:`things`,when:`decor`,group:[{let:{x:`p + 24`,y0:60,z:`z1`,m:`floor(W * 0.38 / 33)`,sd:2,room:`sh - 40`},name:`books`,use:`books`},{let:{x:`W * 0.56`,y0:60,z:`z1 + sh`,m:`floor(W * 0.32 / 33)`,sd:5,room:`sh - 40`},name:`more books`,use:`books`},{let:{x:`W * 0.74`,y:`D / 2`,z:`z1`,h:200},name:`vase`,use:`vase`},{let:{x:`W * 0.28`,y:`D / 2`,z:`z1 + sh`,h:150},name:`small vase`,use:`vase`}]}]}]},m={format:1,id:`electric-cooker`,name:{en:`Freestanding electric cooker`,ru:`Отдельностоящая электроплита`},category:`appliances`,params:{W:{type:`length`,min:500,max:600,default:600,step:100},D:{type:`length`,min:600,max:650,default:600,step:10},H:{type:`length`,min:850,max:900,default:850,step:10}},presets:[{W:500},{W:600}],areas:{body:{name:{en:`Body`,ru:`Корпус`},kinds:[`paint`,`metal`],material:`enamel-white`},metal:{name:{en:`Handles`,ru:`Ручки`},kinds:[`metal`],material:`steel`},black:{name:{en:`Rings and glass`,ru:`Конфорки и стекло`},material:`glass-black`,fixed:!0}},placement:{backs:!0,clearance:{front:800}},parts:[{let:{f:`D - 48`,c:`W / 2`}},{name:`top`,area:`body`,box:[0,0,`W`,`f + 10`],r:8,body:{z:[`H - 34`,`H - 8`],edge:8}},{name:`front from above`,only:`plan`,area:`body`,box:[0,`f + 10`,`W`,`D`],r:6},{name:`rings`,repeat:4,each:{x:`c + (i % 2 == 0 ? -1 : 1) * W * 0.235`,y:`i < 2 ? 165 : 405`,r:`i == 1 || i == 2 ? 95 : 76`},group:[{name:`rim`,area:`metal`,ellipse:[`x`,`y`,`r + 9`],body:{z:[`H - 9`,`H - 4`],edge:2}},{name:`ring`,area:`black`,ellipse:[`x`,`y`,`r`],body:{z:[`H - 6`,`H`],edge:4}}]},{name:`in 3D`,only:`3d`,group:[{name:`case`,area:`body`,box:[0,4,`W`,`f - 24`],body:{z:[20,`H - 33`],edge:3}},{name:`feet`,area:`black`,box:[30,40,`W - 30`,`f - 60`],body:{z:[0,22],edge:2}},{name:`controls`,area:`body`,panel:[0,`H - 136`,`W`,`H - 12`],y:[`f - 25`,`f + 8`],edge:8},{name:`knobs`,area:`black`,repeat:6,each:{x:`W * 0.2 + i * W * 0.64 / 5`},bar:[`x`,`f + 6`,`H - 76`,`x`,`f + 32`,`H - 76`],d:[44,34],edge:4},{name:`oven door`,area:`body`,panel:[4,222,`W - 4`,`H - 142`],y:[`f - 25`,`f + 6`],edge:7},{name:`window`,area:`black`,panel:[66,330,`W - 66`,`H - 262`],y:[`f + 2`,`f + 8`],r:14,edge:1.5},{name:`drawer`,area:`body`,panel:[4,40,`W - 4`,214],y:[`f - 25`,`f + 6`],edge:7},{name:`handles`,area:`metal`,repeat:2,each:{z:`i == 0 ? H - 190 : 178`},tube:[[50,`f + 4`,`z`],[50,`D - 9`,`z`],[`W - 50`,`D - 9`,`z`],[`W - 50`,`f + 4`,`z`]],bend:14,d:17}]}]},h={format:1,id:`extending-table`,name:{en:`Oval extending table`,ru:`Овальный раздвижной стол`},category:`tables`,params:{W:{type:`length`,min:1e3,max:1800,default:1200,step:10},D:{type:`length`,min:700,max:900,default:800,step:10},H:{type:`length`,min:730,max:780,default:750,step:10}},presets:[{W:1100,D:700},{W:1200,D:800},{W:1600,D:800}],areas:{top:{name:{en:`Top`,ru:`Столешница`},kinds:[`wood`,`paint`,`stone`],material:`oak`},edge:{name:{en:`Edge of the top`,ru:`Кромка`},kinds:[`wood`,`paint`,`plastic`],material:`ash-black`},legs:{name:{en:`Legs`,ru:`Ножки`},kinds:[`metal`,`wood`,`paint`],material:`steel-black`}},placement:{backs:!1,clearance:{back:700,right:700,front:700,left:700}},parts:[{note:`above 1400 it is pulled open: a leaf lies between the halves, and the legs stay`,let:{m:`W / 2`,c:`D / 2`,leaf:`W > 1400 ? 400 : 0`,half:`m - leaf / 2`,r:`min(c, half)`,fx:`(W - leaf) / 3`,fy:`c - 125`,far:`hypot(fx, fy)`,way:`atan2(fy, fx)`}},{name:`half`,area:`top`,mirrorX:`m`,path:[[`r`,0],[`half`,0],[`half`,`D`],[`r`,`D`,{arc:`r`}]],body:[{z:[`H - 26`,`H - 1`],edge:1,area:`edge`},{z:[`H - 2`,`H`],edge:.8,inset:1,grain:`x`}]},{name:`leaf`,when:`leaf > 0`,area:`top`,box:[`half`,0,`W - half`,`D`],body:[{z:[`H - 26`,`H - 1`],edge:1,area:`edge`},{z:[`H - 2`,`H`],edge:.8,inset:1,grain:`x`}]},{name:`in 3D`,only:`3d`,group:[{name:`frame`,area:`top`,box:[`m - fx * 0.72`,`c - fy * 0.72`,`m + fx * 0.72`,`c + fy * 0.72`],body:{z:[`H - 78`,`H - 26`],edge:1.5}},{name:`legs`,area:`legs`,repeat:4,each:{a:`i == 0 ? way : i == 1 ? 180 - way : i == 2 ? 180 + way : -way`},bar:[`far - 34`,0,0,`far * 0.52`,0,`H - 27`],section:[68,28],r:2,edge:1.5,rotate:[`a`,0,0],move:[`m`,`c`]}]}]},g={format:1,id:`fluted-table`,name:{en:`Oval table on a fluted base`,ru:`Овальный стол на рифлёной опоре`},category:`tables`,params:{W:{type:`length`,min:1400,max:2600,default:2e3,step:10},D:{type:`length`,min:800,max:1200,default:900,step:10},H:{type:`length`,min:720,max:780,default:750,step:10}},presets:[{W:1600,D:800},{W:1800,D:900},{W:2e3,D:900},{W:2400,D:1100}],areas:{top:{name:{en:`Top`,ru:`Столешница`},kinds:[`wood`,`stone`,`paint`],material:`walnut`},base:{name:{en:`Base`,ru:`Опора`},kinds:[`wood`,`paint`],material:`walnut`}},placement:{backs:!1,clearance:{back:700,right:700,front:700,left:700}},parts:[{let:{T:30,m:`W / 2`,c:`D / 2`,bw:`W * 0.35`,br:`min(D * 0.225, bw / 2 - 40)`,rod:24,k:`br - rod / 2`,x0:`m - bw / 2 + br`,x1:`m + bw / 2 - br`}},{name:`top`,area:`top`,path:[[`c`,0],[`W - c`,0,{arc:`c`}],[`W - c`,`D`],[`c`,`D`,{arc:`c`}]],body:{z:[`H - T`,`H`],edge:3,taper:.985,grain:`x`}},{name:`base below`,only:`plan`,dashed:!0,fill:!1,path:[[`x0`,`c - br`],[`x1`,`c - br`,{arc:`br`}],[`x1`,`c + br`],[`x0`,`c + br`,{arc:`br`}]]},{name:`in 3D`,only:`3d`,area:`base`,group:[{name:`core`,path:[[`x0`,`c - k`],[`x1`,`c - k`,{arc:`k`}],[`x1`,`c + k`],[`x0`,`c + k`,{arc:`k`}]],body:{z:[26,`H - T`],edge:1}},{name:`rods`,along:{closed:!0,step:`rod`,path:[[`x0`,`c - k`],[`x1`,`c - k`,{arc:`k`}],[`x1`,`c + k`],[`x0`,`c + k`,{arc:`k`}]]},ellipse:[0,0,`pitch / 2 - 0.4`],move:[`x`,`y`],body:{z:[12,`H - T`],edge:1.5,grain:`z`}},{name:`feet`,repeat:4,ellipse:[`i % 2 == 0 ? x0 : x1`,`i < 2 ? c - k + 30 : c + k - 30`,14],body:{z:[0,27],edge:1}}]}]},_={format:1,id:`folding-screen`,name:{en:`Folding screen`,ru:`Складная ширма`},category:`decor`,params:{W:{type:`length`,min:1e3,max:2400,default:1500,step:10},D:{type:`length`,min:250,max:400,default:350,step:10},H:{type:`length`,min:1500,max:2e3,default:1750,step:10}},presets:[{W:1e3},{W:1500},{W:2e3}],areas:{cloth:{name:{en:`Panels`,ru:`Полотна`},kinds:[`fabric`,`leather`],material:`linen-sage`},wood:{name:{en:`Frame`,ru:`Рама`},kinds:[`wood`,`paint`],material:`walnut`}},placement:{backs:!1},parts:[{let:{n:`max(2, round(W / 480))`,t:26,o:`t / 2 * cos(atan2(D - 20, W / n))`,run:`D - 2 * o + 4`,a:`atan2(run, W / n)`,sx:`W / n`,l:`hypot(W / n, run)`,e:`t / 2 * tan(a)`}},{name:`panels`,area:`wood`,repeat:`n`,each:{up:`i % 2 == 0`},rotate:[`up ? -a : a`,0,0],move:[`i * sx`,`up ? run + o - 2 : o - 2`],group:[{name:`panel from above`,only:`plan`,box:[`e`,`-t / 2`,`l - e`,`t / 2`],r:3},{name:`in 3D`,only:`3d`,group:[{name:`stiles`,repeat:2,each:{x:`i == 0 ? e : l - e - 36`},box:[`x`,`-t / 2`,`x + 36`,`t / 2`],body:{z:[0,`H`],edge:3,grain:`z`}},{name:`rails`,repeat:3,each:{z:`i == 0 ? 130 : i == 1 ? 520 : H - 60`},box:[42,`-t / 2 + 2`,`l - 42`,`t / 2 - 2`],body:{z:[`z`,`z + 46`],edge:3,grain:`x`}},{name:`cloth`,area:`cloth`,box:[40,-5,`l - 40`,5],body:{z:[150,`H - 40`],edge:1}}]}]}]},v={format:1,id:`folding-stool`,name:{en:`Folding slatted stool`,ru:`Складной реечный табурет`},category:`seating`,params:{W:{type:`length`,min:400,max:480,default:450,step:10},D:{type:`length`,min:340,max:460,default:380,step:10},H:{type:`length`,min:430,max:480,default:450,step:10}},areas:{wood:{name:{en:`Wood`,ru:`Дерево`},kinds:[`wood`,`paint`],material:`oak`}},placement:{backs:!1},parts:[{let:{n:`round(D / 76)`,p:`(D + 8) / n`}},{name:`cross bars from above`,area:`wood`,only:`plan`,mirrorX:`W / 2`,box:[40,6,66,`D - 6`]},{name:`slats`,area:`wood`,repeat:`n`,box:[0,`i * p`,`W`,`(i + 1) * p - 8`],r:5,body:{z:[`H - 20`,`H`],edge:4,grain:`x`}},{name:`in 3D`,area:`wood`,only:`3d`,group:[{name:`bars under the seat`,mirrorX:`W / 2`,box:[40,6,66,`D - 6`],body:{z:[`H - 52`,`H - 19`],edge:3}},{name:`outer legs`,repeat:2,each:{y:`i == 0 ? 20 : D - 20`},bar:[50,`y`,`H - 24`,`W - 46`,`y`,0],section:[40,20],r:4,edge:2},{name:`inner legs`,repeat:2,each:{y:`i == 0 ? 43 : D - 43`},bar:[`W - 50`,`y`,`H - 24`,46,`y`,0],section:[40,20],r:4,edge:2},{name:`rod`,bar:[`W / 2`,12,`H / 2 - 12`,`W / 2`,`D - 12`,`H / 2 - 12`],d:16},{name:`foot bars`,box:[70,34,96,`D - 34`],body:{z:[44,74],edge:3}},{name:`outer foot bar`,box:[`W - 96`,12,`W - 70`,`D - 12`],body:{z:[44,74],edge:3}}]}]},y={format:1,id:`freestanding-bath`,name:{en:`Freestanding bath`,ru:`Отдельностоящая ванна`},category:`bathroom`,params:{W:{type:`length`,min:1400,max:1850,default:1700,step:10},D:{type:`length`,min:700,max:900,default:780,step:10},H:{type:`length`,min:540,max:640,default:580,step:10}},presets:[{W:1500,D:750},{W:1700},{W:1800,D:850}],areas:{body:{name:{en:`Bath`,ru:`Ванна`},kinds:[`paint`,`stone`],material:`enamel-white`},metal:{name:{en:`Drain`,ru:`Слив`},kinds:[`metal`],material:`chrome`}},placement:{backs:!1,clearance:{front:600}},parts:[{let:{c:`W / 2`,d:`D / 2`,m:46}},{name:`bath`,area:`body`,path:[[`d`,0],[`W - d`,0,{arc:`d`}],[`W - d`,`D`],[`d`,`D`,{arc:`d`}]]},{name:`inside`,only:`plan`,area:`body`,path:[[`d`,`m`],[`W - d`,`m`,{arc:`d - m`}],[`W - d`,`D - m`],[`d`,`D - m`,{arc:`d - m`}]]},{name:`bottom`,only:`plan`,area:`body`,fill:!1,path:[[`d + 40`,`m + 100`],[`W - d - 40`,`m + 100`,{arc:`d - m - 100`}],[`W - d - 40`,`D - m - 100`],[`d + 40`,`D - m - 100`,{arc:`d - m - 100`}]]},{name:`drain`,area:`metal`,ellipse:[`c`,`d`,28],body:{z:[118,126],edge:2}},{name:`bath in 3D`,only:`3d`,area:`body`,path:[[`d`,0],[`W - d`,0,{arc:`d`}],[`W - d`,`D`],[`d`,`D`,{arc:`d`}]],body:{z:[0,`H`],edge:[14,12],taper:.86,rise:`-(H - 120) * (1 - cos(180 * clamp((d - 22 - hypot(max(0, abs(x - c) - (c - d)), y - d)) / 170, 0, 1))) / 2`}}]},b={format:1,id:`fridge`,name:{en:`Fridge-freezer`,ru:`Холодильник с морозильной камерой`},category:`appliances`,params:{W:{type:`length`,min:540,max:750,default:600,step:10},D:{type:`length`,min:600,max:750,default:660,step:10},H:{type:`length`,min:1500,max:2050,default:1900,step:10}},presets:[{W:540,H:1600},{W:600},{W:700,D:740,H:2e3}],areas:{body:{name:{en:`Doors`,ru:`Двери`},kinds:[`paint`,`metal`],material:`enamel-white`},metal:{name:{en:`Handles`,ru:`Ручки`},kinds:[`metal`],material:`steel`},case:{name:{en:`Case`,ru:`Корпус`},material:`paint-graphite`,fixed:!0}},placement:{backs:!0,clearance:{front:800}},parts:[{let:{f:`D - 36`,s:`H * 0.38`}},{name:`case`,area:`case`,box:[2,0,`W - 2`,`f - 62`],r:4,body:{z:[24,`H`],edge:3}},{name:`door from above`,only:`plan`,area:`body`,box:[0,`f - 60`,`W`,`f`],r:14},{name:`handle from above`,only:`plan`,area:`metal`,box:[38,`f`,66,`D`],r:8},{name:`in 3D`,only:`3d`,group:[{name:`feet`,area:`case`,box:[40,40,`W - 40`,`f - 90`],body:{z:[0,26],edge:2}},{name:`freezer door`,area:`body`,panel:[0,40,`W`,`s - 4`],y:[`f - 60`,`f`],edge:[14,14]},{name:`fridge door`,area:`body`,panel:[0,`s + 4`,`W`,`H - 2`],y:[`f - 60`,`f`],edge:[14,14]},{name:`handles`,area:`metal`,repeat:2,each:{z0:`i == 0 ? s - 330 : s + 70`,z1:`i == 0 ? s - 70 : s + 520`},tube:[[52,`f - 3`,`z0`],[52,`D - 9`,`z0`],[52,`D - 9`,`z1`],[52,`f - 3`,`z1`]],bend:16,d:18}]}]},x={format:1,id:`garden-chair`,name:{en:`Plastic garden chair`,ru:`Пластиковый садовый стул`},category:`seating`,params:{W:{type:`length`,min:540,max:640,default:580,step:10},D:{type:`length`,min:540,max:640,default:590,step:10},H:{type:`length`,min:780,max:900,default:830,step:10}},areas:{all:{name:{en:`Chair`,ru:`Стул`},kinds:[`plastic`,`paint`],material:`plastic-white`}},placement:{backs:!1,clearance:{front:450}},parts:[{let:{c:`W / 2`,r:`c - 24`,cy:`r + 26`,f:`D - 34`,arm:630}},{name:`seat`,area:`all`,path:[[70,150,{r:60,bulge:14}],[`W - 70`,150,{r:60}],[`W - 52`,`f - 10`,{r:60,bulge:16}],[52,`f - 10`,{r:60}]],body:{z:[398,424],edge:9,dome:-8}},{name:`slots`,area:`all`,only:`plan`,repeat:5,each:{x:`c + (i - 2) * 62`},box:[`x - 7`,230,`x + 7`,`f - 130`],r:7},{name:`rim from above`,only:`plan`,area:`all`,path:[[0,`cy`,{arc:`c`}],[`W`,`cy`],[`W - 2`,`D`,{r:24}],[`W - 56`,`D`,{r:24}],[`W - 58`,`cy`,{arc:`58 - c`}],[58,`cy`],[56,`D`,{r:24}],[2,`D`,{r:24}]]},{name:`in 3D`,only:`3d`,area:`all`,group:[{name:`rim`,tube:[[34,`f + 8`,2],[40,`f - 22`,300],[34,`f - 34`,540],[30,`f - 80`,`arm`],[26,`cy + 60`,`arm + 14`],{repeat:13,each:{a:`i * 15 - 90`},points:[[`c + r * sin(a)`,`cy - r * cos(a) + 2`,`arm + 20 + (H - arm - 34) * (1 + cos(2 * a)) / 2`]]},[`W - 26`,`cy + 60`,`arm + 14`],[`W - 30`,`f - 80`,`arm`],[`W - 34`,`f - 34`,540],[`W - 40`,`f - 22`,300],[`W - 34`,`f + 8`,2]],section:[56,22],r:9,edge:4},{name:`back slats`,repeat:7,each:{a:`(i - 3) * 15`},tube:[[`c + (r - 60) * sin(a)`,`cy - (r - 62) * cos(a) + 30`,404],[`c + (r - 20) * sin(a)`,`cy - (r - 20) * cos(a)`,600],[`c + r * sin(a)`,`cy - r * cos(a) + 4`,`arm + 12 + (H - arm - 34) * (1 + cos(2 * a)) / 2`]],section:[40,10],r:4},{name:`back legs`,mirrorX:`c`,tube:[[62,24,6],[84,120,260],[104,176,404]],section:[60,26],r:10,edge:4},{name:`apron`,box:[58,`f - 40`,`W - 58`,`f - 22`],r:6,body:{z:[350,406],edge:5}},{name:`side aprons`,mirrorX:`c`,box:[62,176,78,`f - 26`],r:6,body:{z:[350,406],edge:5}}]}]},S={format:1,id:`hall-bench`,name:{en:`Hall bench with a shelf`,ru:`Скамья для прихожей с полкой`},category:`seating`,params:{W:{type:`length`,min:800,max:1600,default:1160,step:10},D:{type:`length`,min:380,max:520,default:450,step:10},H:{type:`length`,min:780,max:950,default:880,step:10}},presets:[{W:800},{W:1160},{W:1500}],areas:{wood:{name:{en:`Wood`,ru:`Дерево`},kinds:[`paint`,`wood`],material:`paint-navy`},seat:{name:{en:`Seat`,ru:`Сиденье`},kinds:[`wood`,`paint`],material:`oak`}},placement:{backs:!0,clearance:{front:600}},parts:[{let:{t:24,seat:450}},{name:`back`,area:`wood`,box:[`t - 1`,0,`W - t + 1`,20],body:{z:[380,`H - 14`],edge:3,grain:`x`}},{name:`top rail`,area:`wood`,box:[0,0,`W`,46],r:4,body:{z:[`H - 22`,`H`],edge:5,grain:`x`}},{name:`seat`,area:`seat`,box:[0,20,`W`,`D`],r:6,body:{z:[`seat - 24`,`seat`],edge:5,grain:`x`}},{name:`sides from above`,only:`plan`,area:`wood`,mirrorX:`W / 2`,box:[0,20,`t`,220],r:4},{name:`in 3D`,only:`3d`,area:`wood`,group:[{name:`sides`,mirrorX:`W / 2`,group:[{name:`side above`,face:[[1,`seat - 4`],[240,`seat - 4`],[240,`seat + 90`,{r:40}],[190,`seat + 130`,{r:30}],[150,`seat + 200`,{r:60}],[44,`H - 20`],[1,`H - 20`]],y:[`-t`,0],edge:4,rotate:[90,0,0]},{name:`side below`,face:[[2,0],[70,0,{r:4}],[90,70,{r:60}],[`D - 110`,70,{r:60}],[`D - 90`,0,{r:4}],[`D - 24`,0],[`D - 24`,`seat - 22`],[2,`seat - 22`]],y:[`-t - 14`,-14],edge:4,rotate:[90,0,0]}]},{name:`shelf`,box:[`t + 10`,6,`W - t - 10`,`D - 44`],body:{z:[150,172],edge:4,grain:`x`}},{name:`front apron`,box:[`t + 10`,`D - 44`,`W - t - 10`,`D - 24`],body:{z:[`seat - 110`,`seat - 22`],edge:4,grain:`x`}}]}]},C={format:1,id:`kids-corner-bed`,name:{en:`Child's corner bed with soft panels`,ru:`Детская угловая кровать с мягкими панелями`},category:`beds`,params:{W:{type:`length`,min:890,max:1300,default:1e3,step:10},D:{type:`length`,min:1700,max:2200,default:2090,step:10},H:{type:`length`,min:850,max:1200,default:1e3,step:10},board:{type:`toggle`,default:!0,label:{en:`Panels along the wall`,ru:`Борт вдоль стены`}},side:{type:`choice`,values:[`right`,`left`],default:`left`,label:{en:`Wall on the`,ru:`Стена`}}},presets:[{W:900,D:1690},{W:1e3},{W:1300}],areas:{frame:{name:{en:`Upholstery`,ru:`Обивка`},kinds:[`fabric`,`leather`],material:`velvet-blush`},pillow:{name:{en:`Coloured pillow and bolster`,ru:`Цветная подушка и валик`},kinds:[`fabric`],material:`velvet-rose`},bedding:{name:{en:`Sheet and pillows`,ru:`Простыня и подушки`},kinds:[`fabric`],material:`linen-oat`},blanket:{name:{en:`Blanket`,ru:`Одеяло`},kinds:[`fabric`],material:`chenille-cream`},turned:{name:{en:`Turned edge`,ru:`Отворот одеяла`},kinds:[`fabric`],material:`velvet-blush`}},placement:{backs:!0,clearance:{front:300,left:`side == 'left' ? 0 : 600`,right:`side == 'left' ? 600 : 0`}},define:{duvet:[{name:`blanket`,area:`blanket`,path:[[`a`,`fold + 60`,{bulge:-14}],[`b`,`fold + 80`],[`b`,`end`,{r:55,bulge:6}],[`a`,`end`,{r:55}]],body:{z:[`low`,`top + 34`],edge:[40,60],dome:16,wrinkle:2,rise:`11 * sin(x * 0.55 + y * 0.35) + 8 * sin(y * 0.8 - x * 0.3) + 5 * sin(x * 1.3 + y * 0.9)`}},{name:`turned edge`,area:`turned`,path:[[`a - 8`,`fold`,{bulge:-20}],[`b + 8`,`fold + 24`],[`b + 8`,`fold + 250`,{bulge:20}],[`a - 8`,`fold + 226`]],body:{z:[`low + 6`,`top + 54`],edge:[36,60],dome:12,wrinkle:2,rise:`11 * sin(x * 0.55 + y * 0.35) + 8 * sin(y * 0.8 - x * 0.3) + 5 * sin(x * 1.3 + y * 0.9)`}},{name:`long fold`,only:`plan`,let:{w:`b - a`,l:`end - fold - 250`},curve:[[`a + w * 0.12`,`end - l * 0.16`],[`a + w * 0.3`,`end - l * 0.42`],[`a + w * 0.62`,`end - l * 0.62`]]},{name:`short fold`,only:`plan`,let:{w:`b - a`,l:`end - fold - 250`},curve:[[`a + w * 0.7`,`end - l * 0.1`],[`a + w * 0.78`,`end - l * 0.26`],[`a + w * 0.92`,`end - l * 0.4`]]}],panel:[{name:`panel from above`,only:`plan`,box:[`i * w`,0,`(i + 1) * w`,`t`],r:18},{name:`panel`,face:[[`i * w`,0],[`(i + 1) * w`,0],[`(i + 1) * w`,`H - w / 2 - 2`,{arc:`w / 2`}],[`i * w`,`H - w / 2 - 2`]],y:[0,`t`],edge:[20,24],dome:[9,0]}]},parts:[{let:{t:60,b:`board ? t : 0`,R:`W - b`,rim:310,top:445,mid:`(t + D) / 2`}},{name:`all`,flip:`side == 'left'`,group:[{name:`base`,area:`frame`,repeat:2,box:[0,`i == 0 ? t - 2 : mid`,`R`,`i == 0 ? mid : D`],r:8,body:{z:[0,`rim`],edge:7,wrinkle:.5}},{name:`mattress`,area:`bedding`,box:[34,`t + 4`,`R - 12`,`D - 34`],r:40,body:{z:[`rim - 6`,`top`],edge:36,dome:6}},{name:`head panels`,area:`frame`,let:{k:`max(3, round(W / 245))`},repeat:`k`,each:{w:`W / k`},use:`panel`},{name:`wall panels`,area:`frame`,when:`board`,rotate:[90,0,0],move:[`W`,`t`],group:[{name:`wall panel`,let:{k:`round((D - t) / 245)`},repeat:`k`,each:{w:`(D - t) / k`},use:`panel`}]},{name:`bolster from above`,only:`plan`,area:`pillow`,box:[44,`t + 8`,`R - 24`,`t + 168`],r:60},{name:`bolster`,area:`pillow`,bar:[44,`t + 88`,`top + 80`,`R - 24`,`t + 88`,`top + 80`],d:160,edge:24},{name:`coloured pillow`,area:`pillow`,pillow:[235,330,380,380],seed:5,body:{z:`top + 4`,thick:140,prop:52}},{name:`big pillow`,area:`bedding`,pillow:[`R - 285`,410,`min(R - 360, 540)`,420],seed:8,creases:!0,body:{z:`top + 4`,thick:150,prop:50}},{name:`small pillow`,area:`turned`,pillow:[`R - 440`,580,`min(R - 300, 480)`,330],seed:14,rotate:[6,`R - 440`,580],body:{z:`top + 4`,thick:130,prop:50}},{let:{a:22,b:`R - 6`,fold:820,end:`D - 18`,low:`rim + 3`},name:`bedclothes`,use:`duvet`}]}]},w={format:1,id:`kitchen-island`,name:{en:`Kitchen island with a breakfast bar`,ru:`Кухонный остров с барной стороной`},category:`kitchen`,params:{W:{type:`length`,min:1400,max:3e3,default:2e3,step:10},D:{type:`length`,min:850,max:1200,default:1e3,step:10},H:{type:`length`,min:850,max:950,default:900,step:10},hob:{type:`toggle`,default:!0,label:{en:`Hob`,ru:`Варочная панель`}}},presets:[{W:1600,D:900},{W:2e3},{W:2600,D:1100}],areas:{front:{name:{en:`Fronts`,ru:`Фасады`},kinds:[`paint`,`wood`],material:`paint-navy`},top:{name:{en:`Worktop`,ru:`Столешница`},kinds:[`stone`,`wood`],material:`marble-white`},metal:{name:{en:`Handles and tap`,ru:`Ручки и кран`},kinds:[`metal`],material:`chrome`},glass:{name:{en:`Hob`,ru:`Варочная панель`},material:`glass-black`,fixed:!0},ring:{name:{en:`Rings`,ru:`Конфорки`},material:`paint-graphite`,fixed:!0},plinth:{name:{en:`Plinth`,ru:`Цоколь`},material:`plastic-black`,fixed:!0}},placement:{backs:!1,clearance:{front:900,back:900,left:900,right:900}},define:{hob:[{name:`hob`,area:`glass`,box:[`x - 290`,`yb`,`x + 290`,`yb + 510`],r:8,body:{z:[`H - 0.5`,`H + 5`],edge:2}},{name:`rings`,area:`ring`,repeat:4,ellipse:[`x + (i % 2 == 0 ? -140 : 140)`,`yb + (i < 2 ? 140 : 350)`,`i == 0 || i == 3 ? 105 : 80`],body:{z:[`H + 4`,`H + 5.6`],edge:.4}}]},parts:[{note:`drawers face the front, the bar with its overhang is at the back`,let:{t:40,o:20,bar:300,n:`round((W - 2 * o) / 640)`,cw:`(W - 2 * o) / n`,pl:90,z1:`H - t`}},{name:`worktop`,area:`top`,box:[0,0,`W`,`D`],r:4,body:{z:[`H - t`,`H`],edge:3}},{name:`base from above`,only:`plan`,dashed:!0,area:`front`,fill:!1,box:[`o`,`bar`,`W - o`,`D - o`]},{name:`hob`,when:`hob`,overhang:!0,group:[{let:{x:`W * 0.3`,yb:`D - 570`},name:`hob`,use:`hob`}]},{name:`in 3D`,only:`3d`,group:[{name:`case`,area:`front`,box:[`o`,`bar`,`W - o`,`D - o - 40`],body:{z:[`pl`,`z1 + 1`],edge:1}},{name:`back slats`,area:`front`,repeat:`round((W - 2 * o) / 60)`,each:{p:`(W - 2 * o) / round((W - 2 * o) / 60)`},box:[`o + i * p + 5`,`bar - 14`,`o + (i + 1) * p - 5`,`bar + 1`],body:{z:[`pl`,`z1 + 1`],edge:5}},{name:`plinth`,area:`plinth`,box:[`o + 40`,`bar + 40`,`W - o - 40`,`D - o - 80`],body:{z:[0,`pl + 1`],edge:1}},{name:`units`,repeat:`n`,as:`k`,each:{x:`o + k * cw`},group:[{name:`drawers`,repeat:3,each:{za:`pl + 2 + (z1 - 4 - pl) * (i == 0 ? 0 : i == 1 ? 0.4 : 0.8)`,zb:`pl - 1 + (z1 - 4 - pl) * (i == 0 ? 0.4 : i == 1 ? 0.8 : 1)`},group:[{name:`drawer`,area:`front`,panel:[`x + 1.5`,`za`,`x + cw - 1.5`,`zb`],y:[`D - o - 41`,`D - o - 20`],edge:1.5},{name:`handle`,area:`metal`,tube:[[`x + cw / 2 - 90`,`D - o - 22`,`zb - 42`],[`x + cw / 2 - 90`,`D - o`,`zb - 42`],[`x + cw / 2 + 90`,`D - o`,`zb - 42`],[`x + cw / 2 + 90`,`D - o - 22`,`zb - 42`]],bend:5,d:10}]}]}]}]},T={format:1,id:`kitchen-run`,name:{en:`Kitchen run with sink and hob`,ru:`Кухонная линия с мойкой и плитой`},category:`kitchen`,params:{W:{type:`length`,min:1200,max:4200,default:2400,step:10},D:{type:`length`,min:580,max:700,default:600,step:10},H:{type:`length`,min:850,max:950,default:900,step:10},sink:{type:`toggle`,default:!0,label:{en:`Sink`,ru:`Мойка`}},hob:{type:`toggle`,default:!0,label:{en:`Hob and oven`,ru:`Плита и духовка`}}},presets:[{W:1800},{W:2400},{W:3e3},{W:3600}],areas:{front:{name:{en:`Fronts`,ru:`Фасады`},kinds:[`paint`,`wood`],material:`paint-sage`},top:{name:{en:`Worktop`,ru:`Столешница`},kinds:[`stone`,`wood`],material:`oak`},metal:{name:{en:`Handles and tap`,ru:`Ручки и кран`},kinds:[`metal`],material:`chrome`},glass:{name:{en:`Hob`,ru:`Варочная панель`},material:`glass-black`,fixed:!0},ring:{name:{en:`Rings`,ru:`Конфорки`},material:`paint-graphite`,fixed:!0},basin:{name:{en:`Bowl`,ru:`Чаша`},material:`paint-graphite`,fixed:!0},plinth:{name:{en:`Plinth`,ru:`Цоколь`},material:`plastic-black`,fixed:!0}},placement:{backs:!0,clearance:{front:800}},define:{sink:[{name:`rim`,area:`metal`,box:[`x - 280`,`yb`,`x + 280`,`yb + 430`],r:40,body:{z:[`H - 0.5`,`H + 3`],edge:1.4}},{name:`bowl`,area:`basin`,box:[`x - 256`,`yb + 60`,`x + 256`,`yb + 410`],r:50,body:{z:[`H + 1`,`H + 3.8`],edge:.4}},{name:`drain`,area:`metal`,ellipse:[`x`,`yb + 235`,38],body:{z:[`H + 3`,`H + 4.6`],edge:.4}},{name:`tap`,only:`3d`,area:`metal`,tube:[[`x`,`yb + 32`,`H`],[`x`,`yb + 32`,`H + 230`],[`x`,`yb + 60`,`H + 290`],[`x`,`yb + 120`,`H + 305`],[`x`,`yb + 175`,`H + 280`],[`x`,`yb + 190`,`H + 225`]],d:24,edge:3},{name:`lever`,only:`3d`,area:`metal`,bar:[`x + 8`,`yb + 32`,`H + 70`,`x + 62`,`yb + 32`,`H + 92`],d:12,edge:3},{name:`tap from above`,only:`plan`,area:`metal`,path:[[`x - 12`,`yb + 24`,{r:12}],[`x + 12`,`yb + 24`,{r:12}],[`x + 12`,`yb + 196`,{r:12}],[`x - 12`,`yb + 196`,{r:12}]]}],hob:[{name:`hob`,area:`glass`,box:[`x - 290`,`yb`,`x + 290`,`yb + 510`],r:8,body:{z:[`H - 0.5`,`H + 5`],edge:2}},{name:`rings`,area:`ring`,repeat:4,ellipse:[`x + (i % 2 == 0 ? -140 : 140)`,`yb + (i < 2 ? 140 : 350)`,`i == 0 || i == 3 ? 105 : 80`],body:{z:[`H + 4`,`H + 5.6`],edge:.4}}]},parts:[{let:{t:38,n:`round(W / 600)`,cw:`W / n`,pl:100,si:`floor((n - 1) / 4)`,ho:`n <= 3 ? n - 1 : n - 2`,z1:`H - t`}},{name:`worktop`,area:`top`,box:[0,0,`W`,`D`],body:{z:[`H - t`,`H`],edge:3,grain:`x`}},{name:`fronts from above`,only:`plan`,area:`front`,line:[0,`D - 24`,`W`,`D - 24`]},{name:`sink`,when:`sink`,overhang:!0,group:[{let:{x:`(si + 0.5) * cw`,yb:80},name:`sink`,use:`sink`}]},{name:`hob`,when:`hob`,overhang:!0,group:[{let:{x:`(ho + 0.5) * cw`,yb:48},name:`hob`,use:`hob`}]},{name:`in 3D`,only:`3d`,group:[{name:`cases`,area:`front`,box:[2,2,`W - 2`,`D - 46`],body:{z:[`pl`,`z1 + 1`],edge:1}},{name:`plinth`,area:`plinth`,box:[6,30,`W - 6`,`D - 90`],body:{z:[0,`pl + 1`],edge:1}},{name:`units`,repeat:`n`,as:`k`,each:{x:`k * cw`,oven:`hob && k == ho`,drawers:`k != ho && k != si`},group:[{name:`doors`,area:`front`,when:`!oven && !drawers`,repeat:1,panel:[`x + 1.5`,`pl + 2`,`x + cw - 1.5`,`z1 - 4`],y:[`D - 47`,`D - 26`],edge:1.5},{name:`door handle`,area:`metal`,when:`!oven && !drawers`,tube:[[`x + cw / 2 - 80`,`D - 28`,`z1 - 46`],[`x + cw / 2 - 80`,`D - 6`,`z1 - 46`],[`x + cw / 2 + 80`,`D - 6`,`z1 - 46`],[`x + cw / 2 + 80`,`D - 28`,`z1 - 46`]],bend:5,d:10},{name:`drawers`,when:`!oven && drawers`,repeat:3,each:{za:`pl + 2 + (z1 - 4 - pl) * (i == 0 ? 0 : i == 1 ? 0.4 : 0.8)`,zb:`pl - 1 + (z1 - 4 - pl) * (i == 0 ? 0.4 : i == 1 ? 0.8 : 1)`},group:[{name:`drawer`,area:`front`,panel:[`x + 1.5`,`za`,`x + cw - 1.5`,`zb`],y:[`D - 47`,`D - 26`],edge:1.5},{name:`drawer handle`,area:`metal`,tube:[[`x + cw / 2 - 80`,`D - 28`,`zb - 42`],[`x + cw / 2 - 80`,`D - 6`,`zb - 42`],[`x + cw / 2 + 80`,`D - 6`,`zb - 42`],[`x + cw / 2 + 80`,`D - 28`,`zb - 42`]],bend:5,d:10}]},{name:`oven`,when:`oven`,group:[{name:`drawer`,area:`front`,panel:[`x + 1.5`,`pl + 2`,`x + cw - 1.5`,`z1 - 608`],y:[`D - 47`,`D - 26`],edge:1.5},{name:`controls`,area:`metal`,panel:[`x + 3`,`z1 - 106`,`x + cw - 3`,`z1 - 6`],y:[`D - 47`,`D - 24`],edge:2},{name:`display`,area:`glass`,panel:[`x + cw / 2 - 70`,`z1 - 76`,`x + cw / 2 + 70`,`z1 - 36`],y:[`D - 26`,`D - 23`],edge:.5},{name:`knobs`,area:`metal`,repeat:2,each:{kx:`x + cw / 2 + (i == 0 ? -170 : 170)`},bar:[`kx`,`D - 25`,`z1 - 56`,`kx`,`D - 4`,`z1 - 56`],d:40,edge:3},{name:`oven door`,area:`glass`,panel:[`x + 3`,`z1 - 604`,`x + cw - 3`,`z1 - 110`],y:[`D - 47`,`D - 24`],edge:3},{name:`oven handle`,area:`metal`,tube:[[`x + 70`,`D - 26`,`z1 - 150`],[`x + 70`,`D - 2`,`z1 - 150`],[`x + cw - 70`,`D - 2`,`z1 - 150`],[`x + cw - 70`,`D - 26`,`z1 - 150`]],bend:6,d:14}]}]}]}]},E={format:1,id:`leather-ottoman`,name:{en:`Leather ottoman of three cushions`,ru:`Кожаный пуф из трёх подушек`},category:`seating`,params:{W:{type:`length`,min:600,max:1e3,default:880,step:10},D:{type:`length`,min:500,max:750,default:620,step:10},H:{type:`length`,min:400,max:520,default:460,step:10}},presets:[{W:600,D:600},{W:880}],areas:{cloth:{name:{en:`Upholstery`,ru:`Обивка`},kinds:[`leather`,`fabric`],material:`leather-black`},legs:{name:{en:`Feet`,ru:`Ножки`},kinds:[`wood`,`metal`],material:`ash-black`}},placement:{backs:!1},parts:[{let:{b:62,t:`(H - b - 20) / 3`}},{name:`cushions`,area:`cloth`,box:[0,0,`W`,`D`],r:56,bulge:0,body:[{z:[`b`,`b + t + 8`],edge:[40,40],belly:8,inset:8,wrinkle:1.4},{z:[`b + t - 8`,`b + 2 * t + 8`],edge:[44,44],belly:9,inset:4,wrinkle:1.4},{z:[`b + 2 * t - 8`,`H - 18`],edge:[48,50],dome:22,belly:9,piping:7,wrinkle:1.4}]},{name:`seam`,only:`plan`,box:[46,46,`W - 46`,`D - 46`],r:44,fill:!1},{name:`middle seam`,only:`plan`,when:`W >= 700`,line:[`W / 2`,46,`W / 2`,`D - 46`]},{name:`feet`,only:`3d`,area:`legs`,repeat:4,each:{x:`i % 2 == 0 ? 74 : W - 74`,y:`i < 2 ? 74 : D - 74`},box:[`x - 34`,`y - 34`,`x + 34`,`y + 34`],body:{z:[0,76],edge:3,taper:.8}}]},D={format:1,id:`loft-table`,name:{en:`Loft dining table`,ru:`Обеденный стол лофт`},category:`tables`,params:{W:{type:`length`,min:1200,max:2400,default:1800,step:10},D:{type:`length`,min:750,max:1100,default:900,step:10},H:{type:`length`,min:720,max:790,default:770,step:10}},presets:[{W:1400,D:800},{W:1600,D:800},{W:1800,D:900},{W:2200,D:1e3}],areas:{top:{name:{en:`Top`,ru:`Столешница`},kinds:[`wood`,`stone`],material:`oak-grey`},legs:{name:{en:`Frames`,ru:`Опоры`},kinds:[`metal`,`paint`],material:`steel-black`}},placement:{backs:!1,clearance:{back:700,right:700,front:700,left:700}},parts:[{let:{T:38,c:`D / 2`,fx:`clamp(W * 0.1, 130, 220)`,up:`D * 0.4`,down:`D * 0.3`,wide:80,thick:45}},{name:`top`,area:`top`,box:[0,0,`W`,`D`],r:3,body:{z:[`H - T`,`H`],edge:2.5,grain:`x`}},{name:`frame below`,only:`plan`,dashed:!0,fill:!1,box:[`fx - wide / 2`,`c - up`,`fx + wide / 2`,`c + up`],mirrorX:`W / 2`},{name:`in 3D`,only:`3d`,area:`legs`,mirrorX:`W / 2`,group:[{name:`post`,repeat:2,each:{s:`i == 0 ? -1 : 1`},bar:[`fx`,`c + s * (down - thick / 2)`,0,`fx`,`c + s * (up - thick / 2)`,`H - T`],section:[`wide`,`thick`],r:2,edge:1.5},{name:`floor bar`,box:[`fx - wide / 2 + 1`,`c - down + 10`,`fx + wide / 2 - 1`,`c + down - 10`],body:{z:[.5,`thick`],edge:1.5}},{name:`top bar`,box:[`fx - wide / 2 + 1`,`c - up + 10`,`fx + wide / 2 - 1`,`c + up - 10`],body:{z:[`H - T - 30`,`H - T`],edge:1.5}}]}]},O={format:1,id:`low-sofa`,name:{en:`Low open sofa`,ru:`Низкий открытый диван`},category:`seating`,params:{W:{type:`length`,min:2300,max:3400,default:2780,step:10},D:{type:`length`,min:1300,max:1800,default:1560,step:10},H:{type:`length`,min:650,max:850,default:750,step:10},arm:{type:`choice`,values:[`left`,`right`],default:`right`,label:{en:`Arm`,ru:`Подлокотник`}},pillows:{type:`count`,min:0,max:2,default:2,label:{en:`Pillows`,ru:`Подушки`}}},presets:[{W:2400,D:1400},{W:2780,D:1560},{W:3200,D:1700}],areas:{upholstery:{name:{en:`Upholstery`,ru:`Обивка`},kinds:[`fabric`,`leather`],material:`chenille-taupe`},pillows:{name:{en:`Pillows`,ru:`Подушки`},kinds:[`fabric`,`leather`],material:`chenille-taupe`},feet:{name:{en:`Feet`,ru:`Опоры`},kinds:[`plastic`,`wood`,`metal`],material:`plastic-black`}},placement:{backs:!0,clearance:{front:450}},parts:[{note:`Drawn with the arm on the right and the open end on the left. M: where the two seats meet; A: where the arm starts; open: how far the seat runs past the back`,let:{A:`W - 270`,M:`A - clamp(A * 0.45, 920, 1250)`,open:295,back:246,F:`clamp(D * 0.58, 820, 980)`,G:`F + 145`,rim:372,foot:30}},{name:`sofa`,flip:`arm == 'left'`,group:[{name:`long seat`,area:`upholstery`,box:[0,0,`M`,`F`],r:80,body:{z:[`foot`,`rim`],edge:[26,22],belly:16,dome:46,piping:7,inset:1}},{name:`deep seat`,area:`upholstery`,box:[`M`,0,`A`,`D`],r:80,body:{z:[`foot`,`rim`],edge:[26,22],belly:16,dome:50,piping:7,inset:1}},{name:`long back`,area:`upholstery`,box:[`open`,0,`M`,`back`],r:70,body:{z:[`rim - 30`,`H - 12`],edge:[26,24],belly:12,dome:14,piping:7,inset:1}},{name:`deep back`,area:`upholstery`,box:[`M`,0,`A`,`back`],r:70,body:{z:[`rim - 30`,`H - 12`],edge:[26,24],belly:12,dome:14,piping:7,inset:1}},{name:`arm`,area:`upholstery`,box:[`A`,0,`W`,`G`],r:80,body:{z:[`foot`,540],edge:[34,30],belly:18,dome:30,piping:7,inset:1}},{name:`middle pillow`,area:`pillows`,when:`pillows >= 1`,let:{x:`M - 210`},pillow:[`x`,385,440,250],seed:4,rotate:[-7,`x`,385]},{name:`arm pillow`,area:`pillows`,when:`pillows >= 2`,let:{x:`A - 200`},pillow:[`x`,420,420,260],seed:9,rotate:[40,`x`,420]},{name:`in 3D`,only:`3d`,group:[{name:`feet`,area:`feet`,repeat:8,each:{x:`i < 2 ? 130 : i < 4 ? M - 110 : i == 4 ? M + 130 : i == 5 ? A - 130 : W - 135`,y:`i == 4 || i == 5 ? D - 130 : i % 2 == 0 ? 120 : i == 7 ? G - 130 : F - 120`},bar:[`x`,`y`,0,`x`,`y`,`foot + 6`],d:[60,66]},{name:`middle pillow`,overhang:!0,area:`pillows`,when:`pillows >= 1`,let:{x:`M - 230`},pillow:[`x`,`back + 222`,480,450],seed:4,body:{z:`rim - 24`,thick:150,prop:66,spin:5},rotate:[-8,`x`,`back`]},{name:`arm pillow`,overhang:!0,area:`pillows`,when:`pillows >= 2`,let:{x:`A - 225`},pillow:[`x`,`back + 215`,480,450],seed:9,body:{z:`rim - 10`,thick:150,prop:66,spin:-6},rotate:[6,`x`,`back + 60`]}]}]}]},k={format:1,id:`metal-bar-stool`,name:{en:`Metal bar stool with a low back`,ru:`Металлический барный стул`},category:`seating`,params:{W:{type:`length`,min:400,max:500,default:440,step:10},D:{type:`length`,min:400,max:500,default:440,step:10},H:{type:`length`,min:850,max:1080,default:980,step:10}},presets:[{H:880},{H:980}],areas:{seat:{name:{en:`Seat`,ru:`Сиденье`},kinds:[`paint`,`metal`,`wood`],material:`paint-sage`},legs:{name:{en:`Legs`,ru:`Ножки`},kinds:[`paint`,`metal`,`wood`],material:`paint-sage`}},placement:{backs:!1,clearance:{front:450}},parts:[{let:{c:`W / 2`,seat:`H - 235`,k:6}},{name:`legs from above`,only:`plan`,area:`legs`,repeat:4,each:{x:`i % 2 == 0 ? 19 : W - 19`,y:`i < 2 ? 19 : D - 19`},box:[`x - 19`,`y - 19`,`x + 19`,`y + 19`],r:8},{name:`seat`,area:`seat`,box:[22,22,`W - 22`,`D - 22`],r:90,bulge:[6,6,10,6],body:{z:[`seat - 26`,`seat`],edge:9,dome:-8}},{name:`back from above`,only:`plan`,area:`seat`,path:[[40,64,{r:6,bulge:34}],[`W - 40`,64,{r:6}],[`W - 48`,78,{r:6,bulge:-34}],[48,78,{r:6}]]},{name:`in 3D`,only:`3d`,group:[{name:`back`,area:`seat`,group:[{name:`back plate`,face:[[`c - 172`,`seat - 20`],[`c + 172`,`seat - 20`],[`c + 172`,`seat + 70`,{arc:`H - seat - 74`}],[`c - 172`,`seat + 70`]],y:[30,37],edge:3,wrap:34},{name:`back rim`,tube:[[`c - 172`,68,`seat - 18`],[`c - 172`,68,`seat + 60`],{repeat:11,each:{a:`i * 18`},points:[[`c - 172 * cos(a)`,`36 + 32 * cos(a) * cos(a)`,`seat + 70 + (H - seat - 78) * sin(a)`]]},[`c + 172`,68,`seat + 60`],[`c + 172`,68,`seat - 18`]],d:15}]},{name:`legs`,area:`legs`,repeat:4,each:{sx:`i % 2 == 0 ? -1 : 1`,sy:`i < 2 ? -1 : 1`,o:`(seat - 10) * 0.05`},bar:[`c + sx * (c - 18)`,`D / 2 + sy * (D / 2 - 18)`,0,`c + sx * (c - 18 - o)`,`D / 2 + sy * (D / 2 - 18 - o)`,`seat - 10`],section:[32,32],r:8,edge:2},{name:`rails`,area:`legs`,repeat:2,as:`k2`,each:{z:`k2 == 0 ? seat * 0.32 : seat * 0.6`,o:`z * 0.05 + 18`},group:[{name:`front and back rail`,repeat:2,each:{y:`i == 0 ? o : D - o`},bar:[`o`,`y`,`z`,`W - o`,`y`,`z`],section:[8,26],r:2},{name:`side rail`,repeat:2,each:{x:`i == 0 ? o : W - o`},bar:[`x`,`o`,`z + 26`,`x`,`D - o`,`z + 26`],section:[8,26],r:2}]}]}]},A={format:1,id:`modular-sofa`,name:{en:`Quilted modular sofa`,ru:`Модульный стёганый диван`},category:`seating`,params:{W:{type:`length`,min:1600,max:4700,default:3630,step:10},D:{type:`length`,min:930,max:1800,default:1650,step:10},H:{type:`length`,min:620,max:800,default:700,step:10},deep:{type:`choice`,values:[`left`,`right`],default:`left`,label:{en:`Deep side`,ru:`Глубокая сторона`}},pillows:{type:`toggle`,default:!0,label:{en:`Pillows`,ru:`Подушки`}}},presets:[{W:1650,D:990},{W:2640,D:990},{W:2640,D:1320},{W:3630,D:1650},{W:4620,D:1650}],areas:{upholstery:{name:{en:`Upholstery`,ru:`Обивка`},kinds:[`fabric`,`leather`],material:`chenille-cream`},pillows:{name:{en:`Pillows`,ru:`Подушки`},kinds:[`fabric`,`leather`],material:`chenille-cream`},round:{name:{en:`Round pillow`,ru:`Круглая подушка`},kinds:[`fabric`,`leather`],material:`velvet-ochre`},feet:{name:{en:`Feet`,ru:`Опоры`},kinds:[`plastic`,`wood`,`metal`],material:`plastic-black`}},placement:{backs:!0,clearance:{front:450}},define:{seat:[{let:{nx:`max(1, round((x1 - x0) / 330))`,ny:`max(1, round((y1 - y0) / 330))`}},{name:`seat`,box:[`x0`,`y0`,`x1`,`y1`],r:42,body:{z:[28,`rim`],edge:[50,62],belly:20,dome:14,tuft:[`nx`,`ny`],pull:23,inset:1}},{name:`stitches`,only:`plan`,repeat:`(nx - 1) * (ny - 1)`,each:{sx:`x0 + (i % (nx - 1) + 1) * (x1 - x0) / nx`,sy:`y0 + (floor(i / (nx - 1)) + 1) * (y1 - y0) / ny`},group:[{path:[[`sx - 60`,`sy`,{bulge:5}],[`sx`,`sy`,{bulge:5}],[`sx + 60`,`sy`]],closed:!1},{path:[[`sx`,`sy - 60`,{bulge:5}],[`sx`,`sy`,{bulge:5}],[`sx`,`sy + 60`]],closed:!1}]},{name:`feet`,only:`3d`,area:`feet`,repeat:4,bar:[`i % 2 == 0 ? x0 + 130 : x1 - 130`,`i < 2 ? y0 + 130 : y1 - 130`,0,`i % 2 == 0 ? x0 + 130 : x1 - 130`,`i < 2 ? y0 + 130 : y1 - 130`,34],d:[60,66]}]},parts:[{note:`Everything stands on a grid of 33 cm: u is its step from back to front. The depth decides the plan: 3 steps is a straight sofa, 4 gives it a deep seat, 5 adds loose blocks. L: where the left arm starts`,let:{rows:`D >= 1480 ? 5 : D >= 1160 ? 4 : 3`,u:`D / rows`,side:`rows == 5 && W >= 2950`,L:`side ? 990 : 0`,a:330,rim:392,n:`max(1, round((W - L - 2 * a) / 990))`,m:`(W - L - 2 * a) / n`,first:`rows == 4 || side ? 4 * u : 3 * u`}},{name:`sofa`,flip:`deep == 'right'`,area:`upholstery`,group:[{name:`end block`,when:`side`,let:{x0:0,y0:`u`,x1:`L`,y1:`3 * u`},use:`seat`},{name:`front block`,when:`rows == 5`,let:{x0:`side ? L + a - 990 : a`,y0:`3 * u`,x1:`side ? L + a : a + m`,y1:`D`},use:`seat`},{name:`seats`,repeat:`n`,each:{x0:`L + a + i * m`,y0:`u`,x1:`x0 + m`,y1:`i == 0 ? first : 3 * u`},use:`seat`},{name:`backs`,repeat:`n`,box:[`L + a + i * m`,0,`L + a + (i + 1) * m`,`u`],r:42,body:{z:[28,`H - 10`],edge:[90,105],belly:16,dome:8,tuft:[`round(m / 330)`,1],pull:13,inset:1}},{name:`arms`,repeat:2,each:{x:`i == 0 ? L : W - a`},box:[`x`,0,`x + a`,`3 * u`],r:42,body:{z:[28,`H - 120`],edge:[66,78],belly:18,dome:8,tuft:[1,3],pull:13,inset:1}},{name:`pillows`,area:`pillows`,when:`pillows`,repeat:`n`,each:{x:`L + a + (i + 0.42) * m`},pillow:[`x`,`u + 120`,500,250],seed:`i + 2`,rotate:[`i % 2 == 0 ? 5 : -5`,`x`,`u + 120`]},{name:`round pillow`,area:`round`,when:`pillows && n > 1`,ellipse:[`W - a - 170`,`u + 150`,170,100],rotate:[38,`W - a - 170`,`u + 150`]},{name:`feet`,only:`3d`,area:`feet`,repeat:`2 * n + 8`,each:{x:`i < 4 ? L + (i % 2 == 0 ? 85 : a - 85) : i < 8 ? W - (i % 2 == 0 ? 85 : a - 85) : L + a + (floor((i - 8) / 2) + 0.5) * m`,y:`i < 8 ? (i % 4 < 2 ? 100 : 3 * u - 100) : i % 2 == 0 ? 90 : u - 90`},bar:[`x`,`y`,0,`x`,`y`,34],d:[60,66]},{name:`in 3D`,only:`3d`,when:`pillows`,group:[{name:`pillows`,overhang:!0,area:`pillows`,repeat:`n`,each:{x:`L + a + (i + 0.42) * m`},pillow:[`x`,`u + 212`,560,520],seed:`i + 2`,body:{z:`rim - 32`,thick:180,prop:72,spin:`i % 2 == 0 ? 2 : -2`},rotate:[`i % 2 == 0 ? 5 : -5`,`x`,`u`]},{name:`round pillow`,overhang:!0,area:`round`,when:`n > 1`,ellipse:[`W - a - 185`,`u + 190`,190],body:{z:[`rim + 4`,`rim + 48`],edge:[22,22],dome:[64,64],prop:60},rotate:[36,`W - a - 185`,`u + 100`]}]}]}]},j={format:1,id:`nesting-tables`,name:{en:`Two nesting round tables`,ru:`Два круглых столика «матрёшка»`},category:`tables`,params:{W:{type:`length`,min:900,max:1150,default:1050,step:10},D:{type:`length`,min:650,max:800,default:700,step:10},H:{type:`length`,min:420,max:560,default:480,step:10}},areas:{top:{name:{en:`Large top`,ru:`Большая столешница`},kinds:[`wood`,`stone`,`paint`],material:`walnut`},small:{name:{en:`Small top`,ru:`Малая столешница`},kinds:[`stone`,`wood`,`paint`],material:`marble-white`},legs:{name:{en:`Legs`,ru:`Ножки`},kinds:[`metal`,`wood`],material:`brass`}},placement:{backs:!1,clearance:{front:400,back:400,left:400,right:400}},parts:[{let:{R:`D * 0.42`,r2:`min(W * 0.26, D * 0.4)`,h2:`H - 90`}},{name:`small table`,group:[{name:`small top`,area:`small`,ellipse:[`W - r2`,`D - r2`,`r2`],body:{z:[`h2 - 20`,`h2`],edge:5}},{name:`small legs`,only:`3d`,area:`legs`,repeat:3,each:{a:`30 + i * 120`},bar:[`W - r2 + (r2 - 14) * cos(a)`,`D - r2 + (r2 - 14) * sin(a)`,0,`W - r2 + (r2 - 50) * cos(a)`,`D - r2 + (r2 - 50) * sin(a)`,`h2 - 19`],d:18}]},{name:`large table`,group:[{name:`large top`,area:`top`,ellipse:[`R`,`R`,`R`],body:{z:[`H - 22`,`H`],edge:6}},{name:`large legs`,only:`3d`,area:`legs`,repeat:3,each:{a:`90 + i * 120`},bar:[`R + (R - 14) * cos(a)`,`R + (R - 14) * sin(a)`,0,`R + (R - 60) * cos(a)`,`R + (R - 60) * sin(a)`,`H - 21`],d:18}]}]},ee={format:1,id:`oak-bed`,name:{en:`Oak bed with a slanted headboard`,ru:`Кровать из дуба с наклонным изголовьем`},category:`beds`,params:{W:{type:`length`,min:1030,max:2130,default:1730,step:10},D:{type:`length`,min:2130,max:2330,default:2230,step:10},H:{type:`length`,min:800,max:1e3,default:875,step:5}},presets:[{W:1330},{W:1530},{W:1730},{W:1930},{W:2130}],areas:{frame:{name:{en:`Frame`,ru:`Каркас`},kinds:[`wood`,`paint`],material:`oak`},cushions:{name:{en:`Headboard cushions`,ru:`Подушки изголовья`},kinds:[`fabric`,`leather`],material:`linen-oat`},bedding:{name:{en:`Sheet and pillows`,ru:`Простыня и подушки`},kinds:[`fabric`],material:`cotton-white`},blanket:{name:{en:`Blanket`,ru:`Одеяло`},kinds:[`fabric`],material:`cotton-grey`},turned:{name:{en:`Turned edge`,ru:`Отворот одеяла`},kinds:[`fabric`],material:`cotton-grey`}},placement:{backs:!0,clearance:{left:600,right:600,front:600}},define:{duvet:[{name:`blanket`,area:`blanket`,path:[[`a`,`fold + 60`,{bulge:-14}],[`b`,`fold + 80`],[`b`,`end`,{r:55,bulge:6}],[`a`,`end`,{r:55}]],body:{z:[`low`,`top + 34`],edge:[40,60],dome:16,wrinkle:2,rise:`11 * sin(x * 0.55 + y * 0.35) + 8 * sin(y * 0.8 - x * 0.3) + 5 * sin(x * 1.3 + y * 0.9)`}},{name:`turned edge`,area:`turned`,path:[[`a - 8`,`fold`,{bulge:-20}],[`b + 8`,`fold + 24`],[`b + 8`,`fold + 250`,{bulge:20}],[`a - 8`,`fold + 226`]],body:{z:[`low + 6`,`top + 54`],edge:[36,60],dome:12,wrinkle:2,rise:`11 * sin(x * 0.55 + y * 0.35) + 8 * sin(y * 0.8 - x * 0.3) + 5 * sin(x * 1.3 + y * 0.9)`}},{name:`long fold`,only:`plan`,let:{w:`b - a`,l:`end - fold - 250`},curve:[[`a + w * 0.12`,`end - l * 0.16`],[`a + w * 0.3`,`end - l * 0.42`],[`a + w * 0.62`,`end - l * 0.62`]]},{name:`short fold`,only:`plan`,let:{w:`b - a`,l:`end - fold - 250`},curve:[[`a + w * 0.7`,`end - l * 0.1`],[`a + w * 0.78`,`end - l * 0.26`],[`a + w * 0.92`,`end - l * 0.4`]]}]},parts:[{note:`the mattress is 130 narrower than the bed, and 100 of it lies below the rail`,let:{s:28,rail:26,z0:150,z1:325,top:445,x0:65,n:`W >= 1400 ? 2 : 1`,cw:`(W - 2 * s) / n`,slot:`(W - 2 * x0) / n`,pw:`min(slot - 40, 720)`}},{name:`frame from above`,only:`plan`,area:`frame`,box:[`s`,120,`W - s`,`D`],r:4},{name:`mattress`,area:`bedding`,box:[`x0`,195,`W - x0`,`D - 34`],r:30,body:{z:[228,`top`],edge:36,dome:6}},{name:`headboard`,only:`plan`,area:`cushions`,repeat:`n`,box:[`s + i * cw`,14,`s + (i + 1) * cw`,190],r:14},{name:`side posts from above`,only:`plan`,area:`frame`,box:[0,0,`s`,335],r:3,mirrorX:`W / 2`},{name:`front legs from above`,only:`plan`,area:`frame`,box:[6,`D - 260`,`s`,`D - 93`],mirrorX:`W / 2`},{name:`leaning headboard`,only:`3d`,let:{tilt:`atan2(120, H - 312)`,l:`(H - 312) / cos(tilt)`},lean:[`tilt`,215,300],group:[{name:`back board`,area:`frame`,panel:[`s - 1`,270,`W - s + 1`,`300 + l`],y:[124,142],edge:2,grain:`x`},{name:`cushion`,area:`cushions`,repeat:`n`,panel:[`s + i * cw + 1`,300,`s + (i + 1) * cw - 1`,`296 + l`],y:[141,215],r:34,edge:[26,30],dome:[14,0],belly:3}]},{name:`bolster`,area:`bedding`,repeat:`n`,each:{c:`x0 + (i + 0.5) * slot`},group:[{name:`bolster from above`,only:`plan`,box:[`c - pw / 2 - 14`,205,`c + pw / 2 + 14`,370],r:60},{name:`bolster`,bar:[`c - pw / 2 - 14`,292,`top + 84`,`c + pw / 2 + 14`,292,`top + 84`],d:170,edge:26}]},{name:`pillows`,area:`bedding`,repeat:`n`,pillow:[`x0 + (i + 0.5) * slot`,500,`pw`,480],seed:`i + 4`,creases:!0,body:{z:`top + 4`,thick:170,prop:34}},{let:{a:48,b:`W - 48`,fold:880,end:`D - 18`,low:`z1 + 3`},name:`bedclothes`,use:`duvet`},{name:`in 3D`,only:`3d`,area:`frame`,group:[{name:`side rails`,box:[`s`,125,`s + rail`,`D`],body:{z:[`z0`,`z1`],edge:3},mirrorX:`W / 2`},{name:`foot rail`,box:[`s + rail - 1`,`D - rail`,`W - s - rail + 1`,`D - 0.5`],body:{z:[`z0`,`z1`],edge:3}},{name:`head rail`,box:[`s + rail - 1`,140,`W - s - rail + 1`,166],body:{z:[`z0`,`z1 - 20`],edge:3}},{name:`base`,box:[`s + rail - 1`,160,`W - s - rail + 1`,`D - rail + 1`],body:{z:[`z0 + 30`,230],edge:1}},{name:`posts`,mirrorX:`W / 2`,group:[{name:`slanted post and rear leg`,face:[[0,`H`],[44,`H`],[335,277],[178,0],[122,0],[227,277],[0,`H - 173`]],y:[`-s - 0.5`,0],edge:3,rotate:[90,0,0]},{name:`front leg`,face:[[`D - 260`,`z1 - 14`],[`D - 167`,`z1 - 14`],[`D - 93`,0],[`D - 152`,0]],y:[`-s - 0.5`,-6],edge:3,rotate:[90,0,0]}]}]}]},M={format:1,id:`office-chair`,name:{en:`Office chair`,ru:`Офисное кресло`},category:`seating`,params:{W:{type:`length`,min:600,max:800,default:700,step:10},D:{type:`length`,min:640,max:780,default:710,step:10},H:{type:`length`,min:1050,max:1300,default:1180,step:10}},areas:{upholstery:{name:{en:`Upholstery`,ru:`Обивка`},kinds:[`fabric`,`leather`],material:`wool-graphite`},shell:{name:{en:`Shell and arms`,ru:`Корпус и подлокотники`},kinds:[`plastic`],material:`plastic-black`},base:{name:{en:`Base`,ru:`Крестовина`},kinds:[`metal`,`plastic`],material:`steel`}},placement:{backs:!1,clearance:{back:300}},define:{castor:[{name:`wheels`,repeat:2,each:{s:`i * 2 - 1`},rotate:[`turn`,`cx`,`cy`],area:`shell`,group:[{only:`plan`,box:[`cx + s * 14.5 - 9.5`,`cy - 27`,`cx + s * 14.5 + 9.5`,`cy + 27`],r:6},{bar:[`cx + s * 5`,`cy`,27,`cx + s * 24`,`cy`,27],d:54,edge:5}]},{name:`stem`,bar:[`cx`,`cy`,27,`cx`,`cy`,76],d:14,area:`base`}]},parts:[{note:`The plan is the 3D seen from above. The back leans 6 degrees, so its top is farther back: tan(6) is 0.105. back, pad and head are where the tops of the shell, the pad and the head rest begin`,let:{k:`W / 700`,arm:`clamp(W * 0.13, 84, 100)`,out:`W / 2 - 40`,in:`out - arm`,f:`D - 84`,sc:`max(296, D * 0.42)`,hy:`D / 2 + 8`,back:`98 - (H - 710) * 0.105`,pad:`back + 15`,head:`118 - (H - 605) * 0.105`}},{name:`chair, x from the centre line`,move:[`W / 2`,0],group:[{name:`spokes`,area:`shell`,repeat:5,each:{side:`i % 2 == 0 ? 1 : -1`,cx:`i == 0 ? 0 : i < 3 ? side * (W / 2 - 37) : side * 224 * k`,cy:`i == 0 ? 34 : i < 3 ? sc + 1 : D - 27`,way:`atan2(cy - hy, cx)`,turn:`way + side * 35`,long:`hypot(cx, cy - hy)`},group:[{name:`castor`,use:`castor`},{name:`spoke`,only:`plan`,area:`base`,path:[[0,`hy - 25`],[`long + 8`,`hy - 13`,{r:7}],[`long + 8`,`hy + 13`,{r:7}],[0,`hy + 25`]],rotate:[`way`,0,`hy`]},{name:`spoke`,bar:[0,`hy`,118,`cx`,`cy`,78],d:[50,26],edge:8,area:`base`}]},{name:`seat`,area:`upholstery`,path:[[`-225 * k`,150,{r:80,bulge:8}],[`225 * k`,150,{r:80,bulge:6}],[`246 * k`,`f - 20`,{r:90,bulge:34}],[`-246 * k`,`f - 20`,{r:90,bulge:6}]],body:{z:[425,480],edge:[26,27],dome:30}},{name:`arms`,area:`shell`,box:[`-out`,250,`-in`,`f - 30`],r:[34,34,42,42],mirrorX:0,body:{z:[658,690],edge:13,dome:5}},{name:`back from above`,only:`plan`,group:[{name:`shell`,area:`shell`,path:[[`-234 * k`,`back + 66`,{r:14,bulge:62}],[`234 * k`,`back + 66`,{r:14}],[`222 * k`,140],[`-222 * k`,140]]},{name:`pad`,area:`upholstery`,path:[[`-226 * k`,`pad + 64`,{r:16,bulge:60}],[`226 * k`,`pad + 64`,{r:16}],[`221 * k`,172,{r:20,bulge:-15}],[`-221 * k`,172,{r:20}]]},{name:`head rest`,area:`upholstery`,path:[[`-141 * k`,`head + 30`,{r:16,bulge:30}],[`141 * k`,`head + 30`,{r:16}],[`139 * k`,`head + 60`,{r:16,bulge:-12}],[`-139 * k`,`head + 60`,{r:16}]]}]},{name:`in 3D`,only:`3d`,area:`shell`,group:[{let:{zb:545,zt:`H - 165`}},{name:`hub`,area:`base`,bar:[0,`hy`,84,0,`hy`,150],d:[70,58],edge:6},{name:`gas lift sleeve`,bar:[0,`hy`,140,0,`hy`,285],d:50,edge:3},{name:`gas lift`,area:`base`,bar:[0,`hy`,280,0,`hy`,395],d:28},{name:`mechanism`,box:[-85,`hy - 130`,85,`hy + 100`],r:20,body:{z:[370,415],edge:10,taper:.8}},{name:`seat pan`,box:[`-215 * k`,175,`215 * k`,`f - 45`],r:60,body:{z:[402,432],edge:10,taper:.92}},{name:`arm supports`,mirrorX:0,group:[{name:`bracket`,box:[`-out + 20`,`D * 0.5 - 28`,`-150 * k`,`D * 0.5 + 28`],r:8,body:{z:[396,418],edge:6}},{name:`post`,bar:[`-out + 32`,`D * 0.5`,398,`-out + 40`,`D * 0.5`,664],section:[22,58],r:9}]},{name:`spine foot`,box:[-38,92,38,`hy - 60`],r:12,body:{z:[386,412],edge:8}},{name:`spine`,bar:[0,106,392,0,88,760],section:[70,26],r:10,edge:6},{name:`back`,lean:[6,130,`zb`],group:[{name:`shell`,face:[[`-190 * k`,`zb`,{r:70,bulge:8}],[`190 * k`,`zb`,{r:70,bulge:6}],[`235 * k`,`(zb + zt) / 2 + 20`,{r:180,bulge:6}],[`190 * k`,`zt`,{r:70,bulge:12}],[`-190 * k`,`zt`,{r:70,bulge:6}],[`-235 * k`,`(zb + zt) / 2 + 20`,{r:180,bulge:6}]],y:[98,114],edge:6,wrap:55},{name:`pad`,area:`upholstery`,face:[[`-184 * k`,`zb + 8`,{r:66,bulge:8}],[`184 * k`,`zb + 8`,{r:66,bulge:6}],[`228 * k`,`(zb + zt) / 2 + 20`,{r:180,bulge:6}],[`184 * k`,`zt - 8`,{r:66,bulge:12}],[`-184 * k`,`zt - 8`,{r:66,bulge:6}],[`-228 * k`,`(zb + zt) / 2 + 20`,{r:180,bulge:6}]],y:[113,142],edge:[18,14],dome:[16,0],wrap:55},{name:`head rest post`,bar:[0,104,`zt - 90`,0,104,`H - 70`],section:[54,14],r:5},{name:`head rest`,area:`upholstery`,panel:[`-141 * k`,`H - 125`,`141 * k`,`H + 3`],y:[112,146],r:46,edge:[20,16],dome:[16,0],wrap:30}]}]}]}]},te={format:1,id:`office-desk`,name:{en:`Metal desk with two pedestals`,ru:`Металлический стол с двумя тумбами`},category:`tables`,params:{W:{type:`length`,min:1300,max:2e3,default:1600,step:10},D:{type:`length`,min:650,max:900,default:750,step:10},H:{type:`length`,min:720,max:780,default:750,step:10}},presets:[{W:1300,D:650},{W:1600},{W:1800,D:850}],areas:{top:{name:{en:`Top`,ru:`Столешница`},kinds:[`paint`,`wood`,`stone`],material:`paint-stone`},body:{name:{en:`Pedestals`,ru:`Тумбы`},kinds:[`paint`,`metal`],material:`paint-graphite`},metal:{name:{en:`Handles and legs`,ru:`Ручки и ножки`},kinds:[`metal`],material:`steel`}},placement:{backs:!1,clearance:{front:900}},parts:[{let:{pw:`clamp(W * 0.25, 340, 440)`,z0:150,z1:`H - 42`,rh:`(z1 - z0 - 16) / 3`}},{name:`top`,area:`top`,box:[0,0,`W`,`D`],r:18,body:{z:[`H - 42`,`H`],edge:8}},{name:`pedestals from above`,only:`plan`,dashed:!0,fill:!1,mirrorX:`W / 2`,box:[24,50,`24 + pw`,`D - 40`]},{name:`in 3D`,only:`3d`,group:[{name:`back panel`,area:`body`,box:[`20 + pw`,70,`W - 20 - pw`,90],body:{z:[`z0 + 120`,`z1 + 1`],edge:2}},{name:`pedestals`,mirrorX:`W / 2`,group:[{name:`case`,area:`body`,box:[24,50,`24 + pw`,`D - 44`],body:{z:[`z0`,`z1 + 1`],edge:4}},{name:`drawers`,repeat:3,each:{z:`z0 + 8 + i * rh`},group:[{name:`front`,area:`body`,panel:[36,`z + 4`,`12 + pw`,`z + rh - 4`],y:[`D - 46`,`D - 26`],edge:5},{name:`cup`,area:`metal`,tube:[[`pw / 2 - 26`,`D - 28`,`z + rh * 0.56`],[`pw / 2 - 26`,`D - 10`,`z + rh * 0.5`],[`pw / 2 + 74`,`D - 10`,`z + rh * 0.5`],[`pw / 2 + 74`,`D - 28`,`z + rh * 0.56`]],bend:14,d:10}]},{name:`legs`,area:`metal`,repeat:4,each:{x:`i % 2 == 0 ? 60 : pw - 12`,y:`i < 2 ? 92 : D - 86`},bar:[`x`,`y`,0,`x`,`y`,`z0 + 2`],d:[20,34]}]}]}]},ne={format:1,id:`painted-nightstand`,name:{en:`Painted bedside table with a drawer`,ru:`Крашеная тумбочка с ящиком`},category:`tables`,params:{W:{type:`length`,min:380,max:600,default:480,step:10},D:{type:`length`,min:340,max:500,default:420,step:10},H:{type:`length`,min:500,max:680,default:600,step:10}},areas:{top:{name:{en:`Top`,ru:`Столешница`},kinds:[`wood`,`stone`,`paint`],material:`oak`},body:{name:{en:`Legs and drawer`,ru:`Ножки и ящик`},kinds:[`paint`,`wood`],material:`paint-blue`},knob:{name:{en:`Knob`,ru:`Ручка`},kinds:[`metal`,`wood`],material:`brass`}},placement:{backs:!0,clearance:{front:400}},parts:[{let:{a:150,o:22}},{name:`top`,area:`top`,box:[0,0,`W`,`D`],r:6,body:{z:[`H - 26`,`H`],edge:6,grain:`x`}},{name:`drawer from above`,only:`plan`,area:`top`,dashed:!0,line:[`o + 56`,`D - o`,`W - o - 56`,`D - o`]},{name:`in 3D`,only:`3d`,area:`body`,group:[{name:`box`,box:[`o + 6`,`8`,`W - o - 6`,`D - o - 6`],body:{z:[`H - 26 - a`,`H - 25`],edge:2,grain:`x`}},{name:`drawer`,panel:[`o + 56`,`H - 12 - a`,`W - o - 56`,`H - 42`],y:[`D - o - 8`,`D - o + 1`],edge:4,grain:`x`},{name:`knob`,area:`knob`,tube:[[`W / 2`,`D - o`,`H - 27 - a / 2`],[`W / 2`,`D - 2`,`H - 27 - a / 2`]],d:[14,12,30,34,22],edge:3},{name:`legs`,mirrorX:`W / 2`,repeat:2,each:{y:`i == 0 ? 28 : D - o - 22`,in:`i == 0 ? 5 : -5`},group:[{name:`leg`,bar:[`o + 16`,`y`,0,`o + 22`,`y + in`,`H - 24 - a + 2`],section:[28,28],r:2,edge:2},{name:`head`,bar:[`o + 22`,`y + in`,`H - 24 - a`,`o + 22`,`y + in`,`H - 25`],section:[44,44],r:2,edge:2}]}]}]},re={format:1,id:`pedestal-table`,name:{en:`Round table on a turned column`,ru:`Круглый стол на точёной колонне`},category:`tables`,params:{W:{type:`length`,min:800,max:1400,default:1100,step:10},D:{type:`length`,min:800,max:1400,default:1100,step:10},H:{type:`length`,min:720,max:780,default:750,step:10}},presets:[{W:900,D:900},{W:1100,D:1100},{W:1300,D:1300}],areas:{top:{name:{en:`Top`,ru:`Столешница`},kinds:[`wood`,`stone`,`paint`],material:`mahogany`},base:{name:{en:`Base`,ru:`Основание`},kinds:[`wood`,`paint`],material:`mahogany`}},placement:{backs:!1,clearance:{front:750,back:750,left:750,right:750}},parts:[{let:{c:`W / 2`,d:`D / 2`,r:`min(c, d) * 0.72`}},{name:`top`,area:`top`,ellipse:[`c`,`d`,`c`,`d`],body:{z:[`H - 28`,`H`],edge:11}},{name:`edge from above`,only:`plan`,area:`top`,fill:!1,ellipse:[`c`,`d`,`c - 34`,`d - 34`]},{name:`in 3D`,only:`3d`,area:`base`,group:[{name:`block`,ellipse:[`c`,`d`,`min(c, d) * 0.4`],body:{z:[`H - 52`,`H - 27`],edge:5}},{name:`column`,tube:[[`c`,`d`,150],[`c`,`d`,`H - 40`]],d:[120,132,122,74,66,104,112,78,60,88,92,64,70,104],edge:8},{name:`feet`,repeat:4,each:{a:`45 + i * 90`},group:[{name:`foot`,tube:[[30,0,250],[80,0,236],[`r * 0.5`,0,150],[`r * 0.82`,0,60],[`r - 18`,0,28],[`r + 16`,0,27]],section:[46,48],r:14,edge:10,rotate:[`a`,0,0],move:[`c`,`d`]}]}]}]},ie={format:1,id:`potted-plant`,name:{en:`Large potted plant`,ru:`Большое растение в горшке`},category:`decor`,params:{W:{type:`length`,min:500,max:1e3,default:760,step:10},D:{type:`length`,min:500,max:1e3,default:760,step:10},H:{type:`length`,min:800,max:1600,default:1200,step:10}},presets:[{W:560,D:560,H:850},{W:760,D:760},{W:960,D:960,H:1500}],areas:{pot:{name:{en:`Pot`,ru:`Горшок`},kinds:[`paint`,`stone`],material:`terracotta`},leaf:{name:{en:`Leaves`,ru:`Листья`},material:`leaf`,fixed:!0},soil:{name:{en:`Soil`,ru:`Земля`},material:`soil`,fixed:!0}},placement:{backs:!1},parts:[{let:{c:`W / 2`,d:`D / 2`,pr:`clamp(W * 0.24, 130, 210)`,ph:`pr * 1.7`,n:8}},{name:`low leaves from above`,only:`plan`,area:`leaf`,repeat:`n`,each:{a:`i * 45`,r:`c * d / hypot(d * cos(a), c * sin(a))`},path:[[`r * 0.1`,0,{bulge:`r * 0.17`}],[`r`,0,{bulge:`r * 0.17`}]],rotate:[`a`,0,0],move:[`c`,`d`]},{name:`high leaves from above`,only:`plan`,area:`leaf`,repeat:6,each:{a:`20 + i * 60`,r:`min(c, d) * 0.62`},group:[{name:`leaf`,path:[[0,0,{bulge:`r * 0.17`}],[`r`,0,{bulge:`r * 0.17`}]],rotate:[`a`,0,0],move:[`c`,`d`]},{name:`vein`,line:[`r * 0.12`,0,`r * 0.8`,0],rotate:[`a`,0,0],move:[`c`,`d`]}]},{name:`in 3D`,only:`3d`,group:[{name:`pot`,area:`pot`,tube:[[`c`,`d`,0],[`c`,`d`,`ph`]],d:[`pr * 1.3`,`pr * 1.55`,`pr * 1.78`,`pr * 1.92`,`pr * 2`],edge:5},{name:`rim`,area:`pot`,tube:[{repeat:24,points:[[`c + (pr - 8) * cos(i * 15)`,`d + (pr - 8) * sin(i * 15)`,`ph + 2`]]}],closed:!0,d:24},{name:`soil`,area:`soil`,ellipse:[`c`,`d`,`pr - 14`],body:{z:[`ph - 4`,`ph + 4`],edge:2,dome:6}},{name:`leaves`,area:`leaf`,repeat:22,each:{low:`i < 8`,a:`low ? i * 45 : i * 137.5`,k:`low ? 0 : (i - 8) / 13`,r:`low ? c * d / hypot(d * cos(a), c * sin(a)) : min(c, d) * (0.95 - 0.55 * k)`,zt:`ph + (H - ph) * (low ? 0.34 : 0.5 + 0.44 * k)`,l:`clamp(min(W, D) * 0.36, 200, 330) * (1 - 0.25 * k)`,dn:`low ? 26 : 22 - 74 * k`,rb:`max(12, r - l * cos(dn))`,zb:`min(H - 20 - l * 0.8 * max(0, sin(-dn)), zt)`},rotate:[`a`,0,0],move:[`c`,`d`],group:[{name:`stem`,tube:[[0,`rand(i, -20, 20)`,`ph`],[`rb * 0.35`,0,`ph + (zb - ph) * 0.62`],[`rb`,0,`zb`]],d:[11,8,6]}]},{name:`blades`,area:`leaf`,repeat:22,each:{low:`i < 8`,a:`low ? i * 45 : i * 137.5`,k:`low ? 0 : (i - 8) / 13`,r:`low ? c * d / hypot(d * cos(a), c * sin(a)) - 15 : min(c, d) * (0.95 - 0.55 * k)`,zt:`ph + (H - ph) * (low ? 0.34 : 0.5 + 0.44 * k)`,l:`clamp(min(W, D) * 0.36, 200, 330) * (1 - 0.25 * k)`,dn:`low ? 26 : 22 - 74 * k`,rb:`max(12, r - l * cos(dn))`,zb:`min(H - 20 - l * 0.8 * max(0, sin(-dn)), zt)`},face:[[0,0,{bulge:`l * 0.06`}],[`-l * 0.22`,`l * 0.42`,{r:`l * 0.4`,bulge:`l * 0.05`}],[0,`l`,{bulge:`l * 0.05`}],[`l * 0.22`,`l * 0.42`,{r:`l * 0.4`,bulge:`l * 0.06`}]],y:[-1.5,1.5],edge:.7,wrap:`l * 0.1`,lean:[`90 + dn`,0,0],rotate:[`a + 90`,0,0],move:[`c + rb * cos(a)`,`d + rb * sin(a)`,`zb`]}]}]},ae={format:1,id:`ribbed-sideboard`,name:{en:`Sideboard with ribbed doors`,ru:`Комод с рифлёными дверями`},category:`storage`,params:{W:{type:`length`,min:1200,max:2400,default:2e3,step:10},D:{type:`length`,min:400,max:560,default:480,step:10},H:{type:`length`,min:620,max:850,default:700,step:10}},presets:[{W:1200},{W:1600},{W:2e3},{W:2400}],areas:{case:{name:{en:`Cabinet`,ru:`Корпус`},kinds:[`wood`,`paint`],material:`walnut`},ribs:{name:{en:`Ribs`,ru:`Рейки`},kinds:[`wood`,`paint`,`metal`],material:`oak`},legs:{name:{en:`Legs`,ru:`Ножки`},kinds:[`metal`],material:`steel-black`}},placement:{backs:!0,clearance:{front:700}},parts:[{let:{z0:150,t:26,n:`max(2, round(W / 1000))`,dw:`(W - 2 * t - 16) / n`,m:`round((dw - 24) / 34)`,p:`(dw - 24) / m`}},{name:`case`,area:`case`,box:[0,0,`W`,`D`],r:3},{name:`doors from above`,only:`plan`,area:`ribs`,repeat:`n`,box:[`t + 8 + i * dw + 6`,`D - 30`,`t + 8 + (i + 1) * dw - 6`,`D - 4`],r:10},{name:`in 3D`,only:`3d`,group:[{name:`case`,area:`case`,group:[{name:`top`,box:[0,0,`W`,`D`],body:{z:[`H - t`,`H`],edge:2,grain:`x`}},{name:`bottom`,box:[0,0,`W`,`D`],body:{z:[`z0`,`z0 + t`],edge:2,grain:`x`}},{name:`sides`,mirrorX:`W / 2`,box:[0,0,`t`,`D`],body:{z:[`z0 + t - 1`,`H - t + 1`],edge:1,grain:`z`}},{name:`inside`,box:[`t - 1`,6,`W - t + 1`,`D - 44`],body:{z:[`z0 + t - 1`,`H - t + 1`],edge:1}}]},{name:`doors`,area:`ribs`,repeat:`n`,as:`k`,each:{x:`t + 8 + k * dw`},group:[{name:`door`,area:`case`,panel:[`x + 6`,`z0 + t + 5`,`x + dw - 6`,`H - t - 5`],y:[`D - 43`,`D - 22`],r:14,edge:5},{name:`ribs`,repeat:`m`,panel:[`x + 12 + (i + 0.5) * p - 9`,`z0 + t + 9`,`x + 12 + (i + 0.5) * p + 9`,`H - t - 9`],y:[`D - 23`,`D - 5`],r:3,edge:7,grain:`z`}]},{name:`wire legs`,area:`legs`,repeat:`n + 1`,each:{x:`90 + i * (W - 180) / n`},group:[{name:`front leg`,tube:[[`x - 34`,`D - 60`,`z0 + 2`],[`x - 7`,`D - 34`,6],[`x + 7`,`D - 34`,6],[`x + 34`,`D - 60`,`z0 + 2`]],bend:5,d:12},{name:`back leg`,tube:[[`x - 34`,60,`z0 + 2`],[`x - 7`,34,6],[`x + 7`,34,6],[`x + 34`,60,`z0 + 2`]],bend:5,d:12}]}]}]},oe={format:1,id:`ribbon-coffee-table`,name:{en:`Round coffee table on steel ribbons`,ru:`Круглый журнальный стол на стальных лентах`},category:`tables`,params:{W:{type:`length`,min:800,max:1300,default:900,step:10},D:{type:`length`,min:800,max:1300,default:900,step:10},H:{type:`length`,min:340,max:450,default:400,step:10}},presets:[{W:800,D:800},{W:1e3,D:1e3},{W:1200,D:1200},{W:1300,D:800}],areas:{top:{name:{en:`Top`,ru:`Столешница`},kinds:[`stone`,`wood`,`paint`],material:`marble-white`},legs:{name:{en:`Legs`,ru:`Ножки`},kinds:[`metal`],material:`steel`}},placement:{backs:!1,clearance:{front:400,back:400,left:400,right:400}},parts:[{let:{c:`W / 2`,d:`D / 2`}},{name:`top`,area:`top`,ellipse:[`c`,`d`,`c`,`d`],body:{z:[`H - 36`,`H`],edge:13}},{name:`edge from above`,only:`plan`,area:`top`,fill:!1,ellipse:[`c`,`d`,`c - 26`,`d - 26`]},{name:`ribbons`,only:`3d`,area:`legs`,repeat:3,each:{a:`90 + i * 120`,r:`c * d / hypot(d * cos(a), c * sin(a))`},group:[{name:`ribbon`,tube:[[`r * 0.66`,0,`H - 30`],[`r * 0.74`,0,`H * 0.72`],[`r * 0.83`,0,`H * 0.49`],[`r * 0.905`,0,`H * 0.29`],[`r * 0.95`,0,58],[`r * 0.93`,0,24],[`r * 0.86`,0,7],[`r * 0.76`,0,8],[`r * 0.65`,0,26],[`r * 0.5`,0,`H * 0.18`],[`r * 0.36`,0,`H * 0.3`],[0,0,`H * 0.4`]],section:[76,8],r:2,edge:2,rotate:[`a`,0,0],move:[`c`,`d`]}]}]},se={format:1,id:`rocking-chair`,name:{en:`Wooden rocking chair`,ru:`Деревянное кресло-качалка`},category:`seating`,params:{W:{type:`length`,min:640,max:780,default:700,step:10},D:{type:`length`,min:800,max:940,default:860,step:10},H:{type:`length`,min:950,max:1100,default:1020,step:10}},areas:{wood:{name:{en:`Wood`,ru:`Дерево`},kinds:[`wood`,`paint`],material:`walnut`}},placement:{backs:!1,clearance:{front:500,back:250}},parts:[{let:{c:`W / 2`,sy:190,sf:`D - 150`,m:`D * 0.54`,rk:`120 / (m * m)`,zr:`rk * (m - 130) * (m - 130) + 34`}},{name:`rockers from above`,area:`wood`,only:`plan`,mirrorX:`c`,box:[70,0,104,`D`],r:10},{name:`seat`,area:`wood`,path:[[`c - 215`,`sy`,{r:40,bulge:6}],[`c + 215`,`sy`,{r:40}],[`c + 262`,`sf`,{r:80,bulge:26}],[`c - 262`,`sf`,{r:80}]],body:{z:[408,440],edge:[14,12],dome:-10}},{name:`arms`,area:`wood`,mirrorX:`c`,path:[[34,150,{r:14}],[80,150,{r:14}],[88,`D * 0.5`],[96,`sf - 50`,{r:40}],[0,`sf - 50`,{r:40}],[16,`D * 0.5`]],body:{z:[650,674],edge:8}},{name:`back from above`,area:`wood`,only:`plan`,path:[[`c - 262`,74,{r:12,bulge:26}],[`c + 262`,74,{r:12}],[`c + 262`,100,{r:12,bulge:-26}],[`c - 262`,100,{r:12}]]},{name:`in 3D`,area:`wood`,only:`3d`,group:[{name:`sides`,mirrorX:`c`,group:[{name:`rocker`,tube:[{repeat:13,each:{y:`14 + i * (D - 28) / 12`},points:[[88,`y`,`20 + rk * (y - m) * (y - m)`]]}],section:[30,40],r:8,edge:8},{name:`front leg`,tube:[[92,`sf - 40`,34],[126,`sf - 56`,424]],d:[26,30,42,36,44,30],edge:2},{name:`back leg`,tube:[[92,130,`zr - 6`],[150,`sy + 50`,424]],d:[26,30,42,36,44,30],edge:2},{name:`back post`,tube:[[`c - 205`,`sy + 24`,424],[`c - 222`,104,`H - 150`],[`c - 226`,84,`H - 60`]],d:[34,40,30,38,28],edge:3},{name:`arm post`,tube:[[`c - 232`,`sf - 110`,424],[48,`sf - 110`,656]],d:[24,34,26,34,24]},{name:`arm spindles`,repeat:3,each:{t:`(i + 1) / 4`},tube:[[`c - 218`,`sy + 40 + t * (sf - sy - 150)`,424],[54,`sy + 20 + t * (sf - sy - 140)`,656]],d:[14,22,14]},{name:`side stretcher`,bar:[106,`sf - 46`,210,116,160,210],d:18}]},{name:`front stretchers`,repeat:2,bar:[100,`sf - 46`,`200 + i * 80`,`W - 100`,`sf - 46`,`200 + i * 80`],d:20},{name:`back stretcher`,bar:[112,160,230,`W - 112`,160,230],d:20},{name:`back`,lean:[`atan2(sy + 24 - 88, H - 480)`,`sy + 24`,430],group:[{name:`crest`,face:[[`c - 262`,`H - 130`,{r:24}],[`c + 262`,`H - 130`,{r:24}],[`c + 268`,`H + 6`,{r:30,bulge:12}],[`c - 268`,`H + 6`,{r:30}]],y:[`sy + 18`,`sy + 40`],edge:7,grain:`x`,wrap:26},{name:`splat`,face:[[`c - 62`,432],[`c + 62`,432,{bulge:-26}],[`c + 72`,`H - 330`,{r:50,bulge:8}],[`c + 62`,`H - 122`],[`c - 62`,`H - 122`,{bulge:8}],[`c - 72`,`H - 330`,{r:50,bulge:-26}]],y:[`sy + 17`,`sy + 31`],edge:4,grain:`z`},{name:`side spindles`,repeat:4,each:{x:`c + (i < 2 ? -1 : 1) * (i % 2 == 0 ? 112 : 160)`},tube:[[`x`,`sy + 25`,432],[`x`,`sy + 26`,`H - 122`]],d:[14,20,14]}]}]}]},ce={format:1,id:`round-back-chair`,name:{en:`Round-back chair`,ru:`Стул с гнутой спинкой`},category:`seating`,params:{W:{type:`length`,min:500,max:640,default:570,step:10},D:{type:`length`,min:500,max:620,default:550,step:10},H:{type:`length`,min:700,max:820,default:760,step:10}},presets:[{W:540,D:510,H:740},{W:620,D:580,H:780}],areas:{seat:{name:{en:`Seat`,ru:`Сиденье`},kinds:[`fabric`,`leather`,`wood`],material:`linen-oat`},frame:{name:{en:`Frame`,ru:`Каркас`},kinds:[`wood`,`paint`],material:`oak`}},placement:{backs:!1,clearance:{front:300}},parts:[{note:`c: middle of the round; ends: where the arms stop; sb: the seat's back edge; thin, thick: the rail at the arms and at the back`,let:{c:`W / 2`,ends:`D * 0.676`,sb:`D * 0.267`,thin:30,thick:38,rad:`180 / pi`,top:452}},{let:{rs:`c - thin`,turnS:`atan2(c - sb, sqrt(rs * rs - (c - sb) * (c - sb)))`}},{let:{h:`rs * cos(turnS)`,bow:`rs * (1 - cos(turnS / 2))`}},{name:`seat`,area:`seat`,path:[[`c - h`,`sb`,{r:14}],[`c + h`,`sb`,{r:14,arc:`bow`}],[`W - thin`,`c`],[`W - thin`,`D - 25`,{r:6}],[`thin`,`D - 25`,{r:6}],[`thin`,`c`,{arc:`bow`}]],body:{z:[`top - 34`,`top`],edge:[14,16],dome:9}},{name:`front legs`,area:`frame`,ellipse:[26,`D - 26`,26],mirrorX:`c`,body:{z:[0,`top + 8`],edge:[12,10],taper:.62}},{name:`splat`,area:`frame`,path:[[`c - 29`,`sb`,{bulge:-5}],[`c - 58`,30],[`c + 58`,30,{bulge:-5}],[`c + 29`,`sb`]]},{name:`fork`,path:[[`c - 17`,30],[`c - 17`,`sb * 0.5`,{arc:17}],[`c + 17`,`sb * 0.5`],[`c + 17`,30]]},{name:`rail`,area:`frame`,path:[[0,`c`,{arc:`c`}],[`W`,`c`],[`W`,`ends`,{r:5}],[`W - thin`,`ends`,{r:5}],[`W - thin`,`c`,{arc:`thick - c`}],[`thin`,`c`],[`thin`,`ends`,{r:5}],[0,`ends`,{r:5}]]},{name:`in 3D`,only:`3d`,area:`frame`,group:[{note:"the rail sinks by `sink` over its length S, from the back to the arms",let:{rm:`c - (thin + thick) / 4`,quarter:`rm * 90 / rad`,S:`quarter + ends - c`,sink:`H - clamp(H - 58, 655, 740)`,n:14}},{name:`rail`,d:[`thin`,`thick`,`thin`],edge:10,tube:[{repeat:`2 * n + 1`,each:{s:`S * (i / n - 1)`,far:`abs(s) / S`,a:`clamp(s / rm * rad, -90, 90)`,t:`(thick - (thick - thin) * far) / 2`},points:[[`c + (c - t) * sin(a)`,`c - (c - t) * cos(a) + max(0, abs(s) - quarter)`,`H - t - sink * (1 - cos(180 * far)) / 2`]]}]},{name:`back legs`,mirrorX:`c`,note:`upright below the seat; above it they sweep out and forward, and end inside the rail`,let:{a:74,k:`rm * a / rad / S`,x1:`c - h + 1`,y1:`sb - 5`,z1:`H - (thick - (thick - thin) * k) / 2 - sink * (1 - cos(180 * k)) / 2 - 6`},d:[32,22],edge:3,tube:[{repeat:22,each:{z:`z1 * i / 21`,v:`max(0, 1 - z / 430)`,u:`max(0, (z - 430) / (z1 - 430))`,e:`(u + u * u) / 2`},points:[[`x1 + 12 * v - (x1 - c + rm * sin(a)) * e`,`y1 - 44 * v * (2 - v) + (c - rm * cos(a) - y1) * e`,`z`]]}]},{name:`splat`,let:{tall:`hypot(sb - 6 - thick / 2, H - thick / 2 - 418)`,tilt:`atan2(sb - 6 - thick / 2, H - thick / 2 - 418)`,f:`418 + tall * 0.45`},face:[[`c - 29`,418,{bulge:-11}],[`c - 58`,`418 + tall`],[`c - 17`,`418 + tall`],[`c - 17`,`f + 17`,{arc:-17}],[`c + 17`,`f + 17`],[`c + 17`,`418 + tall`],[`c + 58`,`418 + tall`,{bulge:-11}],[`c + 29`,418]],y:[`sb - 13`,`sb + 1`],edge:3,lean:[`tilt`,`sb - 6`,418]},{name:`seat frame`,path:[[`c - h`,`sb`,{r:14}],[`c + h`,`sb`,{r:14,arc:`bow`}],[`W - thin`,`c`],[`W - thin`,`D - 25`,{r:6}],[`thin`,`D - 25`,{r:6}],[`thin`,`c`,{arc:`bow`}]],body:{z:[390,`top - 30`],edge:5,inset:3}},{name:`back rail`,bar:[`x1`,`sb - 5`,412,`W - x1`,`sb - 5`,412],let:{x1:`c - h + 1`},section:[26,44],r:5},{name:`side stretcher`,mirrorX:`c`,bar:[26,`D - 26`,230,`c - h + 7`,`sb - 36`,230],section:[15,28],r:7},{name:`front stretcher`,bar:[26,`D - 26`,290,`W - 26`,`D - 26`,290],section:[15,28],r:7}]}]},le={format:1,id:`rounded-bed`,name:{en:`Bed with a rounded headboard`,ru:`Кровать с округлым изголовьем`},category:`beds`,params:{W:{type:`length`,min:1980,max:2780,default:2780,step:10},D:{type:`length`,min:2220,max:2420,default:2320,step:10},H:{type:`length`,min:850,max:1200,default:940,step:10}},presets:[{W:2180},{W:2380},{W:2580},{W:2780}],areas:{frame:{name:{en:`Headboard and base`,ru:`Изголовье и основание`},kinds:[`fabric`,`leather`],material:`boucle-grey`},accent:{name:{en:`Small pillow`,ru:`Маленькая подушка`},kinds:[`fabric`],material:`velvet-sand`},feet:{name:{en:`Feet`,ru:`Опоры`},kinds:[`plastic`,`wood`,`metal`],material:`plastic-black`},bedding:{name:{en:`Sheet and pillows`,ru:`Простыня и подушки`},kinds:[`fabric`],material:`linen-oat`},blanket:{name:{en:`Blanket`,ru:`Одеяло`},kinds:[`fabric`],material:`linen-oat`},turned:{name:{en:`Turned edge`,ru:`Отворот одеяла`},kinds:[`fabric`],material:`chenille-taupe`}},placement:{backs:!0,clearance:{left:300,right:300,front:600}},define:{duvet:[{name:`blanket`,area:`blanket`,path:[[`a`,`fold + 60`,{bulge:-14}],[`b`,`fold + 80`],[`b`,`end`,{r:55,bulge:6}],[`a`,`end`,{r:55}]],body:{z:[`low`,`top + 34`],edge:[40,60],dome:16,wrinkle:2,rise:`11 * sin(x * 0.55 + y * 0.35) + 8 * sin(y * 0.8 - x * 0.3) + 5 * sin(x * 1.3 + y * 0.9)`}},{name:`turned edge`,area:`turned`,path:[[`a - 8`,`fold`,{bulge:-20}],[`b + 8`,`fold + 24`],[`b + 8`,`fold + 250`,{bulge:20}],[`a - 8`,`fold + 226`]],body:{z:[`low + 6`,`top + 54`],edge:[36,60],dome:12,wrinkle:2,rise:`11 * sin(x * 0.55 + y * 0.35) + 8 * sin(y * 0.8 - x * 0.3) + 5 * sin(x * 1.3 + y * 0.9)`}},{name:`long fold`,only:`plan`,let:{w:`b - a`,l:`end - fold - 250`},curve:[[`a + w * 0.12`,`end - l * 0.16`],[`a + w * 0.3`,`end - l * 0.42`],[`a + w * 0.62`,`end - l * 0.62`]]},{name:`short fold`,only:`plan`,let:{w:`b - a`,l:`end - fold - 250`},curve:[[`a + w * 0.7`,`end - l * 0.1`],[`a + w * 0.78`,`end - l * 0.26`],[`a + w * 0.92`,`end - l * 0.4`]]}]},parts:[{note:`the headboard is 780 wider than the mattress`,let:{hb:190,x0:390,e:330,top:445,n:2,slot:`(W - 2 * x0) / 2`,pw:`min(slot - 30, 740)`}},{name:`base`,area:`frame`,box:[`e`,`hb - 60`,`W - e`,`D`],r:[20,20,120,120],body:{z:[70,275],edge:[62,95],dome:0,wrinkle:.6}},{name:`mattress`,area:`bedding`,box:[`x0`,`hb - 12`,`W - x0`,`D - 90`],r:50,body:{z:[262,`top`],edge:40,dome:6}},{name:`headboard from above`,only:`plan`,area:`frame`,box:[0,0,`W`,`hb`],r:80},{name:`seam from above`,only:`plan`,line:[0,`hb / 2`,`W`,`hb / 2`]},{name:`headboard`,only:`3d`,area:`frame`,panel:[2,0,`W - 2`,`H`],y:[0,`hb`],r:`H * 0.4`,edge:[58,90],dome:[10,0],wrinkle:.4},{name:`cord round the headboard`,area:`frame`,tube:[[4,`hb / 2`,5],[`W - 4`,`hb / 2`,5],[`W - 4`,`hb / 2`,`H - 2`],[4,`hb / 2`,`H - 2`]],closed:!0,bend:`H * 0.4`,d:9},{name:`bolster`,area:`bedding`,repeat:`n`,each:{c:`x0 + (i + 0.5) * slot`},group:[{name:`bolster from above`,only:`plan`,box:[`c - pw / 2`,`hb + 6`,`c + pw / 2`,`hb + 176`],r:60},{name:`bolster`,bar:[`c - pw / 2`,`hb + 86`,`top + 84`,`c + pw / 2`,`hb + 86`,`top + 84`],d:170,edge:26}]},{name:`pillows`,area:`bedding`,repeat:`n`,pillow:[`x0 + (i + 0.5) * slot`,500,`pw`,500],seed:`i + 11`,creases:!0,body:{z:`top + 4`,thick:170,prop:46}},{name:`small pillow`,area:`accent`,pillow:[`W / 2 - 150`,700,560,420],seed:3,style:`crumpled`,body:{z:`top + 4`,thick:150,prop:50}},{let:{a:`x0 - 24`,b:`W - x0 + 24`,fold:960,end:`D - 82`,low:284},name:`bedclothes`,use:`duvet`},{name:`feet`,only:`3d`,area:`feet`,mirrorX:`W / 2`,group:[{name:`foot`,ellipse:[`e + 160`,`D - 160`,100],body:{z:[0,78],edge:[34,37]}},{name:`hidden foot`,ellipse:[`e + 160`,420,60],body:{z:[0,78],edge:5}}]}]},ue={format:1,id:`rug`,name:{en:`Woven rug with a border`,ru:`Тканый ковёр с каймой`},category:`decor`,params:{W:{type:`length`,min:1200,max:4e3,default:2400,step:10},D:{type:`length`,min:800,max:3e3,default:1600,step:10},H:{type:`length`,min:8,max:20,default:12,step:2}},presets:[{W:1600,D:1200},{W:2400,D:1600},{W:3e3,D:2e3}],areas:{ground:{name:{en:`Rug`,ru:`Ковёр`},kinds:[`fabric`],material:`chenille-cream`},border:{name:{en:`Border`,ru:`Кайма`},kinds:[`fabric`],material:`wool-terracotta`},fringe:{name:{en:`Fringe`,ru:`Бахрома`},kinds:[`fabric`],material:`linen-oat`}},placement:{backs:!1},parts:[{let:{f:60,b:110,n:`round(D / 52)`,p:`D / n`,m:`round((W - 2 * f - 2 * b - 120) / 260)`,s:`(W - 2 * f - 2 * b - 120) / m`}},{name:`fringe`,area:`fringe`,mirrorX:`W / 2`,repeat:`n`,box:[0,`i * p + 6`,`f + 4`,`(i + 1) * p - 6`],r:[8,0,0,8],body:{z:[0,`H * 0.4`],edge:2}},{name:`border`,area:`border`,box:[`f`,0,`W - f`,`D`],body:{z:[0,`H - 1.4`],edge:3}},{name:`line`,area:`ground`,box:[`f + 34`,34,`W - f - 34`,`D - 34`],body:{z:[2,`H - 0.9`],edge:.5}},{name:`inner border`,area:`border`,box:[`f + 50`,50,`W - f - 50`,`D - 50`],body:{z:[2,`H - 0.5`],edge:.5}},{name:`field`,area:`ground`,box:[`f + b`,`b`,`W - f - b`,`D - b`],body:{z:[2,`H`],edge:.5}},{name:`diamonds`,area:`border`,repeat:`m`,each:{x:`f + b + 60 + (i + 0.5) * s`},path:[[`x - s * 0.42`,`D / 2`],[`x`,`D / 2 - s * 0.5`],[`x + s * 0.42`,`D / 2`],[`x`,`D / 2 + s * 0.5`]],body:{z:[2,`H + 0.5`],edge:.5}},{name:`small diamonds`,area:`ground`,repeat:`m`,each:{x:`f + b + 60 + (i + 0.5) * s`},path:[[`x - s * 0.24`,`D / 2`],[`x`,`D / 2 - s * 0.3`],[`x + s * 0.24`,`D / 2`],[`x`,`D / 2 + s * 0.3`]],body:{z:[2,`H + 0.9`],edge:.5}}]},de={format:1,id:`school-desk`,name:{en:`Child's desk on steel tubes`,ru:`Детская парта на стальных трубах`},category:`tables`,params:{W:{type:`length`,min:600,max:1200,default:700,step:10},D:{type:`length`,min:450,max:650,default:520,step:10},H:{type:`length`,min:520,max:780,default:680,step:10}},presets:[{W:700,H:580},{W:700,H:760},{W:1200,D:600,H:760}],areas:{top:{name:{en:`Top`,ru:`Столешница`},kinds:[`wood`,`paint`],material:`birch`},box:{name:{en:`Drawer`,ru:`Ящик`},kinds:[`paint`,`metal`],material:`paint-graphite`},legs:{name:{en:`Legs`,ru:`Ножки`},kinds:[`metal`,`paint`],material:`steel-black`}},placement:{backs:!0,clearance:{front:700}},parts:[{let:{zb:`H - 142`}},{name:`top`,area:`top`,box:[0,0,`W`,`D`],r:28,body:{z:[`H - 24`,`H`],edge:8,grain:`x`}},{name:`pencil groove`,only:`plan`,area:`top`,box:[`W / 2 - 170`,40,`W / 2 + 170`,66],r:12},{name:`in 3D`,only:`3d`,group:[{name:`groove`,area:`box`,box:[`W / 2 - 170`,40,`W / 2 + 170`,66],r:12,body:{z:[`H - 6`,`H + 0.6`],edge:.5}},{name:`box`,area:`box`,box:[34,30,`W - 34`,`D - 34`],r:20,body:{z:[`zb`,`H - 23`],edge:5,taper:.97}},{name:`opening`,area:`legs`,panel:[90,`zb + 24`,`W - 90`,`H - 44`],y:[`D - 40`,`D - 33`],r:10,edge:1},{name:`legs`,area:`legs`,mirrorX:`W / 2`,group:[{name:`frame`,tube:[[24,40,12],[58,84,`zb - 12`],[58,`D - 88`,`zb - 12`],[24,`D - 44`,12]],bend:64,d:28},{name:`feet`,repeat:2,each:{y:`i == 0 ? 40 : D - 44`},bar:[24,`y`,0,25,`y`,34],d:36,edge:5},{name:`stay`,box:[44,110,72,`D - 114`],body:{z:[`zb - 14`,`zb + 6`],edge:3}}]}]}]},fe={format:1,id:`shelf-side-table`,name:{en:`Side table with two shelves`,ru:`Приставной столик с двумя полками`},category:`tables`,params:{W:{type:`length`,min:400,max:700,default:550,step:10},D:{type:`length`,min:350,max:550,default:450,step:10},H:{type:`length`,min:450,max:650,default:550,step:10}},areas:{wood:{name:{en:`Wood`,ru:`Дерево`},kinds:[`wood`,`paint`],material:`oak`}},placement:{backs:!0,clearance:{front:300}},parts:[{let:{p:58}},{name:`top`,area:`wood`,box:[0,0,`W`,`D`],r:3,body:{z:[`H - 62`,`H`],edge:3,grain:`x`}},{name:`posts from above`,area:`wood`,only:`plan`,repeat:4,each:{x:`i % 2 == 0 ? 0 : W - p`,y:`i < 2 ? 0 : D - p`},box:[`x`,`y`,`x + p`,`y + p`]},{name:`in 3D`,area:`wood`,only:`3d`,group:[{name:`posts`,repeat:4,each:{x:`i % 2 == 0 ? 1 : W - p - 1`,y:`i < 2 ? 1 : D - p - 1`},box:[`x`,`y`,`x + p`,`y + p`],body:{z:[0,`H - 61`],edge:3,grain:`z`}},{name:`middle shelf`,box:[10,10,`W - 10`,`D - 10`],body:{z:[`H * 0.55 - 26`,`H * 0.55`],edge:2,grain:`x`}},{name:`low shelf`,box:[4,4,`W - 4`,`D - 4`],body:{z:[44,86],edge:2,grain:`x`}}]}]},pe={format:1,id:`shower`,name:{en:`Corner shower`,ru:`Угловая душевая`},category:`bathroom`,params:{W:{type:`length`,min:800,max:1400,default:900,step:10},D:{type:`length`,min:800,max:1100,default:900,step:10},H:{type:`length`,min:1900,max:2200,default:2050,step:10},side:{type:`choice`,values:[`right`,`left`],default:`right`,label:{en:`Wall on the`,ru:`Стена`}}},presets:[{W:800,D:800},{W:900,D:900},{W:1200,D:900}],areas:{tray:{name:{en:`Tray`,ru:`Поддон`},kinds:[`paint`,`stone`],material:`enamel-white`},metal:{name:{en:`Profiles and shower`,ru:`Профили и душ`},kinds:[`metal`],material:`chrome`},glass:{name:{en:`Glass`,ru:`Стекло`},kinds:[`glass`],material:`glass-clear`}},placement:{backs:!0,clearance:{front:700}},parts:[{let:{t:30,dx:180,dy:330}},{name:`all`,flip:`side == 'left'`,group:[{name:`tray`,area:`tray`,box:[0,0,`W`,`D`],r:6,body:{z:[0,60],edge:8,rise:`-22 * clamp(min(min(x, W - x), min(y, D - y)) / 30 - 1.6, 0, 1)`}},{name:`edge from above`,only:`plan`,area:`tray`,fill:!1,box:[60,60,`W - 60`,`D - 60`],r:20},{name:`drain`,area:`metal`,ellipse:[`W / 2`,`D / 2`,56],body:{z:[36,41],edge:2}},{name:`glass from above`,only:`plan`,area:`glass`,group:[{name:`side glass`,box:[8,8,24,`D - 8`]},{name:`fixed glass`,box:[8,`D - 24`,`W * 0.52`,`D - 8`]},{name:`door`,box:[`W * 0.48`,`D - 40`,`W - 8`,`D - 24`]}]},{name:`shower head from above`,only:`plan`,area:`metal`,ellipse:[`W - dx`,`dy`,112]},{name:`in 3D`,only:`3d`,group:[{name:`frame`,area:`metal`,group:[{name:`corner post`,box:[2,`D - 28`,28,`D - 2`],body:{z:[56,`H`],edge:3}},{name:`wall posts`,box:[4,0,26,24],body:{z:[56,`H`],edge:3}},{name:`right post`,box:[`W - 24`,`D - 40`,`W`,`D - 6`],body:{z:[56,`H`],edge:3}},{name:`top rail`,box:[26,`D - 40`,`W - 22`,`D - 6`],body:{z:[`H - 34`,`H`],edge:3}},{name:`low rail`,box:[26,`D - 40`,`W - 22`,`D - 6`],body:{z:[56,78],edge:3}},{name:`side rails`,repeat:2,each:{z:`i == 0 ? 56 : H - 26`},box:[6,22,24,`D - 26`],body:{z:[`z`,`z + 24`],edge:3}},{name:`door edge`,box:[`W * 0.48`,`D - 36`,`W * 0.48 + 18`,`D - 26`],body:{z:[76,`H - 32`],edge:2}},{name:`handle`,tube:[[`W * 0.48 + 60`,`D - 30`,1e3],[`W * 0.48 + 60`,`D - 4`,1e3],[`W * 0.48 + 60`,`D - 4`,1260],[`W * 0.48 + 60`,`D - 30`,1260]],bend:10,d:14}]},{name:`side glass`,area:`glass`,box:[12,22,18,`D - 26`],body:{z:[78,`H - 24`],edge:.5}},{name:`fixed glass`,area:`glass`,box:[26,`D - 18`,`W * 0.52`,`D - 12`],body:{z:[76,`H - 32`],edge:.5}},{name:`door glass`,area:`glass`,box:[`W * 0.48 + 16`,`D - 34`,`W - 22`,`D - 28`],body:{z:[76,`H - 32`],edge:.5}},{name:`shower`,area:`metal`,group:[{name:`pipe`,tube:[[`W - dx`,40,1e3],[`W - dx`,40,`H - 60`],[`W - dx`,`dy`,`H - 60`],[`W - dx`,`dy`,`H - 150`]],bend:60,d:22},{name:`head`,tube:[[`W - dx`,`dy`,`H - 168`],[`W - dx`,`dy`,`H - 140`]],d:[224,216,60],edge:3},{name:`mixer`,bar:[`W - dx - 130`,50,1010,`W - dx + 130`,50,1010],d:44,edge:6},{name:`wall plates`,repeat:2,bar:[`W - dx - 75 + i * 150`,0,1010,`W - dx - 75 + i * 150`,34,1010],d:50,edge:4},{name:`corner of the wall`,bar:[`W - dx`,30,62,`W - dx`,30,1e3],d:12}]}]}]}]},me={format:1,id:`sideboard`,name:{en:`Sideboard`,ru:`Комод-сайдборд`},category:`storage`,params:{W:{type:`length`,min:1200,max:2400,default:1600,step:10},D:{type:`length`,min:380,max:550,default:450,step:10},H:{type:`length`,min:650,max:900,default:750,step:10},decor:{type:`toggle`,default:!0,label:{en:`Lamp and books on top`,ru:`Лампа и книги сверху`}}},presets:[{W:1200,D:400},{W:1600},{W:2e3},{W:2400,D:480}],areas:{cabinet:{name:{en:`Cabinet and legs`,ru:`Корпус и ножки`},kinds:[`wood`,`paint`],material:`walnut`},fronts:{name:{en:`Doors and drawers`,ru:`Дверцы и ящики`},kinds:[`wood`,`paint`],material:`walnut`},metal:{name:{en:`Handles and lamp`,ru:`Ручки и лампа`},kinds:[`metal`],material:`brass`},shade:{name:{en:`Lampshade`,ru:`Абажур`},kinds:[`fabric`,`paint`],material:`linen-oat`},books:{name:{en:`Books`,ru:`Книги`},kinds:[`fabric`,`leather`,`paint`],material:`wool-green`},paper:{name:{en:`Paper`,ru:`Бумага`},material:`cotton-white`,fixed:!0}},placement:{backs:!0,clearance:{front:600}},define:{leg:[{name:`leg`,bar:[`fx`,`fy`,3,`tx`,`ty`,`base`],d:[21,40],area:`cabinet`},{name:`ferrule`,let:{t:`42 / base`},bar:[`fx`,`fy`,3,`fx + (tx - fx) * t`,`fy + (ty - fy) * t`,42],d:[23,27],edge:1,area:`metal`}],book:[{name:`cover`,box:[`-bw / 2`,`-bd / 2`,`bw / 2`,`bd / 2`],r:2,body:[{z:[`bz`,`bz + 4`],edge:1},{z:[`bz + bt - 4`,`bz + bt`],edge:1}]},{name:`spine`,only:`3d`,box:[`-bw / 2`,`bd / 2 - 5`,`bw / 2`,`bd / 2`],body:{z:[`bz + 1`,`bz + bt - 1`],edge:1}},{name:`pages`,area:`paper`,only:`3d`,box:[`-bw / 2 + 6`,`-bd / 2 + 6`,`bw / 2 - 6`,`bd / 2 - 4`],body:{z:[`bz + 3`,`bz + bt - 3`],edge:1}},{name:`spine line`,only:`plan`,line:[`-bw / 2`,`bd / 2 - 16`,`bw / 2`,`bd / 2 - 16`]}]},parts:[{let:{T:22,base:`clamp(H * 0.25, 160, 210)`,front:`D - 26`,drawers:`clamp(W * 0.3, 400, 620)`,dl:`(W - drawers) / 2`,div:18,stile:36,tam:`dl - div - T - stile`,n:`max(1, round(tam / 22))`,sw:`tam / n`,z0:`base + T`,z1:`H - T`}},{name:`top`,area:`cabinet`,box:[0,0,`W`,`D`]},{name:`front line`,line:[0,`front`,`W`,`front`]},{name:`front joints`,line:[`dl`,`front`,`dl`,`D`],mirrorX:`W / 2`},{name:`lamp`,note:`stands above H, which is the height of the cabinet`,overhang:!0,when:`decor`,let:{sr:`min(150, D / 2 - 40)`},move:[`clamp(W * 0.16, 200, 330)`,`D * 0.47`],group:[{name:`shade`,area:`shade`,ellipse:[0,0,`sr`]},{name:`drum`,only:`3d`,area:`shade`,ellipse:[0,0,`sr * 0.76`],body:{z:[`H + 260`,`H + 460`],taper:1.31,edge:1.5,dome:[-12,-20]}},{name:`shade top`,ellipse:[0,0,`sr * 0.76`]},{name:`finial`,area:`metal`,ellipse:[0,0,12],body:{z:[`H + 460`,`H + 484`],edge:8}},{name:`stem`,area:`metal`,bar:[0,0,`H + 10`,0,0,`H + 465`],d:12},{name:`foot`,only:`3d`,area:`metal`,ellipse:[0,0,75],body:{z:[`H`,`H + 16`],edge:[4,6]}}]},{name:`books`,overhang:!0,when:`decor`,move:[`W - clamp(W * 0.2, 240, 420)`,`D * 0.5`],group:[{name:`lower book`,let:{bw:290,bd:215,bt:32,bz:`H`},area:`books`,rotate:[-4,0,0],use:`book`},{name:`upper book`,let:{bw:230,bd:160,bt:24,bz:`H + 32`},area:`books`,rotate:[9,0,0],use:`book`}]},{name:`in 3D`,only:`3d`,area:`cabinet`,group:[{name:`top board`,face:[[0,`H`],[`W`,`H`],[`W - T`,`H - T`],[`T`,`H - T`]],y:[0,`D`],edge:1.5,grain:`x`},{name:`bottom board`,face:[[`T`,`z0`],[`W - T`,`z0`],[`W`,`base`],[0,`base`]],y:[0,`D`],edge:1.5,grain:`x`},{name:`sides`,face:[[0,`base`],[0,`H`],[`T`,`z1`],[`T`,`z0`]],y:[0,`D`],edge:1.5,grain:`z`,mirrorX:`W / 2`},{name:`inside`,box:[`T - 2`,8,`W - T + 2`,`front - 14`],body:{z:[`z0 - 2`,`z1 + 2`],edge:.5,grain:`x`}},{name:`dividers`,box:[`dl - div`,`front - 20`,`dl`,`front + 8`],body:{z:[`z0 - 1`,`z1 + 1`],edge:1,grain:`z`},mirrorX:`W / 2`},{name:`tambour doors`,area:`fronts`,mirrorX:`W / 2`,group:[{name:`slats`,repeat:`n`,box:[`T + i * sw + 1`,`front - 16`,`T + (i + 1) * sw - 1`,`front`],r:[0,0,7,7],body:{z:[`z0`,`z1`],edge:.5,grain:`z`}},{name:`stile`,box:[`dl - div - stile + 1`,`front - 16`,`dl - div - 1`,`front`],body:{z:[`z0`,`z1`],edge:1.5,grain:`z`}},{name:`door pull`,area:`metal`,box:[`dl - div - stile / 2 - 5`,`front - 2`,`dl - div - stile / 2 + 5`,`front + 16`],r:3,body:{z:[`(z0 + z1) / 2 - 70`,`(z0 + z1) / 2 + 70`],edge:2}}]},{name:`drawers`,area:`fronts`,repeat:3,each:{h:`z1 - z0`,a:`z1 - h * (i == 0 ? 0.28 : i == 1 ? 0.61 : 1)`,b:`z1 - h * (i == 0 ? 0 : i == 1 ? 0.28 : 0.61)`},group:[{name:`drawer front`,panel:[`dl + 2`,`a + 1.5`,`W - dl - 2`,`b - 1.5`],y:[`front - 18`,`front`],edge:1.5,grain:`x`},{name:`knobs`,area:`metal`,let:{kx:`drawers / 2 - drawers * 0.26`},group:[{name:`neck`,bar:[`dl + kx`,`front - 2`,`(a + b) / 2`,`dl + kx`,`front + 12`,`(a + b) / 2`],d:10,mirrorX:`W / 2`},{name:`knob`,panel:[`dl + kx - 13`,`(a + b) / 2 - 13`,`dl + kx + 13`,`(a + b) / 2 + 13`],y:[`front + 11`,`front + 21`],r:13,edge:3,dome:[3,0],mirrorX:`W / 2`}]}]},{name:`rails`,repeat:2,each:{y:`i == 0 ? 85 : D - 85`},box:[110,`y - 11`,`W - 110`,`y + 11`],body:{z:[`base - 34`,`base + 2`],edge:1.5}},{name:`end rails`,box:[119,80,141,`D - 80`],body:{z:[`base - 34`,`base + 2`],edge:1.5},mirrorX:`W / 2`},{name:`legs`,mirrorX:`W / 2`,group:[{name:`corner legs`,repeat:2,each:{tx:130,fx:88,ty:`i == 0 ? 85 : D - 85`,fy:`i == 0 ? 55 : D - 55`},use:`leg`}]},{name:`middle legs`,when:`W > 2000`,repeat:2,each:{tx:`W / 2`,fx:`W / 2`,ty:`i == 0 ? 85 : D - 85`,fy:`i == 0 ? 55 : D - 55`},use:`leg`}]}]},he={format:1,id:`slatted-tv-stand`,name:{en:`Slatted TV stand`,ru:`ТВ-тумба с рейками`},category:`storage`,params:{W:{type:`length`,min:1100,max:2300,default:1500,step:10},D:{type:`length`,min:340,max:480,default:370,step:10},H:{type:`length`,min:420,max:620,default:470,step:10},side:{type:`choice`,values:[`right`,`left`],default:`right`,label:{en:`Open shelves`,ru:`Открытые полки`}},decor:{type:`toggle`,default:!0,label:{en:`Things on it`,ru:`Вещи на тумбе`}}},presets:[{W:1200},{W:1500},{W:1800,D:400},{W:2100,D:400}],areas:{cabinet:{name:{en:`Cabinet and legs`,ru:`Корпус и ножки`},kinds:[`wood`,`paint`],material:`walnut`},fronts:{name:{en:`Slatted doors`,ru:`Реечные дверцы`},kinds:[`wood`,`paint`],material:`walnut`},decor:{name:{en:`Vases and bowl`,ru:`Вазы и чаша`},kinds:[`paint`,`stone`,`metal`],material:`paint-white`},paper:{name:{en:`Paper`,ru:`Бумага`},material:`cotton-white`,fixed:!0},grass:{name:{en:`Dried grass`,ru:`Сухоцветы`},material:`velvet-sand`,fixed:!0}},placement:{backs:!0,clearance:{front:600}},define:{book:[{name:`cover`,box:[`-bw / 2`,`-bd / 2`,`bw / 2`,`bd / 2`],r:2,body:[{z:[`bz`,`bz + 4`],edge:1},{z:[`bz + bt - 4`,`bz + bt`],edge:1}]},{name:`spine`,only:`3d`,box:[`-bw / 2`,`bd / 2 - 5`,`bw / 2`,`bd / 2`],body:{z:[`bz + 1`,`bz + bt - 1`],edge:1}},{name:`pages`,area:`paper`,only:`3d`,box:[`-bw / 2 + 6`,`-bd / 2 + 6`,`bw / 2 - 6`,`bd / 2 - 4`],body:{z:[`bz + 3`,`bz + bt - 3`],edge:1}}],sprigs:[{name:`sprigs`,area:`grass`,repeat:9,each:{a:`i * 137.5 + seed * 40`,out:`rand(i + seed * 20, 45, 105)`,up:`rand(i + seed * 20 + 9, 130, 210) - out * 0.5`},group:[{name:`stem`,tube:[[0,0,`z - 12`],[`cos(a) * out * 0.3`,`sin(a) * out * 0.3`,`z + up * 0.55`],[`cos(a) * out`,`sin(a) * out`,`z + up`]],d:[2.5,2.5,6,10,8,3],edge:1},{name:`stem line`,only:`plan`,curve:[[0,0],[`cos(a + 8) * out * 0.55`,`sin(a + 8) * out * 0.55`],[`cos(a) * out`,`sin(a) * out`]]}]}]},parts:[{let:{T:20,f:`D - 22`,base:`clamp(H * 0.385, 150, 230)`,open:`clamp(W * 0.335, 420, 620)`,dw:`W - open`,n:`max(1, round(dw / 500))`,w:`dw / n`,m:`round(w / 21)`,sw:`(w - 3) / m`,mid:`(base + H) / 2`,leg:`clamp(W * 0.115, 130, 220)`}},{name:`all`,flip:`side == 'left'`,group:[{name:`top`,area:`cabinet`,path:[[0,0],[`W`,0],[`W`,`D`],[`dw`,`D`],[`dw`,`f`],[0,`f`]],body:{z:[`H - T`,`H`],edge:1.5,grain:`x`}},{name:`doors`,area:`fronts`,repeat:`n`,as:`k`,move:[`k * w`,0],group:[{name:`door from above`,only:`plan`,box:[0,`f`,`w`,`D`]},{name:`door`,panel:[1.5,`base`,`w - 1.5`,`H - 1`],y:[`f + 0.5`,`D - 8`],edge:1,grain:`z`},{name:`slats`,only:`3d`,repeat:`m`,box:[`1.5 + i * sw + 2.5`,`D - 10`,`1.5 + (i + 1) * sw - 2.5`,`D`],r:[0,0,6,6],body:{z:[`base`,`H - 1`],edge:.5,grain:`z`}}]},{name:`things on top`,when:`decor`,overhang:!0,group:[{name:`books`,move:[`dw * 0.72`,`D * 0.48`],group:[{name:`lower book`,let:{bw:210,bd:160,bt:32,bz:`H`},area:`grass`,rotate:[-2,0,0],use:`book`},{name:`upper book`,let:{bw:210,bd:150,bt:24,bz:`H + 32`},area:`paper`,rotate:[4,0,0],use:`book`},{name:`sculpture`,area:`decor`,only:`3d`,tube:[[-52,0,`H + 56`],[-52,0,`H + 144`],[0,0,`H + 144`],[0,0,`H + 74`],[52,0,`H + 74`],[52,0,`H + 160`]],bend:26,d:22,edge:5},{name:`sculpture from above`,only:`plan`,area:`decor`,box:[-63,-11,63,11],r:11}]},{name:`low vase`,move:[`dw + open * 0.22`,`D * 0.46`],group:[{let:{z:`H + 150`,seed:3},name:`grass`,use:`sprigs`},{name:`vase`,only:`3d`,area:`decor`,tube:[[0,0,`H`],[0,0,`H + 150`]],d:[66,76,78,76,66,44,50],edge:2},{name:`vase from above`,only:`plan`,area:`decor`,ellipse:[0,0,39]}]},{name:`tall vase`,area:`decor`,move:[`dw + open * 0.62`,`D * 0.5`],group:[{name:`vase`,only:`3d`,tube:[[0,0,`H`],[0,0,`H + 250`]],d:[96,84,58,88,104,106,106,108],edge:2},{name:`vase from above`,only:`plan`,ellipse:[0,0,54]},{name:`mouth from above`,only:`plan`,ellipse:[0,0,42]}]}]},{name:`in 3D`,only:`3d`,area:`cabinet`,group:[{name:`closed part`,box:[0,0,`dw`,`f`],body:{z:[`base`,`H - T`],edge:1,grain:`x`}},{name:`bottom board`,box:[`dw`,0,`W`,`D`],body:{z:[`base`,`base + T`],edge:1.5,grain:`x`}},{name:`side board`,box:[`W - T`,0,`W`,`D`],body:{z:[`base + T`,`H - T`],edge:1.5,grain:`z`}},{name:`partition`,box:[`dw`,0,`dw + 12`,`D`],body:{z:[`base + T`,`H - T`],edge:1,grain:`z`}},{name:`back`,box:[`dw + 10`,1,`W - T + 2`,9],body:{z:[`base + T - 1`,`H - T + 1`],edge:.5,grain:`x`}},{name:`shelf`,box:[`dw + 11`,8,`W - T + 1`,`D - 4`],body:{z:[`mid - 8`,`mid + 8`],edge:1,grain:`x`}},{name:`frame below`,face:[[25,`base`],[`W - 25`,`base`],[`W - leg - 20`,`base - 36`],[`leg + 20`,`base - 36`]],y:[58,`D - 58`],edge:1.5,grain:`x`},{name:`legs`,mirrorX:`W / 2`,repeat:2,each:{s:`i == 0 ? -1 : 1`},bar:[`leg - 18`,`D / 2 + s * (D / 2 - 20)`,0,`leg + 8`,`D / 2 + s * (D / 2 - 52)`,`base + 1`],d:[25,40],edge:2},{name:`things on the shelves`,when:`decor`,group:[{name:`bowl`,area:`decor`,tube:[[`W - T - 85`,`D * 0.55`,`mid + 8`],[`W - T - 85`,`D * 0.55`,`mid + 68`]],d:[66,100,112,116],edge:2},{name:`ball`,area:`decor`,ellipse:[`dw + 80`,`D * 0.6`,38],body:{z:[`base + T`,`base + T + 76`],edge:37}},{name:`upper books`,move:[`dw + 135`,`D * 0.55`],group:[{name:`first book`,let:{bw:200,bd:150,bt:26,bz:`mid + 8`},area:`grass`,use:`book`},{name:`second book`,let:{bw:180,bd:140,bt:24,bz:`mid + 34`},area:`paper`,rotate:[-3,0,0],use:`book`}]},{name:`lower books`,move:[`W - T - 125`,`D * 0.55`],group:[{name:`first book`,let:{bw:200,bd:160,bt:26,bz:`base + T`},area:`paper`,use:`book`},{name:`second book`,let:{bw:190,bd:150,bt:24,bz:`base + T + 26`},area:`grass`,rotate:[3,0,0],use:`book`}]}]}]}]}]},ge={format:1,id:`sofa`,name:{en:`Sofa`,ru:`Диван`},category:`seating`,params:{W:{type:`length`,min:1200,max:3200,default:2e3,step:10},D:{type:`length`,min:750,max:1800,default:800,step:10},H:{type:`length`,min:700,max:1e3,default:800,step:10},chaise:{type:`choice`,values:[`none`,`left`,`right`],default:`none`,label:{en:`Chaise`,ru:`Оттоманка`}},pillows:{type:`count`,min:0,max:2,default:1,label:{en:`Pillows`,ru:`Подушки`}}},presets:[{W:1400,D:800},{W:2e3,D:800},{W:2400,D:900},{W:2600,D:1500,chaise:`left`}],areas:{upholstery:{name:{en:`Upholstery`,ru:`Обивка`},kinds:[`fabric`,`leather`],material:`linen-sage`},pillows:{name:{en:`Pillows`,ru:`Подушки`},kinds:[`fabric`,`leather`],material:`wool-green`},legs:{name:{en:`Legs`,ru:`Ножки`},kinds:[`wood`,`metal`],material:`oak`}},placement:{backs:!0,clearance:{front:450}},define:{leg:[{bar:[`lx`,`ly`,0,`lx`,`ly`,115],d:[26,42],area:`legs`}]},parts:[{let:{long:`chaise != 'none'`,F:`long ? min(D, clamp(D * 0.62, 800, 950)) : D`,arm:`clamp(W * 0.1, 150, 240)`,back:230,n:`max(1, round((W - 2 * arm) / 640))`,cw:`(W - 2 * arm) / n`,seat:430}},{name:`frame`,area:`upholstery`,path:[[0,0,{r:50}],[`W`,0,{r:50}],[`W`,`F - 30`,{r:50}],[`W - arm`,`F - 30`,{r:45}],[`W - arm`,`F - 110`],[`arm`,`F - 110`],[`arm`,`F - 30`,{r:45}],[0,`F - 30`,{r:50}]]},{name:`seats`,area:`upholstery`,repeat:`n`,each:{ends:`chaise == 'left' && i == 0 || chaise == 'right' && i == n - 1 ? D : F`},box:[`arm + i * cw`,`back`,`arm + (i + 1) * cw`,`ends`],r:[0,0,50,50],body:{z:[255,`seat`],edge:[32,45],dome:26,inset:1}},{name:`back cushions`,repeat:`n`,path:[[`arm + i * cw`,`back`],[`arm + (i + 1) * cw`,`back`,{bulge:48}]],fill:!1},{name:`back rest`,area:`upholstery`,box:[`arm * 0.55`,55,`W - arm * 0.55`,`back`],r:28},{name:`left pillow`,area:`pillows`,when:`pillows >= 1`,pillow:[`arm + 150`,`back + 0.48 * (F - back)`,350,350],seed:3,rotate:[48,`arm + 150`,`back + 0.48 * (F - back)`]},{name:`right pillow`,area:`pillows`,when:`pillows >= 2`,pillow:[`W - arm - 130`,`back + 210`,340,340],seed:8,rotate:[-14,`W - arm - 130`,`back + 210`]},{name:`in 3D`,only:`3d`,area:`upholstery`,group:[{name:`base`,box:[20,20,`W - 20`,`F - 50`],r:40,body:{z:[100,270],edge:15}},{name:`arms`,box:[0,0,`arm - 3`,`F - 30`],r:50,mirrorX:`W / 2`,body:{z:[100,590],edge:45,dome:10}},{name:`back frame`,box:[`arm - 40`,0,`W - arm + 40`,160],r:40,body:{z:[100,`H - 70`],edge:40}},{name:`back cushions`,repeat:`n`,panel:[`arm + i * cw + 3`,`seat - 20`,`arm + (i + 1) * cw - 3`,`H`],y:[125,235],r:75,edge:[45,50],dome:[38,0],lean:[7,150,`seat`]},{name:`chaise base`,when:`long && D - F > 60`,let:{cx:`chaise == 'left' ? arm : W - arm - cw`},box:[`cx + 5`,`F - 120`,`cx + cw - 5`,`D - 12`],r:45,body:{z:[100,262],edge:15}},{name:`chaise legs`,when:`long && D - F > 60`,repeat:2,each:{lx:`(chaise == 'left' ? arm : W - arm - cw) + (i == 0 ? 75 : cw - 75)`,ly:`D - 85`},use:`leg`},{name:`legs`,repeat:4,each:{lx:`i % 2 == 0 ? 80 : W - 80`,ly:`i < 2 ? 80 : F - 110`},use:`leg`},{name:`pillows`,area:`pillows`,repeat:`pillows`,each:{px:`i == 0 ? arm + 205 : W - arm - 195`,size:`min(400, (H - seat) * 0.98)`},pillow:[`px`,`back + 25 + size / 2`,`size + 15`,`size`],seed:`i * 5 + 3`,body:{z:`seat - 8`,thick:150,prop:64,spin:`i == 0 ? 7 : -8`}}]}]},_e={format:1,id:`standing-mirror`,name:{en:`Arched standing mirror`,ru:`Напольное зеркало с аркой`},category:`decor`,params:{W:{type:`length`,min:450,max:1e3,default:650,step:10},D:{type:`length`,min:380,max:560,default:450,step:10},H:{type:`length`,min:1500,max:2100,default:1800,step:10}},presets:[{W:500,H:1600},{W:650},{W:900,H:2e3}],areas:{frame:{name:{en:`Frame`,ru:`Рама`},kinds:[`metal`,`wood`,`paint`],material:`steel-black`},glass:{name:{en:`Mirror`,ru:`Зеркало`},material:`mirror`,fixed:!0}},placement:{backs:!1,clearance:{front:600}},parts:[{let:{c:`W / 2`,tilt:`atan2(D * 0.32, H)`,L:`H / cos(tilt)`,s:`D - 34`}},{name:`mirror from above`,only:`plan`,area:`frame`,box:[0,`s - H * tan(tilt)`,`W`,`D`],r:6},{name:`glass from above`,only:`plan`,area:`glass`,box:[16,`s - H * tan(tilt) + 26`,`W - 16`,`D - 5`],r:3},{name:`stay from above`,only:`plan`,area:`frame`,mirrorX:`c`,box:[`c - 130`,0,`c - 108`,`s - H * tan(tilt)`],r:4},{name:`in 3D`,only:`3d`,group:[{name:`mirror`,lean:[`tilt`,`s`,0],group:[{name:`back`,area:`frame`,face:[[8,6],[`W - 8`,6],[`W - 8`,`L - c`,{arc:`c - 8`}],[8,`L - c`]],y:[`s`,`s + 14`],edge:1},{name:`glass`,area:`glass`,face:[[12,10],[`W - 12`,10],[`W - 12`,`L - c`,{arc:`c - 12`}],[12,`L - c`]],y:[`s + 13`,`s + 18`],edge:.5},{name:`rim`,area:`frame`,tube:[[`c`,`s + 14`,12],[`W - 11`,`s + 14`,12],[`W - 11`,`s + 14`,`L - c`],{repeat:31,each:{a:`i * 6`},points:[[`c + (c - 11) * cos(a)`,`s + 14`,`L - c + (c - 11) * sin(a)`]]},[11,`s + 14`,`L - c`],[11,`s + 14`,12]],closed:!0,bend:5,section:[36,20],r:4}]},{name:`stay`,area:`frame`,tube:[[`c - 119`,`s - H * 0.62 * tan(tilt) + 2`,`H * 0.62`],[`c - 119`,12,10],[`c + 119`,12,10],[`c + 119`,`s - H * 0.62 * tan(tilt) + 2`,`H * 0.62`]],bend:20,d:18}]}]},ve={format:1,id:`steel-rack`,name:{en:`Steel rack with wooden shelves`,ru:`Стальной стеллаж с деревянными полками`},category:`storage`,params:{W:{type:`length`,min:600,max:1400,default:1e3,step:10},D:{type:`length`,min:300,max:500,default:400,step:10},H:{type:`length`,min:1200,max:2200,default:1800,step:10}},presets:[{W:600},{W:1e3},{W:1400},{W:1e3,H:1200}],areas:{wood:{name:{en:`Shelves`,ru:`Полки`},kinds:[`wood`,`paint`],material:`oak`},frame:{name:{en:`Frame`,ru:`Рама`},kinds:[`metal`,`paint`],material:`steel-black`}},placement:{backs:!0,clearance:{front:700}},parts:[{let:{p:30,n:`max(3, round(H / 420))`,sh:`(H - 70 - 26) / (n - 1)`}},{name:`top shelf`,area:`wood`,box:[8,8,`W - 8`,`D - 8`],body:{z:[`H - 28`,`H - 2`],edge:2,grain:`x`}},{name:`posts`,area:`frame`,mirrorX:`W / 2`,repeat:2,each:{y:`i * (D - p)`},box:[0,`y`,`p`,`y + p`],body:{z:[0,`H`],edge:2}},{name:`in 3D`,only:`3d`,repeat:`n`,each:{z:`70 + i * sh`},group:[{name:`shelf`,area:`wood`,when:`i < n - 1`,box:[8,8,`W - 8`,`D - 8`],body:{z:[`z`,`z + 26`],edge:2,grain:`x`}},{name:`front and back rails`,area:`frame`,repeat:2,as:`k`,each:{y:`k == 0 ? 3 : D - 15`},box:[`p - 1`,`y`,`W - p + 1`,`y + 12`],body:{z:[`z - 26`,`z + 1`],edge:1.5}},{name:`side rails`,area:`frame`,mirrorX:`W / 2`,box:[3,`p - 1`,15,`D - p + 1`],body:{z:[`z - 26`,`z + 1`],edge:1.5}}]}]},ye={format:1,id:`swivel-lounge-chair`,name:{en:`Swivel lounge chair in a wooden shell`,ru:`Вращающееся кресло в деревянной скорлупе`},category:`seating`,params:{W:{type:`length`,min:780,max:900,default:840,step:10},D:{type:`length`,min:800,max:920,default:860,step:10},H:{type:`length`,min:950,max:1100,default:1020,step:10}},areas:{cushion:{name:{en:`Cushions`,ru:`Подушки`},kinds:[`leather`,`fabric`],material:`leather-cognac`},shell:{name:{en:`Shell`,ru:`Скорлупа`},kinds:[`wood`,`paint`],material:`walnut`},base:{name:{en:`Base`,ru:`Основание`},kinds:[`metal`],material:`steel-black`}},placement:{backs:!1,clearance:{front:450}},parts:[{let:{c:`W / 2`,L:`(H - 360) / cos(18)`,s:`8 + L * sin(18)`,cy:`D * 0.57`}},{name:`star`,area:`base`,repeat:5,each:{a:`90 + i * 72`},group:[{name:`spoke from above`,only:`plan`,box:[`c`,`cy - 13`,`c + 330`,`cy + 13`],r:10,rotate:[`a`,`c`,`cy`]},{name:`spoke`,bar:[`c`,`cy`,74,`c + 326 * cos(a)`,`cy + 326 * sin(a)`,14],d:[46,26],edge:8}]},{name:`shell from above`,only:`plan`,area:`shell`,path:[[0,`cy - 125`,{r:30}],[96,`cy - 135`],[`W - 96`,`cy - 135`],[`W`,`cy - 125`,{r:30}],[`W`,`cy + 115`,{r:40}],[`W - 96`,`cy + 115`],[96,`cy + 115`],[0,`cy + 115`,{r:40}]]},{name:`seat`,area:`cushion`,box:[`c - 262`,`s + 40`,`c + 262`,`D - 18`],r:[60,60,120,120],bulge:[0,6,18,6],body:{z:[366,440],edge:[44,40],dome:28,piping:7,rise:`(y - D / 2) * 0.09`}},{name:`back from above`,only:`plan`,area:`shell`,path:[[`c - 215`,40,{r:50,bulge:40}],[`c + 215`,40,{r:50}],[`c + 262`,`s + 90`,{r:60,bulge:-40}],[`c - 262`,`s + 90`,{r:60}]]},{name:`back cushion from above`,only:`plan`,area:`cushion`,path:[[`c - 196`,66,{r:50,bulge:34}],[`c + 196`,66,{r:50}],[`c + 240`,`s + 110`,{r:60,bulge:-24}],[`c - 240`,`s + 110`,{r:60}]]},{name:`in 3D`,only:`3d`,group:[{name:`hub`,area:`base`,bar:[`c`,`cy`,48,`c`,`cy`,110],d:[66,52],edge:8},{name:`post`,area:`base`,bar:[`c`,`cy`,100,`c`,`cy`,345],d:42},{name:`arms`,area:`shell`,tube:[[6,`cy - 5`,588],[92,`cy - 5`,566],[138,`cy - 5`,400],[230,`cy - 5`,350],[`W - 230`,`cy - 5`,350],[`W - 138`,`cy - 5`,400],[`W - 92`,`cy - 5`,566],[`W - 6`,`cy - 5`,588]],bend:60,section:[240,15],r:6,edge:6},{name:`seat shell`,area:`shell`,box:[`c - 225`,`s - 6`,`c + 225`,`D - 80`],r:110,body:{z:[342,374],edge:12,taper:.84}},{name:`back`,lean:[18,`s`,360],group:[{name:`back shell`,area:`shell`,panel:[`c - 262`,366,`c + 262`,`350 + L`],y:[`s`,`s + 15`],r:170,edge:6,wrap:74},{name:`back cushion`,area:`cushion`,panel:[`c - 246`,390,`c + 246`,`300 + L`],y:[`s + 14`,`s + 92`],r:150,edge:[44,40],dome:[14,0],wrap:74,tuft:[2,4],pull:16},{name:`head rest`,area:`cushion`,panel:[`c - 200`,`160 + L`,`c + 200`,`356 + L`],y:[`s + 30`,`s + 124`],r:80,edge:[40,42],dome:[16,0],wrap:46}]}]}]},be={format:1,id:`tall-side-table`,name:{en:`Tall round side table`,ru:`Высокий круглый столик`},category:`tables`,params:{W:{type:`length`,min:360,max:600,default:440,step:10},D:{type:`length`,min:360,max:600,default:440,step:10},H:{type:`length`,min:600,max:800,default:720,step:10}},presets:[{W:380,D:380},{W:440,D:440},{W:560,D:560}],areas:{wood:{name:{en:`Wood`,ru:`Дерево`},kinds:[`wood`,`paint`],material:`mahogany`}},placement:{backs:!1},parts:[{let:{c:`W / 2`,d:`D / 2`}},{name:`top`,area:`wood`,ellipse:[`c`,`d`,`c`,`d`],body:{z:[`H - 22`,`H`],edge:8}},{name:`edge from above`,area:`wood`,only:`plan`,fill:!1,ellipse:[`c`,`d`,`c - 24`,`d - 24`]},{name:`in 3D`,area:`wood`,only:`3d`,group:[{name:`apron`,ellipse:[`c`,`d`,`c - 30`,`d - 30`],body:{z:[`H - 76`,`H - 21`],edge:3}},{name:`shelf`,ellipse:[`c`,`d`,`c * 0.66`,`d * 0.66`],body:{z:[`H * 0.3`,`H * 0.3 + 18`],edge:5}},{name:`legs`,repeat:4,each:{sx:`i % 2 == 0 ? -0.7071 : 0.7071`,sy:`i < 2 ? -0.7071 : 0.7071`},tube:[[`c + sx * (c - 34)`,`d + sy * (d - 34)`,`H - 30`],[`c + sx * (c - 46)`,`d + sy * (d - 46)`,`H * 0.7`],[`c + sx * (c * 0.68)`,`d + sy * (d * 0.68)`,`H * 0.38`],[`c + sx * (c * 0.72)`,`d + sy * (d * 0.72)`,`H * 0.2`],[`c + sx * (c - 14)`,`d + sy * (d - 14)`,`1 + c * 0.027`]],d:[36,32,30,28,28],edge:3}]}]},xe={format:1,id:`television`,name:{en:`Television on feet`,ru:`Телевизор на ножках`},category:`appliances`,params:{W:{type:`length`,min:900,max:1950,default:1230,step:10},D:{type:`length`,min:220,max:360,default:260,step:10},H:{type:`length`,min:560,max:1180,default:780,step:10}},presets:[{W:970,H:620},{W:1230,H:780},{W:1450,H:900},{W:1670,H:1030}],areas:{body:{name:{en:`Case and feet`,ru:`Корпус и ножки`},kinds:[`plastic`,`metal`],material:`plastic-black`},screen:{name:{en:`Screen`,ru:`Экран`},material:`glass-black`,fixed:!0}},placement:{backs:!0,clearance:{front:1500}},parts:[{let:{d:`D / 2`,z0:74}},{name:`feet`,area:`body`,mirrorX:`W / 2`,group:[{name:`foot from above`,only:`plan`,box:[`W * 0.16 - 12`,0,`W * 0.16 + 12`,`D`],r:8},{name:`foot`,only:`3d`,tube:[[`W * 0.16`,9,7],[`W * 0.16`,`d`,`z0 + 14`],[`W * 0.16`,`D - 9`,7]],bend:24,section:[24,13],r:4,edge:3}]},{name:`back`,area:`body`,box:[`W * 0.12`,`d - 40`,`W * 0.88`,`d`],r:[20,20,0,0]},{name:`set`,area:`body`,box:[0,`d - 6`,`W`,`d + 14`],r:4},{name:`in 3D`,only:`3d`,group:[{name:`back`,area:`body`,panel:[`W * 0.12`,`z0 + 8`,`W * 0.88`,`z0 + (H - z0) * 0.62`],y:[`d - 42`,`d`],r:14,edge:[2,18]},{name:`set`,area:`body`,panel:[0,`z0`,`W`,`H`],y:[`d - 6`,`d + 14`],r:7,edge:3},{name:`screen`,area:`screen`,panel:[7,`z0 + 18`,`W - 7`,`H - 7`],y:[`d + 10`,`d + 15`],r:4,edge:.6}]}]},Se={format:1,id:`toilet`,name:{en:`Toilet with a cistern`,ru:`Унитаз с бачком`},category:`bathroom`,params:{W:{type:`length`,min:350,max:400,default:370,step:5},D:{type:`length`,min:600,max:720,default:670,step:10},H:{type:`length`,min:760,max:860,default:800,step:10}},areas:{body:{name:{en:`Ceramic`,ru:`Керамика`},kinds:[`paint`],material:`enamel-white`},seat:{name:{en:`Seat`,ru:`Сиденье`},kinds:[`plastic`,`wood`,`paint`],material:`plastic-white`},metal:{name:{en:`Button`,ru:`Кнопка`},kinds:[`metal`],material:`chrome`}},placement:{backs:!0,clearance:{front:600,left:200,right:200}},parts:[{let:{c:`W / 2`,a:175,r:`c - 6`}},{name:`foot`,only:`3d`,area:`body`,path:[[`c - r * 0.86`,40],[`c + r * 0.86`,40],[`c + r * 0.86`,`D - r - 24`,{arc:`r * 0.86`}],[`c - r * 0.86`,`D - r - 24`]],body:{z:[0,398],edge:[16,16],taper:.78}},{name:`bowl`,area:`body`,path:[[`c - r`,`a - 40`,{r:20}],[`c + r`,`a - 40`,{r:20}],[`c + r`,`D - r`,{arc:`r`}],[`c - r`,`D - r`]],body:{z:[330,402],edge:[12,40]}},{name:`seat`,area:`seat`,path:[[`c - r + 4`,`a + 20`,{r:30}],[`c + r - 4`,`a + 20`,{r:30}],[`c + r - 4`,`D - r`,{arc:`r - 4`}],[`c - r + 4`,`D - r`]],body:[{z:[402,420],edge:7},{z:[420.5,440],edge:8,dome:5,inset:2}]},{name:`seat ring`,only:`plan`,area:`seat`,fill:!1,path:[[`c - r + 60`,`a + 110`,{r:60}],[`c + r - 60`,`a + 110`,{r:60}],[`c + r - 60`,`D - r - 6`,{arc:`r - 60`}],[`c - r + 60`,`D - r - 6`]]},{name:`cistern`,area:`body`,box:[0,0,`W`,`a`],r:[10,10,34,34],body:[{z:[396,`H - 36`],edge:[10,8],inset:5},{z:[`H - 38`,`H - 5`],edge:9}]},{name:`button`,area:`metal`,ellipse:[`c`,`a / 2`,27],body:{z:[`H - 6`,`H`],edge:2}}]},Ce={format:1,id:`tripod-lamp`,name:{en:`Tripod floor lamp`,ru:`Торшер на треноге`},category:`decor`,params:{W:{type:`length`,min:420,max:650,default:520,step:10},D:{type:`length`,min:420,max:650,default:520,step:10},H:{type:`length`,min:1300,max:1700,default:1550,step:10}},areas:{shade:{name:{en:`Shade`,ru:`Абажур`},kinds:[`fabric`],material:`linen-oat`},legs:{name:{en:`Legs`,ru:`Ножки`},kinds:[`wood`,`metal`,`paint`],material:`oak`},metal:{name:{en:`Fittings`,ru:`Фурнитура`},kinds:[`metal`],material:`brass`}},placement:{backs:!1},parts:[{let:{c:`W / 2`,d:`D / 2`,r:`min(c, d)`,zh:`H - 330`}},{name:`shade`,area:`shade`,only:`plan`,ellipse:[`c`,`d`,`c`,`d`]},{name:`shade in 3D`,only:`3d`,area:`shade`,ellipse:[`c`,`d`,`c * 0.8`,`d * 0.8`],body:{z:[`H - 300`,`H`],edge:3,taper:1.25}},{name:`top ring`,only:`plan`,area:`shade`,ellipse:[`c`,`d`,`c * 0.8`,`d * 0.8`]},{name:`fitting`,only:`plan`,area:`metal`,ellipse:[`c`,`d`,22]},{name:`in 3D`,only:`3d`,group:[{name:`legs`,area:`legs`,repeat:3,each:{a:`90 + i * 120`},bar:[`c + (r - 26) * cos(a)`,`d + (r - 26) * sin(a)`,2,`c + 26 * cos(a)`,`d + 26 * sin(a)`,`zh`],d:[24,34],edge:3},{name:`hub`,area:`metal`,bar:[`c`,`d`,`zh - 40`,`c`,`d`,`zh + 14`],d:84,edge:6},{name:`stem`,area:`metal`,bar:[`c`,`d`,`zh`,`c`,`d`,`H + 8`],d:16},{name:`knob`,area:`metal`,bar:[`c`,`d`,`H - 2`,`c`,`d`,`H + 18`],d:[26,18],edge:6}]}]},we={format:1,id:`tub-chair`,name:{en:`Tub chair`,ru:`Кресло-ракушка`},category:`seating`,params:{W:{type:`length`,min:680,max:880,default:750,step:10},D:{type:`length`,min:660,max:840,default:720,step:10},H:{type:`length`,min:680,max:840,default:740,step:10}},presets:[{W:700,D:680,H:700},{W:750,D:720,H:740},{W:850,D:800,H:780}],areas:{upholstery:{name:{en:`Upholstery`,ru:`Обивка`},kinds:[`fabric`,`leather`],material:`velvet-rose`},seat:{name:{en:`Seat cushion`,ru:`Подушка сиденья`},kinds:[`fabric`,`leather`],material:`velvet-rose`},legs:{name:{en:`Legs`,ru:`Ножки`},kinds:[`metal`,`wood`],material:`brass`}},placement:{backs:!1,clearance:{front:400}},parts:[{let:{wall:70,deep:34,c:`W / 2`,ends:`D - 46`,rad:`180 / pi`}},{name:`seat`,area:`seat`,let:{rs:`c - wall - deep + 14`},path:[[`c - rs`,`c`,{arc:`rs`}],[`c + rs`,`c`],[`c + rs`,`D - 34`,{r:50,bulge:34}],[`c - rs`,`D - 34`,{r:50}]]},{let:{ri:`c - wall - deep + 6`,len:`ri * 90 / rad + ends - c - 26`,n:`2 * round(len / 66) + 1`,p:`2 * len / n`}},{name:`shell`,area:`upholstery`,path:[[0,`c`,{arc:`c`}],[`W`,`c`],[`W`,`ends`,{r:34}],[`W - wall - deep + 6`,`ends`,{r:12}],{repeat:`n + 1`,each:{s:`len - i * p`,a:`clamp(s / ri * rad, -90, 90)`,o:`abs(s) - ri * abs(a) / rad`},points:[[`c + ri * sin(a)`,`c - ri * cos(a) + o`,{bulge:`i < n ? 9 : 0`}]]},[`wall + deep - 6`,`ends`,{r:12}],[0,`ends`,{r:34}]]},{name:`rim seam`,let:{rw:`c - wall`},path:[[`wall`,`ends - 26`],[`wall`,`c`,{arc:`rw`}],[`W - wall`,`c`],[`W - wall`,`ends - 26`]],closed:!1},{name:`in 3D`,only:`3d`,area:`upholstery`,group:[{let:{flare:4,f:`tan(flare)`,arm:`clamp(H - 120, 580, 700)`,foot:165,seat:440,tube:72,R:`c - (arm - tube / 2) * f`,cy:`R + (H - tube / 2) * f`,L:`ends - cy`,S:`R * 90 / rad + L`,drop:`(H - arm) / 2`,low:`(H + arm) / 2 - tube / 2`}},{note:"the rim sinks from the back to the arms by `sink` along its length `S`; the foot is `k` as large as the rim",let:{ro:`c - 3`,rt:`c - tube / 2`,k:`1 - (H - foot) * f / c`,mid:`ends / 2`,St:`rt * 90 / rad + ends - c`}},{name:`wall`,path:[[`c - ro`,`c`,{arc:`ro`}],[`c + ro`,`c`],[`c + ro`,`ends - 48`],[`c + ro - 64`,`ends - 48`],[`c + ro - 64`,`c`,{arc:`64 - ro`}],[`c + 64 - ro`,`c`],[`c + 64 - ro`,`ends - 48`],[`c - ro`,`ends - 48`]],body:{z:[`foot`,`H - tube / 2`],edge:4,taper:`k`,grain:`z`,rise:`drop * (cos(180 * min(1, (y > c ? rt * 90 / rad + y - c : rt * abs(atan2(x - c, c - y)) / rad) / St)) - 1)`}},{name:`rim`,d:`tube`,bend:48,edge:10,tube:[[`c - rt * k`,`mid + (ends - tube / 2 - mid) * k`,`foot + 2`],[`c - rt`,`ends - tube / 2`,`arm - tube / 2`],[`c - rt`,`(ends + c) / 2`,`arm - tube / 2 + drop * (1 - cos(180 * (ends - c) / 2 / St))`],{repeat:19,each:{a:`i * 10 - 90`},points:[[`c + rt * sin(a)`,`c - rt * cos(a)`,`H - tube / 2 + drop * (cos(180 * rt * abs(a) / rad / St) - 1)`]]},[`c + rt`,`(ends + c) / 2`,`arm - tube / 2 + drop * (1 - cos(180 * (ends - c) / 2 / St))`],[`c + rt`,`ends - tube / 2`,`arm - tube / 2`],[`c + rt * k`,`mid + (ends - tube / 2 - mid) * k`,`foot + 2`]]},{let:{rc:`R - wall - deep + 590 * f`,lc:`rc * 90 / rad + L - 24`,m:`2 * round(lc / 66) + 1`,q:`2 * lc / m`}},{name:`channels`,repeat:`m`,each:{s:`(i - (m - 1) / 2) * q`,turn:`clamp(s / rc * rad, -90, 90)`,u:`s - rc * turn / rad`,top:`arm + (H - arm) * (1 + cos(180 * min(1, abs(s) / lc))) / 2 - 24`},panel:[`c + u - q / 2 - 1`,`seat - 140`,`c + u + q / 2 + 1`,`top`],y:[`cy - R + wall - 26`,`cy - R + wall + deep`],edge:[26,30],lean:[`flare`,`cy - R`,0],rotate:[`turn`,`c`,`cy`]},{let:{in:`c - R + wall + deep - 380 * f - 8`}},{name:`base`,let:{b:`R - 30`},path:[[`c - b`,`cy`,{arc:`b`}],[`c + b`,`cy`],[`c + b`,`ends - 14`,{r:40,bulge:14}],[`c - b`,`ends - 14`,{r:40}]],body:{z:[`foot + 6`,300],edge:14}},{name:`seat`,area:`seat`,let:{rs:`c - in`},path:[[`c - rs`,`cy`,{arc:`rs`}],[`c + rs`,`cy`],[`c + rs`,`D - 34`,{r:50,bulge:34}],[`in`,`D - 34`,{r:50}]],body:{z:[290,`seat`],edge:[50,58],dome:24}},{name:`legs`,area:`legs`,mirrorX:`c`,group:[{name:`front leg`,bar:[`c - R + 52`,`ends - 34`,2,`c - R + 74`,`ends - 62`,`foot + 20`],d:[13,22],edge:2},{name:`back leg`,bar:[`c - R * 0.62`,`cy - R * 0.62`,2,`c - R * 0.55`,`cy - R * 0.55`,`foot + 20`],d:[13,22],edge:2}]}]}]},Te={format:1,id:`tufted-dining-chair`,name:{en:`Tufted dining chair`,ru:`Стёганый обеденный стул`},category:`seating`,params:{W:{type:`length`,min:440,max:540,default:470,step:10},D:{type:`length`,min:560,max:660,default:600,step:10},H:{type:`length`,min:850,max:1050,default:960,step:10}},areas:{cloth:{name:{en:`Upholstery`,ru:`Обивка`},kinds:[`leather`,`fabric`],material:`leather-cognac`},legs:{name:{en:`Legs`,ru:`Ножки`},kinds:[`wood`,`metal`],material:`ash-black`}},placement:{backs:!1,clearance:{front:450}},parts:[{let:{L:`(H - 440) / cos(9)`,s:`44 + L * sin(9)`}},{name:`seat`,area:`cloth`,box:[0,`s - 20`,`W`,`D`],r:[14,14,34,34],body:{z:[372,480],edge:[26,26],dome:16,belly:5,piping:6}},{name:`back from above`,only:`plan`,area:`cloth`,box:[4,0,`W - 4`,`s + 66`],r:24,bulge:[0,0,6,0]},{name:`roll from above`,only:`plan`,line:[8,62,`W - 8`,62]},{name:`in 3D`,only:`3d`,group:[{name:`back`,lean:[9,`s`,440],group:[{name:`back pad`,area:`cloth`,panel:[6,400,`W - 6`,`432 + L`],y:[`s - 6`,`s + 72`],r:14,edge:[20,26],dome:[10,0],tuft:[3,4],pull:17},{name:`roll`,area:`cloth`,bar:[6,`s + 10`,`404 + L`,`W - 6`,`s + 10`,`404 + L`],d:88,edge:12}]},{name:`legs`,area:`legs`,mirrorX:`W / 2`,group:[{name:`front leg`,bar:[36,`D - 42`,0,38,`D - 46`,380],section:[42,42],r:4,edge:2},{name:`back leg`,bar:[36,34,0,38,`s + 24`,380],section:[42,42],r:4,edge:2}]}]}]},N={format:1,id:`tv-cabinet`,name:{en:`Low TV cabinet with niches`,ru:`Низкая ТВ-тумба с нишами`},category:`storage`,params:{W:{type:`length`,min:1200,max:3e3,default:2e3,step:10},D:{type:`length`,min:320,max:500,default:400,step:10},H:{type:`length`,min:300,max:500,default:350,step:10},decor:{type:`toggle`,default:!0,label:{en:`Things on top`,ru:`Вещи сверху`}}},presets:[{W:1400},{W:1800},{W:2e3},{W:2400,H:400}],areas:{cabinet:{name:{en:`Cabinet`,ru:`Корпус`},kinds:[`paint`,`wood`],material:`paint-white`},fronts:{name:{en:`Doors`,ru:`Фасады`},kinds:[`paint`,`wood`],material:`paint-white`},decor:{name:{en:`Vase`,ru:`Ваза`},kinds:[`paint`,`stone`,`wood`],material:`birch`},lamp:{name:{en:`Lamp`,ru:`Лампа`},kinds:[`metal`,`paint`,`plastic`],material:`steel-black`},wood:{name:{en:`Legs of the lamp`,ru:`Ножки лампы`},material:`walnut`,fixed:!0},feet:{name:{en:`Feet`,ru:`Опоры`},material:`plastic-black`,fixed:!0},paper:{name:{en:`Paper`,ru:`Бумага`},material:`cotton-white`,fixed:!0},grass:{name:{en:`Dried grass`,ru:`Сухоцветы`},material:`velvet-sand`,fixed:!0}},placement:{backs:!0,clearance:{front:600}},define:{book:[{name:`cover`,box:[`-bw / 2`,`-bd / 2`,`bw / 2`,`bd / 2`],r:2,body:[{z:[`bz`,`bz + 4`],edge:1},{z:[`bz + bt - 4`,`bz + bt`],edge:1}]},{name:`spine`,only:`3d`,box:[`-bw / 2`,`bd / 2 - 5`,`bw / 2`,`bd / 2`],body:{z:[`bz + 1`,`bz + bt - 1`],edge:1}},{name:`pages`,area:`paper`,only:`3d`,box:[`-bw / 2 + 6`,`-bd / 2 + 6`,`bw / 2 - 6`,`bd / 2 - 4`],body:{z:[`bz + 3`,`bz + bt - 3`],edge:1}}],sprigs:[{name:`sprigs`,area:`grass`,repeat:9,each:{a:`i * 137.5 + seed * 40`,out:`rand(i + seed * 20, 45, 105)`,up:`rand(i + seed * 20 + 9, 130, 210) - out * 0.5`},group:[{name:`stem`,tube:[[0,0,`z - 12`],[`cos(a) * out * 0.3`,`sin(a) * out * 0.3`,`z + up * 0.55`],[`cos(a) * out`,`sin(a) * out`,`z + up`]],d:[2.5,2.5,6,10,8,3],edge:1},{name:`stem line`,only:`plan`,curve:[[0,0],[`cos(a + 8) * out * 0.55`,`sin(a + 8) * out * 0.55`],[`cos(a) * out`,`sin(a) * out`]]}]}]},parts:[{let:{T:18,foot:20,f:`D - 18`,s:`clamp(W * 0.197, 300, 460)`,n:`max(1, round((W - 2 * s) / 610))`,cell:`(W - 2 * s) / n`,shelf:`H - T - clamp((H - foot) * 0.34, 90, 150)`}},{name:`top`,area:`cabinet`,path:[[0,0],[`W`,0],[`W`,`f`],[`W - s`,`f`],[`W - s`,`D`],[`s`,`D`],[`s`,`f`],[0,`f`]],body:{z:[`H - T`,`H`],edge:1,grain:`x`}},{name:`end door`,area:`fronts`,mirrorX:`W / 2`,group:[{name:`door from above`,only:`plan`,box:[0,`f`,`s`,`D`]},{name:`door`,panel:[0,`foot`,`s - 1`,`H`],y:[`f + 0.5`,`D`],edge:1,grain:`x`}]},{name:`things`,when:`decor`,overhang:!0,group:[{name:`vase`,move:[`s * 0.62`,`D * 0.48`],group:[{name:`vase`,only:`3d`,area:`decor`,tube:[[0,0,`H`],[0,0,`H + 150`]],d:[66,112,130,122,84,46,50],edge:2},{name:`vase from above`,only:`plan`,area:`decor`,ellipse:[0,0,64]},{let:{z:`H + 150`,seed:2},name:`grass`,use:`sprigs`},{name:`neck from above`,only:`plan`,area:`decor`,ellipse:[0,0,25]}]},{name:`books`,move:[`s + 190`,`D * 0.5`],group:[{name:`lower book`,let:{bw:270,bd:200,bt:26,bz:`H`},area:`lamp`,rotate:[-3,0,0],use:`book`},{name:`middle book`,let:{bw:255,bd:190,bt:24,bz:`H + 26`},area:`grass`,rotate:[2,0,0],use:`book`},{name:`upper book`,let:{bw:240,bd:170,bt:24,bz:`H + 50`},area:`paper`,rotate:[-7,0,0],use:`book`}]},{name:`lamp`,area:`lamp`,move:[`W - s * 0.5`,`D * 0.5`],group:[{name:`legs`,area:`wood`,repeat:4,bar:[62,0,`H`,14,0,`H + 226`],d:[8,13],edge:1,rotate:[`i * 90 + 30`,0,0]},{name:`neck`,only:`3d`,ellipse:[0,0,22],body:{z:[`H + 214`,`H + 240`],edge:3}},{name:`shade`,only:`3d`,tube:[[0,0,`H + 212`],[0,0,`H + 372`]],d:[254,260,260,254,242,224],edge:[2,56]},{name:`shade from above`,only:`plan`,ellipse:[0,0,130]},{name:`crown of the shade`,only:`plan`,ellipse:[0,0,82]}]}]},{name:`in 3D`,only:`3d`,area:`cabinet`,group:[{name:`end`,mirrorX:`W / 2`,box:[0,0,`s`,`f`],body:{z:[`foot`,`H - T`],edge:1,grain:`x`}},{name:`drawers`,box:[`s - 1`,0,`W - s + 1`,`f`],body:{z:[`foot`,`shelf`],edge:.5,grain:`x`}},{name:`flap`,area:`fronts`,panel:[`s + 1`,`foot`,`W - s - 1`,`shelf`],y:[`f + 0.5`,`D`],edge:1,grain:`x`},{name:`back`,box:[`s - 1`,0,`W - s + 1`,8],body:{z:[`shelf - 1`,`H - T + 1`],edge:.5}},{name:`dividers`,repeat:`n - 1`,each:{x:`s + (i + 1) * cell`},box:[`x - 8`,6,`x + 8`,`D - 2`],body:{z:[`shelf - 1`,`H - T + 1`],edge:1}},{name:`feet`,area:`feet`,repeat:`2 * (n + 1)`,each:{k:`floor(i / 2)`},ellipse:[`45 + k * (W - 90) / n`,`i % 2 == 0 ? 50 : D - 50`,24],body:{z:[0,`foot + 1`],edge:1}}]}]},Ee={format:1,id:`tv-dresser`,name:{en:`Handleless TV dresser`,ru:`Комод под ТВ без ручек`},category:`storage`,params:{W:{type:`length`,min:1e3,max:2700,default:2e3,step:10},D:{type:`length`,min:350,max:500,default:400,step:10},H:{type:`length`,min:480,max:1e3,default:536,step:1},decor:{type:`toggle`,default:!0,label:{en:`Things on top`,ru:`Вещи сверху`}}},presets:[{W:1400},{W:1600},{W:2e3},{W:1200,H:770}],areas:{cabinet:{name:{en:`Cabinet`,ru:`Корпус`},kinds:[`paint`,`wood`],material:`paint-graphite`},fronts:{name:{en:`Drawers`,ru:`Ящики`},kinds:[`paint`,`wood`],material:`paint-graphite`},decor:{name:{en:`Vase and tray`,ru:`Ваза и поднос`},kinds:[`paint`,`stone`,`metal`,`wood`],material:`marble-white`},frame:{name:{en:`Picture frame`,ru:`Рамка`},kinds:[`wood`,`metal`],material:`ash-black`},paper:{name:{en:`Paper`,ru:`Бумага`},material:`cotton-white`,fixed:!0},grass:{name:{en:`Dried grass`,ru:`Сухоцветы`},material:`velvet-sand`,fixed:!0}},placement:{backs:!0,clearance:{front:600}},define:{sprigs:[{name:`sprigs`,area:`grass`,repeat:9,each:{a:`i * 137.5 + seed * 40`,out:`rand(i + seed * 20, 45, 105)`,up:`rand(i + seed * 20 + 9, 130, 210) - out * 0.5`},group:[{name:`stem`,tube:[[0,0,`z - 12`],[`cos(a) * out * 0.3`,`sin(a) * out * 0.3`,`z + up * 0.55`],[`cos(a) * out`,`sin(a) * out`,`z + up`]],d:[2.5,2.5,6,10,8,3],edge:1},{name:`stem line`,only:`plan`,curve:[[0,0],[`cos(a + 8) * out * 0.55`,`sin(a + 8) * out * 0.55`],[`cos(a) * out`,`sin(a) * out`]]}]}]},parts:[{let:{T:16,plinth:68,grip:32,body:`D - 18`,n:`max(2, round(W / 660))`,cw:`W / n`,rows:`max(2, round((H - T - plinth) / 226))`,rh:`(H - T - plinth) / rows`}},{name:`top`,area:`cabinet`,box:[0,0,`W`,`body`],body:{z:[`H - T`,`H`],edge:1,grain:`x`}},{name:`fronts`,area:`fronts`,repeat:`n`,as:`k`,group:[{name:`front`,only:`plan`,box:[`k * cw`,`body`,`(k + 1) * cw`,`D`]},{name:`drawers`,only:`3d`,repeat:`rows`,panel:[`k * cw + (k == 0 ? 0 : 1.5)`,`plinth + i * rh`,`(k + 1) * cw - (k == n - 1 ? 0 : 1.5)`,`plinth + (i + 1) * rh - grip`],y:[`body + 0.5`,`D`],edge:1,grain:`x`}]},{name:`things`,when:`decor`,overhang:!0,group:[{name:`tray`,area:`decor`,let:{t:`W * 0.42`},box:[`t - 130`,`D * 0.48 - 80`,`t + 130`,`D * 0.48 + 80`],r:20,body:{z:[`H`,`H + 12`],edge:4}},{name:`candle`,area:`paper`,ellipse:[`W * 0.42 + 60`,`D * 0.48 - 10`,34],body:{z:[`H + 12`,`H + 82`],edge:4}},{name:`picture`,move:[`W * 0.7`,0],group:[{name:`picture from above`,only:`plan`,area:`frame`,box:[-125,22,125,48]},{name:`leaning picture`,lean:[7,72,`H`],group:[{name:`frame`,area:`frame`,panel:[-125,`H + 1`,125,`H + 331`],y:[56,72],edge:1},{name:`sheet`,area:`paper`,panel:[-112,`H + 14`,112,`H + 318`],y:[70,73],edge:.5},{name:`hills`,area:`grass`,face:[[-70,`H + 80`],[-70,`H + 150`,{bulge:24}],[70,`H + 150`],[70,`H + 80`]],y:[72,74],edge:.5},{name:`sun`,area:`grass`,panel:[-24,`H + 196`,24,`H + 244`],y:[72,74],r:24,edge:.5}]}]},{name:`vase`,move:[`W * 0.86`,`D * 0.5`],group:[{let:{z:`H + 130`,seed:1},name:`grass`,use:`sprigs`},{name:`vase`,only:`3d`,area:`decor`,tube:[[0,0,`H`],[0,0,`H + 130`]],d:[62,74,70,46,34,38],edge:2},{name:`vase from above`,only:`plan`,area:`decor`,ellipse:[0,0,37]}]}]},{name:`in 3D`,only:`3d`,area:`cabinet`,group:[{name:`uprights`,repeat:`n + 1`,each:{x:`clamp(i * cw, T / 2, W - T / 2)`},box:[`x - T / 2`,0,`x + T / 2`,`body`],body:{z:[0,`H - T`],edge:1,grain:`z`}},{name:`inside`,box:[`T - 2`,4,`W - T + 2`,`body - 30`],body:{z:[10,`H - T`],edge:.5}},{name:`plinth`,box:[`T - 2`,`body - 32`,`W - T + 2`,`body - 14`],body:{z:[0,`plinth + 20`],edge:1,grain:`x`}}]}]},et={format:1,id:`upright-piano`,name:{en:`Upright piano`,ru:`Пианино`},category:`decor`,params:{W:{type:`length`,min:1400,max:1550,default:1490,step:10},D:{type:`length`,min:550,max:680,default:600,step:10},H:{type:`length`,min:1050,max:1320,default:1160,step:10}},areas:{case:{name:{en:`Case`,ru:`Корпус`},kinds:[`paint`,`wood`],material:`lacquer-black`},white:{name:{en:`White keys`,ru:`Белые клавиши`},material:`enamel-white`,fixed:!0},black:{name:{en:`Black keys`,ru:`Чёрные клавиши`},material:`plastic-black`,fixed:!0},metal:{name:{en:`Pedals`,ru:`Педали`},kinds:[`metal`],material:`brass`}},placement:{backs:!0,clearance:{front:800}},parts:[{let:{b:`D * 0.58`,ck:62,kw:`(W - 2 * ck - 24) / 52`,x0:`ck + 12`,y0:`D - 176`,y1:`D - 26`,kz:726}},{name:`key bed`,area:`case`,box:[0,`b - 20`,`W`,`D`],r:[0,0,16,16],body:{z:[600,690],edge:8,grain:`x`}},{name:`white keys`,area:`white`,box:[`x0`,`y0`,`W - x0`,`y1`],body:{z:[689,`kz`],edge:2}},{name:`gaps`,area:`black`,only:`3d`,repeat:51,box:[`x0 + (i + 1) * kw - 0.7`,`y0`,`x0 + (i + 1) * kw + 0.7`,`y1 + 0.4`],body:{z:[700,`kz + 0.3`],edge:0}},{name:`black keys`,area:`black`,repeat:51,when:`i % 7 != 1 && i % 7 != 4`,box:[`x0 + (i + 1) * kw - 6`,`y0`,`x0 + (i + 1) * kw + 6`,`y0 + 96`],body:{z:[`kz - 2`,`kz + 11`],edge:2.5}},{name:`cheeks`,area:`case`,mirrorX:`W / 2`,box:[0,`b - 20`,`ck`,`D`],r:[0,0,16,16],body:{z:[600,776],edge:12}},{name:`fall board`,area:`case`,box:[`ck - 2`,`b - 20`,`W - ck + 2`,`y0 + 4`],body:{z:[600,756],edge:6,grain:`x`}},{name:`lid`,area:`case`,box:[0,0,`W`,`b + 12`],r:6,body:{z:[`H - 24`,`H`],edge:5,grain:`x`}},{name:`hinge`,only:`plan`,line:[0,`b * 0.5`,`W`,`b * 0.5`]},{name:`in 3D`,only:`3d`,area:`case`,group:[{name:`case`,box:[6,2,`W - 6`,`b - 14`],body:{z:[20,`H - 23`],edge:3,grain:`x`}},{name:`sides`,mirrorX:`W / 2`,box:[3,1,40,`b + 2`],body:{z:[0,`H - 23`],edge:4,grain:`z`}},{name:`upper panel`,panel:[60,790,`W - 60`,`H - 60`],y:[`b - 15`,`b - 6`],edge:4},{name:`music desk`,lean:[12,`b + 8`,790],panel:[`W * 0.2`,790,`W * 0.8`,`min(H - 50, 1010)`],y:[`b - 2`,`b + 12`],r:10,edge:4},{name:`desk ledge`,box:[`W * 0.2`,`b - 16`,`W * 0.8`,`b + 44`],body:{z:[752,792],edge:5}},{name:`lower panel`,panel:[60,150,`W - 60`,580],y:[`b - 15`,`b - 6`],edge:4},{name:`toe blocks`,mirrorX:`W / 2`,box:[3,`b - 10`,80,`D - 40`],r:6,body:{z:[0,84],edge:8}},{name:`front legs`,mirrorX:`W / 2`,bar:[42,`D - 90`,80,42,`D - 80`,604],section:[52,52],r:8,edge:2},{name:`pedals`,area:`metal`,repeat:3,bar:[`W / 2 + (i - 1) * 80`,`b - 16`,78,`W / 2 + (i - 1) * 80`,`b + 84`,62],section:[44,12],r:5,edge:4}]}]},tt={format:1,id:`wardrobe`,name:{en:`Wardrobe`,ru:`Шкаф`},category:`storage`,params:{W:{type:`length`,min:450,max:3600,default:2e3,step:10},D:{type:`length`,min:500,max:700,default:600,step:10},H:{type:`length`,min:1800,max:2700,default:2200,step:10},clothes:{type:`toggle`,default:!0,label:{en:`Clothes on the plan`,ru:`Одежда на плане`}}},presets:[{W:1e3},{W:1500},{W:2e3},{W:2500}],areas:{carcass:{name:{en:`Carcass`,ru:`Корпус`},kinds:[`wood`,`paint`],material:`oak`},doors:{name:{en:`Doors`,ru:`Двери`},kinds:[`paint`,`wood`],material:`paint-white`},handles:{name:{en:`Handles`,ru:`Ручки`},kinds:[`metal`,`wood`],material:`steel-black`}},placement:{backs:!0,clearance:{front:`min(600, W / max(1, ceil(W / 550)))`}},parts:[{let:{front:`D - 25`,n:`max(1, ceil(W / 550))`,dw:`W / n`,hangers:`clothes ? max(1, floor((W - 200) / 125)) : 0`,pitch:`(W - 200) / max(1, hangers)`}},{name:`handles`,area:`handles`,repeat:`n`,each:{hx:`n % 2 == 1 && i == n - 1 || i % 2 == 1 ? i * dw + 90 : (i + 1) * dw - 90`},box:[`hx - 35`,`front - 5`,`hx + 35`,`D`],r:6},{name:`body`,area:`carcass`,box:[0,0,`W`,`front`]},{name:`doors`,line:[0,`front - 30`,`W`,`front - 30`]},{name:`door gaps`,repeat:`n - 1`,line:[`(i + 1) * dw`,`front - 30`,`(i + 1) * dw`,`front`]},{name:`rail`,line:[60,`(front - 30) / 2`,`W - 60`,`(front - 30) / 2`]},{name:`clothes`,repeat:`hangers`,each:{x:`100 + (i + 0.5) * pitch`,a:`rand(i * 3 + 1) < 0.5 ? 0 : rand(i * 5 + 2, -15, 15)`},box:[`x - 21`,85,`x + 21`,`front - 115`],r:20,rotate:[`a`,`x`,`(front - 30) / 2`]},{name:`in 3D`,only:`3d`,group:[{name:`plinth`,area:`carcass`,box:[10,10,`W - 10`,`front - 60`],body:{z:[0,72],edge:1}},{name:`carcass`,area:`carcass`,box:[0,0,`W`,`front - 24`],body:{z:[70,`H`],edge:1.5,grain:`z`}},{name:`doors`,area:`doors`,repeat:`n`,panel:[`i * dw + 1.5`,72,`(i + 1) * dw - 1.5`,`H - 2`],y:[`front - 22`,`front`],edge:1.5,grain:`z`},{name:`handles`,area:`handles`,repeat:`n`,each:{hx:`n % 2 == 1 && i == n - 1 || i % 2 == 1 ? i * dw + 50 : (i + 1) * dw - 50`},group:[{name:`grip`,bar:[`hx`,`D - 6`,950,`hx`,`D - 6`,1250],d:11},{name:`posts`,repeat:2,bar:[`hx`,`front - 2`,`985 + i * 230`,`hx`,`D - 6`,`985 + i * 230`],d:8}]}]}]},P={format:1,id:`washbasin-vanity`,name:{en:`Washbasin on a cabinet`,ru:`Умывальник с тумбой`},category:`bathroom`,params:{W:{type:`length`,min:500,max:1300,default:800,step:10},D:{type:`length`,min:420,max:550,default:480,step:10},H:{type:`length`,min:800,max:900,default:850,step:10}},presets:[{W:600},{W:800},{W:1200}],areas:{front:{name:{en:`Cabinet`,ru:`Тумба`},kinds:[`wood`,`paint`],material:`oak`},body:{name:{en:`Basin`,ru:`Раковина`},kinds:[`paint`,`stone`],material:`enamel-white`},metal:{name:{en:`Tap and fittings`,ru:`Смеситель и фурнитура`},kinds:[`metal`],material:`chrome`}},placement:{backs:!0,clearance:{front:700}},parts:[{let:{c:`W / 2`,n:`W >= 1150 ? 2 : 1`,bw:`min(W / n - 90, 620)`,y0:120,y1:`D - 50`,z0:240,z1:`H - 128`,mid:`(z0 + z1) / 2`}},{name:`basin`,area:`body`,box:[0,0,`W`,`D`],r:8},{name:`bowls`,only:`plan`,area:`body`,repeat:`n`,each:{x:`(i + 0.5) * W / n`},group:[{name:`bowl`,box:[`x - bw / 2`,`y0`,`x + bw / 2`,`y1`],r:60},{name:`drain`,area:`metal`,ellipse:[`x`,`(y0 + y1) / 2`,22]},{name:`tap`,area:`metal`,box:[`x - 14`,50,`x + 14`,210],r:13}]},{name:`in 3D`,only:`3d`,group:[{name:`basin`,area:`body`,box:[0,0,`W`,`D`],r:8,body:{z:[`z1`,`H`],edge:7,rise:`-96 * (1 - cos(180 * clamp(min(bw / 2 - abs((x + W) % (W / n) - W / n / 2), (y1 - y0) / 2 - abs(y - (y0 + y1) / 2)) / 70, 0, 1))) / 2`}},{name:`taps`,area:`metal`,overhang:!0,repeat:`n`,each:{x:`(i + 0.5) * W / n`},group:[{name:`drain`,ellipse:[`x`,`(y0 + y1) / 2`,22],body:{z:[`H - 98`,`H - 92`],edge:2}},{name:`tap`,tube:[[`x`,64,`H - 1`],[`x`,64,`H + 150`],[`x`,210,`H + 120`]],bend:26,d:26,edge:4},{name:`lever`,bar:[`x`,64,`H + 140`,`x`,40,`H + 200`],d:[16,11],edge:4}]},{name:`cabinet`,area:`front`,box:[6,4,`W - 6`,`D - 30`],body:{z:[`z0`,`z1 + 1`],edge:2,grain:`x`}},{name:`drawers`,repeat:2,each:{za:`i == 0 ? z0 + 2 : mid + 2`,zb:`i == 0 ? mid - 22 : z1 - 22`},area:`front`,panel:[7,`za`,`W - 7`,`zb`],y:[`D - 31`,`D - 10`],edge:2,grain:`x`},{name:`legs`,area:`metal`,mirrorX:`c`,tube:[[30,40,2],[30,40,`z0 - 9`],[30,`D - 60`,`z0 - 9`],[30,`D - 60`,2]],bend:12,section:[22,22],r:3},{name:`cross rail`,area:`metal`,box:[30,`D - 70`,`W - 30`,`D - 50`],body:{z:[`z0 - 20`,`z0 + 1`],edge:2}}]}]},nt={format:1,id:`washing-machine`,name:{en:`Washing machine`,ru:`Стиральная машина`},category:`appliances`,params:{W:{type:`length`,min:595,max:600,default:600,step:5},D:{type:`length`,min:400,max:650,default:600,step:10},H:{type:`length`,min:820,max:850,default:850,step:10}},presets:[{D:450},{D:600}],areas:{body:{name:{en:`Body`,ru:`Корпус`},kinds:[`paint`,`metal`],material:`enamel-white`},metal:{name:{en:`Door ring`,ru:`Обод люка`},kinds:[`metal`,`plastic`],material:`steel`},glass:{name:{en:`Glass`,ru:`Стекло`},material:`glass-black`,fixed:!0}},placement:{backs:!0,clearance:{front:800}},parts:[{let:{f:`D - 34`,c:`W / 2`,zc:`H * 0.47`}},{name:`top`,area:`body`,box:[0,0,`W`,`f`],r:10,body:{z:[`H - 24`,`H`],edge:6}},{name:`door from above`,only:`plan`,area:`metal`,path:[[`c - 180`,`f`],[`c + 180`,`f`],[`c + 150`,`D`,{r:16}],[`c - 150`,`D`,{r:16}]]},{name:`drum`,only:`plan`,area:`body`,dashed:!0,fill:!1,ellipse:[`c`,`f / 2`,`min(W, f) * 0.38`]},{name:`in 3D`,only:`3d`,group:[{name:`case`,area:`body`,box:[2,2,`W - 2`,`f - 1`],r:10,body:{z:[14,`H - 22`],edge:5}},{name:`feet`,area:`glass`,repeat:4,each:{x:`i % 2 == 0 ? 60 : W - 60`,y:`i < 2 ? 60 : f - 60`},ellipse:[`x`,`y`,24],body:{z:[0,16],edge:2}},{name:`controls`,area:`body`,panel:[2,`H - 144`,`W - 2`,`H - 24`],y:[`f - 6`,`f + 3`],edge:3},{name:`drawer`,area:`body`,panel:[24,`H - 128`,190,`H - 42`],y:[`f`,`f + 7`],r:6,edge:3},{name:`dial`,area:`metal`,bar:[`c`,`f`,`H - 84`,`c`,`f + 26`,`H - 84`],d:62,edge:5},{name:`display`,area:`glass`,panel:[`c + 70`,`H - 108`,`W - 40`,`H - 60`],y:[`f`,`f + 5`],r:4,edge:1},{name:`door ring`,area:`metal`,panel:[`c - 190`,`zc - 190`,`c + 190`,`zc + 190`],y:[`f - 6`,`D - 6`],r:190,edge:[24,22]},{name:`door glass`,area:`glass`,panel:[`c - 142`,`zc - 142`,`c + 142`,`zc + 142`],y:[`f`,`D - 7`],r:142,edge:[16,8],dome:[9,0]},{name:`door grip`,area:`metal`,panel:[`c + 152`,`zc - 34`,`c + 178`,`zc + 34`],y:[`D - 20`,`D - 2`],r:10,edge:4},{name:`filter`,area:`body`,panel:[`W - 130`,34,`W - 30`,104],y:[`f - 5`,`f + 3`],r:4,edge:2}]}]},F={format:1,id:`wooden-lounge-chair`,name:{en:`Lounge chair with a wooden frame`,ru:`Кресло на деревянном каркасе`},category:`seating`,params:{W:{type:`length`,min:660,max:860,default:700,step:10},D:{type:`length`,min:740,max:880,default:800,step:10},H:{type:`length`,min:780,max:920,default:840,step:10}},areas:{cushion:{name:{en:`Cushions`,ru:`Подушки`},kinds:[`leather`,`fabric`],material:`leather-black`},frame:{name:{en:`Frame`,ru:`Каркас`},kinds:[`wood`,`paint`],material:`oak`}},placement:{backs:!1,clearance:{front:450}},parts:[{let:{a:58,x1:`W - a`,L:`(H - 330) / cos(20)`,s:`10 + L * sin(20)`}},{name:`frame from above`,only:`plan`,area:`frame`,box:[`a - 10`,150,`W - a + 10`,`D - 50`]},{name:`seat`,area:`cushion`,box:[`a + 2`,`s + 20`,`W - a - 2`,`D - 16`],r:30,bulge:[0,0,14,0],body:{z:[318,415],edge:[36,34],dome:22,piping:7,rise:`(y - D / 2) * 0.1`}},{name:`back from above`,only:`plan`,area:`cushion`,box:[`a + 6`,8,`W - a - 6`,`s + 60`],r:36,bulge:[8,0,10,0]},{name:`arms`,area:`frame`,mirrorX:`W / 2`,path:[[4,118,{r:12}],[`a - 6`,118,{r:12}],[`a`,`D - 26`,{r:16}],[0,`D - 26`,{r:16}]],body:{z:[588,612],edge:7}},{name:`in 3D`,only:`3d`,group:[{name:`sides`,area:`frame`,mirrorX:`W / 2`,group:[{name:`front leg`,bar:[26,`D - 92`,0,26,`D - 62`,592],section:[34,52],r:8,edge:3},{name:`back leg`,bar:[26,78,0,26,190,592],section:[34,52],r:8,edge:3},{name:`side rail`,bar:[28,160,262,28,`D - 78`,310],section:[26,62],r:6},{name:`back stile`,bar:[`a + 34`,`s + 12`,290,`a + 34`,`s + 12 - (H - 370) * tan(20)`,`H - 80`],section:[32,26],r:6}]},{name:`front rail`,area:`frame`,box:[38,`D - 96`,`W - 38`,`D - 66`],body:{z:[272,330],edge:5}},{name:`back rail`,area:`frame`,box:[38,`s - 14`,`W - 38`,`s + 16`],body:{z:[262,312],edge:5}},{name:`slats`,area:`frame`,repeat:5,each:{y:`s + 60 + i * (D - s - 200) / 4`},box:[40,`y`,`W - 40`,`y + 50`],body:{z:[296,320],edge:3}},{name:`back`,lean:[20,`s`,330],group:[{name:`back slats`,area:`frame`,repeat:4,each:{z:`400 + i * (L - 170) / 3`},panel:[`a + 22`,`z`,`W - a - 22`,`z + 48`],y:[`s + 2`,`s + 18`],edge:3,grain:`x`},{name:`back cushion`,area:`cushion`,panel:[`a + 6`,396,`W - a - 6`,`326 + L`],y:[`s + 18`,`s + 128`],r:34,edge:[40,40],dome:[30,0],piping:7}]}]}]},I=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n],L=(e,t)=>[e[0]-t[0],e[1]-t[1]],rt=(e,t)=>e[0]*t[0]+e[1]*t[1],it=(e,t)=>e[0]*t[1]-e[1]*t[0],R=e=>Math.hypot(e[0],e[1]),z=(e,t,n)=>I(e,L(t,e),n);function at(e){let t=R(e);return t>0?[e[0]/t,e[1]/t]:[0,0]}var ot=(e,t)=>[e,z(e,t,1/3),z(e,t,2/3),t],st=e=>e.reduce((t,n,r)=>t+it(n,e[(r+1)%e.length]),0);function ct([e,t,n,r],i){let[a,o,s]=[z(e,t,i),z(t,n,i),z(n,r,i)],[c,l]=[z(a,o,i),z(o,s,i)],u=z(c,l,i);return[[e,a,c,u],[u,l,s,r]]}var lt=(e,t)=>t<=0?e[0]:t>=1?e[3]:ct(e,t)[0][3];function ut(e,t,n){let r=e.length,i=t.map(()=>[0,1]),a=new Map,o=new Map;for(let i=+!n;i<(n?r:r-1);i++){let{r:n}=e[i];if(n<=0)continue;let[a,s]=[t[(i-1+r)%r],t[i]],c=Math.acos(Math.max(-1,Math.min(1,rt(at(L(a[2],a[3])),at(L(s[1],s[0]))))));c>3.1||c<.05||o.set(i,{cut:n/Math.tan(c/2),angle:c})}let s=t.map(e=>R(L(e[3],e[0]))),c=e=>{let t=(o.get(e)?.cut??0)+(o.get((e+1)%r)?.cut??0);return Math.min(1,s[e]/Math.max(t,1e-9))};for(let[e,{cut:t,angle:n}]of o){let o=(e-1+r)%r,l=t*Math.min(c(o),c(e));i[o][1]=1-l/s[o],i[e][0]=l/s[e],a.set(e,{handle:4/3*Math.tan((Math.PI-n)/4)*l*Math.tan(n/2)})}return{spans:i,corners:a}}function dt(e,t,n){let r=e.length;return e.flatMap((i,a)=>{let{arc:o=0,...s}=i;if(Math.abs(o)<.1||!t&&a===r-1)return[s];let[c,l]=[i.p,e[(a+1)%r].p],u=R(L(l,c))/2;if(u<.05)return[s];let d=(u*u+o*o)/(2*Math.abs(o)),f=4*Math.atan(Math.abs(o)/u),p=Math.ceil(f/(Math.PI/8)),m=at(L(l,c)),h=n*Math.sign(o),g=[m[1]*h,-m[0]*h],_=I(z(c,l,.5),g,Math.abs(o)-d),v=d*(1-Math.cos(f/p/2))*Math.sign(o);return Array.from({length:p},(e,t)=>{let n=f*(t/p-.5),r=I(I(_,g,d*Math.cos(n)),m,d*Math.sin(n));return{...s,p:t===0?c:r,r:t===0?i.r:0,bulge:v}})})}function ft(e,t){let n=dt(e,t,1),r=!t||st(n.map(e=>e.p))>=0?1:-1,i=r>0?n:dt(e,t,r),a=i.length,o=t?a:a-1,s=Array.from({length:o},(e,t)=>{let[n,o]=[i[t].p,i[(t+1)%a].p],s=L(o,n),c=at(s),l=[c[1]*r,-c[0]*r],u=i[t].bulge*4/3;return[n,I(I(n,s,.3),l,u),I(I(n,s,.7),l,u),o]}),{spans:c,corners:l}=ut(i,s,t),u=[],d=[];return s.map((e,t)=>{let[n,r]=c[t];if(r-n>1e-6)return function(e,t,n){let r=t>0?ct(e,t)[1]:e;return n>=1?r:ct(r,(n-t)/(1-t))[0]}(e,n,r);let i=lt(e,n);return[i,i,i,i]}).forEach((e,t)=>{let n=(t-1+a)%a,r=l.get(t);if(r){let a=lt(s[n],c[n][1]),o=at(L(a,lt(s[n],Math.max(0,c[n][1]-.001)))),l=at(L(lt(s[t],Math.min(1,c[t][0]+.001)),e[0]));u.push([a,I(a,o,r.handle),I(e[0],l,-r.handle),e[0]]),d.push(!i[t].hide&&!i[n].hide)}R(L(e[3],e[0]))>1e-6&&(u.push(e),d.push(!i[t].hide))}),d.every(Boolean)?{curves:u}:{curves:u,drawn:d}}function pt(e,t,n){let r=e.length,i=t=>e[n?(t+r)%r:t];if(i(t).sharp)return null;if(n||t>0&&t<r-1)return L(i(t+1).p,i(t-1).p);if(r===2)return L(i(1).p,i(0).p);let a=t===0?1:r-2,o=at(t===0?L(i(1).p,i(0).p):L(i(t).p,i(a).p)),s=at(L(i(a+1).p,i(a-1).p));return L([2*o[0]*rt(o,s),2*o[1]*rt(o,s)],s)}function mt(e,t){let n=e.length,r=[],i=Array.from({length:t?n:n-1},(i,a)=>{let o=(a+1)%n,[s,c]=[e[a].p,e[o].p],l=R(L(c,s))/3,[u,d]=[pt(e,a,t),pt(e,o,t)];return r.push(!e[a].hide),[s,u?I(s,at(u),l):z(s,c,1/3),d?I(c,at(d),-l):z(s,c,2/3),c]});return r.every(Boolean)?{curves:i}:{curves:i,drawn:r}}function ht(e,t,n,r){let i=.5522847498,a=[[1,0],[0,1],[-1,0],[0,-1]],o=(i,a)=>[e+i*n,t+a*r];return a.map((e,t)=>{let n=a[(t+1)%4];return[o(...e),o(e[0]+n[0]*i,e[1]+n[1]*i),o(n[0]+e[0]*i,n[1]+e[1]*i),o(...n)]})}function gt(e,t){let n=[];for(let r of e){let e=Math.max(R([r[0][0]-2*r[1][0]+r[2][0],r[0][1]-2*r[1][1]+r[2][1]]),R([r[1][0]-2*r[2][0]+r[3][0],r[1][1]-2*r[2][1]+r[3][1]])),i=(e,t)=>Math.acos(Math.max(-1,Math.min(1,rt(at(e),at(t))))),[a,o,s]=[L(r[1],r[0]),L(r[2],r[1]),L(r[3],r[2])],c=t<1?.16:.5,l=e<.05?0:(i(a,o)+i(o,s))/c,u=Math.min(32,Math.max(1,Math.ceil(l),Math.ceil(Math.sqrt(.75*e/t))));for(let e=0;e<u;e++)n.push(lt(r,e/u))}let r=n.filter((e,t)=>R(L(e,n[(t+1)%n.length]))>.05);return st(r)<0?r.reverse():r}var _t=Math.PI/180;function vt(e,t=0,n=1){let r=Math.sin(e*127.1+311.7)*43758.5453;return t+(r-Math.floor(r))*(n-t)}var yt={min:Math.min,max:Math.max,round:Math.round,floor:Math.floor,ceil:Math.ceil,abs:Math.abs,sqrt:Math.sqrt,hypot:Math.hypot,sin:(e=0)=>Math.sin(e*_t),cos:(e=0)=>Math.cos(e*_t),tan:(e=0)=>Math.tan(e*_t),asin:(e=0)=>Math.asin(Math.max(-1,Math.min(1,e)))/_t,acos:(e=0)=>Math.acos(Math.max(-1,Math.min(1,e)))/_t,atan2:(e=0,t=0)=>Math.atan2(e,t)/_t,clamp:(e=0,t=0,n=0)=>Math.min(n,Math.max(t,e)),rand:(e=0,t=0,n=1)=>vt(e,t,n)},bt=Object.assign(Object.create(null),{pi:Math.PI}),xt=[[`||`],[`&&`],[`==`,`!=`],[`<`,`>`,`<=`,`>=`],[`+`,`-`],[`*`,`/`,`%`]];function St(e,t,n){if(e===`==`)return t===n;if(e===`!=`)return t!==n;if(typeof t==`string`||typeof n==`string`)throw Error(`"${e}" needs numbers, not the text '${typeof t==`string`?t:String(n)}'`);let[r,i]=[Number(t),Number(n)];switch(e){case`<`:return r<i;case`>`:return r>i;case`<=`:return r<=i;case`>=`:return r>=i;case`+`:return r+i;case`-`:return r-i;case`*`:return r*i;case`/`:return r/i;default:return r%i}}var Ct=class{at=0;tokens;source;constructor(e){this.source=e,this.tokens=e.match(/\d+\.?\d*|\.\d+|[A-Za-z_]\w*|'[^']*'|[<>=!]=|&&|\|\||[-+*/%()<>?:,!]|\S/g)??[]}parse(){let e=this.choice();return this.at<this.tokens.length&&this.fail(`unexpected "${this.tokens[this.at]}"`),e}fail(e){throw Error(`${e} in "${this.source}"`)}take(e){return this.tokens[this.at]===e&&(this.at++,!0)}expect(e){this.take(e)||this.fail(`expected "${e}"`)}choice(){let e=this.binary(0);if(!this.take(`?`))return e;let t=this.choice();this.expect(`:`);let n=this.choice();return r=>e(r)?t(r):n(r)}binary(e){let t=xt[e];if(!t)return this.unary();let n=this.binary(e+1);for(let r=this.tokens[this.at];r!==void 0&&t.includes(r);)this.at++,n=wt(r,n,this.binary(e+1)),r=this.tokens[this.at];return n}unary(){if(this.take(`-`)){let e=this.unary();return t=>-Number(e(t))}if(this.take(`!`)){let e=this.unary();return t=>!e(t)}return this.atom()}atom(){let e=this.tokens[this.at++];if(e===void 0)return this.fail(`unfinished formula`);if(e===`(`){let e=this.choice();return this.expect(`)`),e}return/^[\d.]/.test(e)?()=>Number(e):e.startsWith(`'`)&&e.length>1?()=>e.slice(1,-1):e===`true`||e===`false`?()=>e===`true`:/^[A-Za-z_]/.test(e)?this.take(`(`)?this.call(e):this.name(e):this.fail(`unexpected "${e}"`)}name(e){return t=>(Object.hasOwn(t,e)?t[e]:bt[e])??this.fail(`unknown name "${e}"`)}call(e){let t=[];for(;!this.take(`)`);)t.length>0&&this.expect(`,`),t.push(this.choice());let n=Object.hasOwn(yt,e)?yt[e]:void 0;return n?e=>n(...t.map(t=>Number(t(e)))):this.fail(`unknown function "${e}"`)}};function wt(e,t,n){return e===`||`?e=>t(e)||n(e):e===`&&`?e=>t(e)&&n(e):r=>St(e,t(r),n(r))}var Tt=new Map;function Et(e){let t=Tt.get(e);return t||(t=new Ct(e).parse(),Tt.size>2e4&&Tt.clear(),Tt.set(e,t)),t}function en(e,t){return typeof e==`string`?Et(e)(t):e}function B(e,t){let n=en(e,t);if(typeof n==`string`)throw Error(`"${e}" is the text '${n}', not a number`);let r=Number(n);if(!Number.isFinite(r))throw Error(`"${e}" is not a finite number`);return r}var tn=(e,t)=>e.map(e=>B(e,t)),nn=[1,0,0,0,0,1,0,0,0,0,1,0];function rn(e,t){let n=[];for(let r=0;r<3;r++)for(let i=0;i<4;i++){let a=i===3?e[r*4+3]:0;for(let n=0;n<3;n++)a+=e[r*4+n]*t[n*4+i];n.push(a)}return n}var an=(e,[t,n,r])=>[e[0]*t+e[1]*n+e[2]*r+e[3],e[4]*t+e[5]*n+e[6]*r+e[7],e[8]*t+e[9]*n+e[10]*r+e[11]],on=(e,t,n=0)=>[1,0,0,e,0,1,0,t,0,0,1,n];function sn(e,t,n){let r=e*Math.PI/180,[i,a]=[Math.cos(r),Math.sin(r)];return[i,-a,0,t-i*t+a*n,a,i,0,n-a*t-i*n,0,0,1,0]}var cn=e=>[-1,0,0,2*e,0,1,0,0,0,0,1,0];function ln(e,t,n){let r=e*Math.PI/180,[i,a]=[Math.cos(r),Math.sin(r)];return[1,0,0,0,0,i,-a,t-i*t+a*n,0,a,i,n-a*t-i*n]}var un=30,dn=160,fn=14,pn=8,mn=6,hn=({prop:e=0})=>e>=un;function gn({mesh:e,matrix:t}){let{positions:n,indices:r}=e,i=new Float64Array(r.length*3);for(let e=0;e<r.length;e++){let a=r[e]*3,o=n[a],s=n[a+1],c=n[a+2];i[e*3]=t[0]*o+t[1]*s+t[2]*c+t[3],i[e*3+1]=t[4]*o+t[5]*s+t[6]*c+t[7],i[e*3+2]=t[8]*o+t[9]*s+t[10]*c+t[11]}return i}function _n(e,{min:t,max:n}){let r=new Float64Array(e.length),i=0;for(let a=0;a<e.length;a+=9){let o=!0;for(let r=a;r<a+3&&o;r++){let[i,s,c]=[e[r],e[r+3],e[r+6]],[l,u]=[t[r-a]-dn,n[r-a]+dn];o=(i>l||s>l||c>l)&&(i<u||s<u||c<u)}if(o){for(let t=0;t<9;t++)r[i+t]=e[a+t];i+=9}}return r.subarray(0,i)}function vn(e,[t,n,r]){let i=new Float64Array(e.length);for(let a=0;a<i.length;a+=3){let o=e[a],s=e[a+1],c=e[a+2];i[a]=(t[0]*o+t[1]*s+t[2]*c)/fn,i[a+1]=(n[0]*o+n[1]*s+n[2]*c)/fn,i[a+2]=r[0]*o+r[1]*s+r[2]*c}return i}function yn(e){let[t,n,r,i]=[1/0,1/0,-1/0,-1/0];for(let a=0;a<e.length;a+=3)t=Math.min(t,e[a]),r=Math.max(r,e[a]),n=Math.min(n,e[a+1]),i=Math.max(i,e[a+1]);let a=[Math.ceil(t),Math.ceil(n)];return[...a,Math.floor(r)-a[0]+1,Math.floor(i)-a[1]+1]}function bn(e,[t,n,r,i],a){for(let o=0;o<e.length;o+=9){let s=e[o]-t,c=e[o+1]-n,l=e[o+3]-t,u=e[o+4]-n,d=e[o+6]-t,f=e[o+7]-n,p=Math.max(0,Math.ceil(Math.min(s,l,d))),m=Math.min(r-1,Math.floor(Math.max(s,l,d))),h=Math.max(0,Math.ceil(Math.min(c,u,f))),g=Math.min(i-1,Math.floor(Math.max(c,u,f)));if(p>m||h>g)continue;let _=(l-s)*(f-c)-(u-c)*(d-s);if(Math.abs(_)<1e-9)continue;let v=e[o+2];for(let t=p;t<=m;t++)for(let n=h;n<=g;n++){let r=((t-s)*(f-c)-(n-c)*(d-s))/_,p=((l-s)*(n-c)-(u-c)*(t-s))/_;r<0||p<0||r+p>1||a(t*i+n,v+r*(e[o+5]-v)+p*(e[o+8]-v))}}}function xn(e,t,n,r){let i=yn(e),[,,a,o]=i,s=new Float64Array(a*o).fill(1/0),c=new Float64Array(a*o).fill(-1/0);bn(e,i,(e,t)=>{s[e]=Math.min(s[e],t),c[e]=Math.max(c[e],t)});let l=new Float64Array(a).fill(1/0);return s.forEach((e,t)=>{let n=Math.floor(t/o);l[n]=Math.min(l[n],e-r)}),bn(t,i,(e,t)=>{if(!(t<(s[e]+c[e])/2))return;let n=Math.floor(e/o);l[n]=Math.min(l[n],s[e]-t)}),l.toSorted()[Math.floor(a*n)]??1/0}var Sn=(e,t)=>[0,1,2].every(n=>e.min[n]<t.max[n]+dn&&e.max[n]>t.min[n]-dn),Cn=class{bodies;boxes;triangles=[];constructor(e){this.bodies=[...e],this.boxes=e.map(Eo)}put(e,t){this.bodies[e]=t,this.boxes[e]=Eo(t),this.triangles[e]=void 0}around(e){let t=this.boxes[e],n=this.bodies.flatMap((n,r)=>r===e||r>e&&hn(n)||!Sn(this.boxes[r],t)?[]:[_n(this.triangles[r]??=gn(n),t)]),r=new Float64Array(n.reduce((e,t)=>e+t.length,0)),i=0;for(let e of n)r.set(e,i),i+=e.length;return r}gaps(e){let{matrix:t}=this.bodies[e],[n,r]=an(t,[0,0,0]),[i,a]=an(t,[0,0,1]),o=Math.hypot(i-n,a-r)||1,[s,c]=[(i-n)/o,(a-r)/o],[l,u,d]=[[c,-s,0],[s,c,0],[0,0,1]],[f,p]=[gn(this.bodies[e]),this.around(e)],m=(e,t,n)=>{let[r,i]=[vn(f,e),vn(p,e)];return(a,o)=>{let s=n(a,o);return xn(r.map((e,t)=>e+s[t%3]),i,t,e[2]===d?0:-1/0)}};return{way:[-s,-c],under:m([l,u,d],.5,(e,t)=>[0,-e/fn,-t]),behind:m([l,d,u],.3,(e,t)=>[0,-t/fn,-e])}}};function wn(e){if(!e.some(hn))return e;let t=new Cn(e);return e.forEach((e,n)=>{if(!hn(e))return;let{way:r,under:i,behind:a}=t.gaps(n),o=e=>Math.abs(e)<dn?e:0,s=o(i(0,0)+pn),c=o(a(0,s)+mn);s+=o(i(c,s)+pn);let l=on(r[0]*c,r[1]*c,-s);t.put(n,{...e,matrix:rn(l,e.matrix)})}),t.bodies}var Tn=1e4,En=e=>Math.max(1,Math.round(e/28/32))*32,[er,tr]=[1.15,1.7];function nr(e,t){let n=e.length,r=[0];e.forEach((t,i)=>r.push(r[i]+R(L(e[(i+1)%n],t))));let i=r[n],a=new Float64Array(n),o=new Float64Array(n);return([s,c])=>{let l=0,u=0;for(let i=0;i<n;i++){let[d,f]=[e[i],e[(i+1)%n]],[p,m]=[f[0]-d[0],f[1]-d[1]],h=p*p+m*m||1,g=Math.max(0,Math.min(1,((s-d[0])*p+(c-d[1])*m)/h)),[_,v]=[d[0]+p*g-s,d[1]+m*g-c];a[i]=Math.sqrt(_*_+v*v),o[i]=r[i]+Math.sqrt(h)*g,i>0&&a[i]>=a[l]||(l=i,u=t[i]+(t[i+1]-t[i])*g)}let[d,f]=[a[l],o[l]];if(d>200)return{along:u,far:d,between:1};let p=1/0;for(let e=0;e<n;e++){let t=Math.abs(o[e]-f);Math.min(t,i-t)>d*1.5&&(p=Math.min(p,a[e]))}let m=d<1?0:(tr-p/d)/(tr-er);return{along:u,far:d,between:Math.max(0,Math.min(1,m))}}}function rr(e,t){let[n,r]=[1/0,0];return e.forEach((e,i)=>{let a=R(L(t,e));a<n&&([n,r]=[a,i])}),r}function ir({points:e,tris:t},n,r){let i=e.length,a=e.map(()=>new Map),o=new Float64Array(i),s=(e,t,n)=>{a[e].set(t,(a[e].get(t)??0)+n),a[t].set(e,(a[t].get(e)??0)+n)};for(let n of t)for(let t=0;t<3;t++){let[r,i,a]=[n[t],n[(t+1)%3],n[(t+2)%3]],[c,l]=[L(e[r],e[a]),L(e[i],e[a])],u=Math.max(1e-6,it(c,l));s(r,i,rt(c,l)/u/2),o[r]=o[r]+u/6}let c=ar(a,o,n),l=Math.max(...c)||1;return Array.from(c,e=>Math.max(0,e/l)**r)}function ar(e,t,n){let r=e.length,[i,a,o,s]=Array.from({length:4},()=>new Float64Array(r)),c=0;for(let e=n;e<r;e++)a[e]=o[e]=t[e],c+=a[e]**2;let l=c*1e-10;for(let t=0;t<400&&c>l;t++){let t=0;for(let i=n;i<r;i++){let n=0;for(let[t,r]of e[i])n+=r*(o[i]-o[t]);s[i]=n,t+=n*o[i]}if(!(t>0))break;let l=c/t,u=0;for(let e=n;e<r;e++)i[e]=i[e]+l*o[e],a[e]=a[e]-l*s[e],u+=a[e]**2;for(let e=n;e<r;e++)o[e]=a[e]+u/c*o[e];c=u}return i}function or(e,[t,n],r){let i=(t,n)=>{let r=e.map(e=>e[t]),[i,a]=[Math.min(...r),Math.max(...r)],o=(a-i)/n;return{at:Array.from({length:n-1},(e,t)=>i+o*(t+1)),cell:o}},[a,o]=[i(0,Math.max(1,Math.round(t))),i(1,Math.max(1,Math.round(n)))];return{x:a.at,y:o.at,pull:r,reach:[a.cell*.5,o.cell*.5]}}var sr=(e,t)=>e.reduce((e,n)=>Math.min(e,Math.abs(t-n)),1/0),cr={wide:42,share:.2},lr={wide:78,share:.34},ur=(e,t)=>Math.exp(-((e/t)**1.5));function dr({x:e,y:t,pull:n,reach:r},[i,a]){let[o,s]=[sr(e,i),sr(t,a)],c=({wide:e,share:t},n)=>Math.min(e,n*t),l=Math.max(ur(o,c(cr,r[0]*2)),ur(s,c(cr,r[1]*2))),u=ur(Math.hypot(o,s),c(lr,Math.min(...r)*2)),d=n*(.42*l+.58*u),f=Math.min(o,s);return{by:d,shade:1-.3*Math.exp(-f/6)-.14*Math.exp(-f/34)*(.4+u)}}var fr=[0,6,15,28,46,70,100];function pr(e,[t,n],r,i=fr){let a=[],o=[t,...e,n];for(let e=1;e<o.length;e++){let[t,n]=[o[e-1],o[e]],s=(n-t)/2,[c,l]=[e>1,e<o.length-1].map(e=>e?i.filter(e=>e<s-r*.3):[0]),[u,d]=[t+(c.at(-1)??0),n-(l.at(-1)??0)],f=Math.max(1,Math.round((d-u)/r));a.push(...c.slice(0,-1).map(e=>t+e),...Array.from({length:f+1},(e,t)=>u+(d-u)*t/f),...l.slice(0,-1).toReversed().map(e=>n-e))}return[...new Set(a)].toSorted((e,t)=>e-t).filter((e,t,n)=>t===0||e-n[t-1]>1e-6)}var mr=(e,t,n)=>it(L(t,e),L(n,e));function hr(e){let t=e.map((e,t)=>t),n=[],r=(e,t,n,r)=>mr(t,n,e)>1e-9&&mr(n,r,e)>1e-9&&mr(r,t,e)>1e-9;for(;t.length>3;){let i=t.length,a=t.findIndex((n,a)=>{let[o,s]=[t[(a+i-1)%i],t[(a+1)%i]],[c,l,u]=[e[o],e[n],e[s]];return mr(c,l,u)<=1e-9?!1:!t.some(t=>t!==o&&t!==n&&t!==s&&r(e[t],c,l,u))}),o=a<0?0:a;n.push([t[(o+i-1)%i],t[o],t[(o+1)%i]]),t.splice(o,1)}return t.length===3&&n.push([t[0],t[1],t[2]]),n}function gr([e,t],n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let[o,s]=[n[i],n[a]];o[1]>t!=s[1]>t&&e<(s[0]-o[0])*(t-o[1])/(s[1]-o[1])+o[0]&&(r=!r)}return r}function _r(e,t,n){let r=L(n,t),i=r[0]**2+r[1]**2||1,a=Math.max(0,Math.min(1,((e[0]-t[0])*r[0]+(e[1]-t[1])*r[1])/i));return R([e[0]-t[0]-r[0]*a,e[1]-t[1]-r[1]*a])}function vr(e,t){let[n,r]=[e.map(e=>e[0]),e.map(e=>e[1])],[i,a,o,s]=[Math.min(...n),Math.max(...n),Math.min(...r),Math.max(...r)],c=t*Math.sqrt(3)/2,[l,u]=[Math.floor((a-i)/t),Math.floor((s-o)/c)],[d,f]=[(i+a-l*t)/2,(o+s-u*c)/2],p=[];for(let n=0;n<=u;n++)for(let r=-1;r<=l;r++){let i=[d+(r+n%2/2)*t,f+n*c];gr(i,e)&&(e.some((n,r)=>_r(i,n,e[(r+1)%e.length])<t*.55)||p.push(i))}return p}function yr(e,t){let[n,r,i]=[t[e[0]],t[e[1]],t[e[2]]],[a,o]=[L(r,n),L(i,n)],s=2*it(a,o),[c,l]=[a[0]**2+a[1]**2,o[0]**2+o[1]**2],u=(o[1]*c-a[1]*l)/s,d=(a[0]*l-o[0]*c)/s;return{tri:e,x:n[0]+u,y:n[1]+d,r2:u**2+d**2}}function br(e){let t=e.length,n=Math.max(...e.map(e=>Math.max(Math.abs(e[0]),Math.abs(e[1]))))*40+1,r=e.map((e,t)=>[e[0]+vt(t,-1e-4,1e-4),e[1]+vt(t+.5,-1e-4,1e-4)]);r.push([-n,-n],[n,-n],[0,n]);let i=[yr([t,t+1,t+2],r)],a=[],o=Array.from({length:t},(e,t)=>t).toSorted((e,t)=>r[e][0]-r[t][0]);for(let e of o){let[n,o]=r[e],s=new Map;i=i.filter(e=>{let r=n-e.x;if(r>0&&r*r>e.r2)return a.push(e),!1;if(r**2+(o-e.y)**2>=e.r2)return!0;for(let n=0;n<3;n++){let[r,i]=[e.tri[n],e.tri[(n+1)%3]],a=i*(t+3)+r;s.delete(a)||s.set(r*(t+3)+i,[r,i])}return!1});for(let[t,n]of s.values())i.push(yr([t,n,e],r))}return[...a,...i].map(e=>e.tri).filter(e=>e.every(e=>e<t))}var xr=(e,t,n)=>t.filter(t=>gr(t,e)&&e.every((r,i)=>_r(t,r,e[(i+1)%e.length])>n*.4));function Sr(e,t,n){let r=[...e,...n?xr(e,n,t):vr(e,t)],i=br(r).filter(t=>{let[n,i,a]=[r[t[0]],r[t[1]],r[t[2]]];return gr([(n[0]+i[0]+a[0])/3,(n[1]+i[1]+a[1])/3],e)}),a=e.length,o=new Set(i.flatMap(e=>e.map((t,n)=>t*r.length+e[(n+1)%3]))),s=e.every((e,t)=>o.has(t*r.length+(t+1)%a)),c=i.reduce((e,t)=>e+st(t.map(e=>r[e])),0);return s&&Math.abs(c-st(e))<.001*Math.abs(c)+1?{points:r,tris:i}:null}function Cr(e,t){return e.flatMap((n,r)=>{let i=e[(r+1)%e.length],a=Math.max(1,Math.ceil(R(L(i,n))/t));return Array.from({length:a},(e,t)=>z(n,i,t/a))})}function wr(e,t){let n=e.length;return e.map((r,i)=>{let a=at(L(r,e[(i+n-1)%n])),o=at(L(e[(i+1)%n],r)),s=[-(a[1]+o[1]),a[0]+o[0]],c=R(s);if(c<.001)return[0,0];let l=[s[0]/c,s[1]/c],u=t*Math.min(1.6,2/c);for(let t of e){let e=L(t,r),n=rt(l,e);n>1e-6&&(u=Math.min(u,.97*rt(e,e)/(2*n)))}return[l[0]*u,l[1]*u]})}var Tr=(e,t,n)=>e.map((e,r)=>I(e,t[r],n));function Er(e,t){return t>0?Tr(e,wr(e,t),1):[...e]}function ei(e,t){let n=[0,1].map(t=>{let n=e.map(e=>e[t]);return Math.max(...n)-Math.min(...n)}),r=Math.max(...n),i=e.reduce((t,n,r)=>t+R(L(e[(r+1)%e.length],n)),0),a=2*Math.abs(st(e))/i;return Math.max(Math.min(r/9,a/3),r/70)*Math.max(1,Math.sqrt(t/.6))}function ti(e,t,n){if(t!==null){let r=n&&Sr(e,t,n);if(r)return r;for(let n of[1,.7,.45,.3]){let r=Sr(e,t*n);if(r)return r}}let r=hr(e),i=r.reduce((t,n)=>t+Math.abs(st(n.map(t=>e[t]))),0);if(Math.abs(i-Math.abs(st(e)))>.001*i+1)throw Error(`its outline crosses itself`);return{points:e,tris:r}}var ni=class{points=[];corners=[];tris=[];weights=[];level=new Map;point(e){return this.points.push(e)-1}lies(e,t){this.level.set(e,t)}corner(e,t,n){return this.corners.push({point:e,uv:t,seam:n})-1}beyond(e,t){let{point:n,uv:r,seam:i}=this.corners[e];return this.corner(n,r,[i[0]+t,i[1]])}folds({seam:e,hold:t,reach:n,slack:r,holds:i}){let a=e=>this.points[this.corners[e].point],o=[],s=new Map;i.length>0&&this.tris.forEach((e,t)=>{let[n,r,c]=[a(e[0]),a(e[1]),a(e[2])],l=rr(i,[(n[0]+r[0]+c[0])/3,(n[1]+r[1]+c[1])/3]);this.tris[t]=e.map(e=>{if(o[e]??=l,o[e]===l)return e;let t=e*i.length+l,{point:n,uv:r,seam:a}=this.corners[e],c=s.get(t)??this.corner(n,r,a);return s.set(t,c),o[c]=l,c})});let c=new Float32Array(this.corners.length*4);return this.corners.forEach((e,t)=>{let[n,r]=this.points[e.point],[a,s]=i[o[t]??-1]??[n-1e4,r-1e4];c.set([...e.seam??[0,1e4],n-a,r-s],t*4)}),{at:c,seam:e,hold:t,reach:n,slack:r}}triangle(e,t,n,r=1){let[i,a,o]=[this.corners[e].point,this.corners[t].point,this.corners[n].point];i!==a&&a!==o&&o!==i&&(this.tris.push([e,t,n]),this.weights.push(r))}finish(e,t){let n=this.points.map(e);if(!t)return this.mesh(n);let r=this.normals(n),i=this.points.map(t);n=n.map((e,t)=>{let{by:n}=i[t],a=t*3;return[e[0]-r[a]*n,e[1]-r[a+1]*n,e[2]-r[a+2]*n]});let a=Float32Array.from(this.corners.map(e=>i[e.point].shade));return{...this.mesh(n),shade:a}}normals(e){let t=new Float64Array(e.length*3);for(let[n,r]of this.tris.entries()){let i=this.weights[n],a=[this.corners[r[0]].point,this.corners[r[1]].point,this.corners[r[2]].point],[o,s,c]=[e[a[0]],e[a[1]],e[a[2]]],[l,u,d]=[s[0]-o[0],s[1]-o[1],s[2]-o[2]],[f,p,m]=[c[0]-o[0],c[1]-o[1],c[2]-o[2]],[h,g,_]=[u*m-d*p,d*f-l*m,l*p-u*f],v=Math.sqrt(h*h+g*g+_*_)||1,[y,b,x]=[l*l+u*u+d*d,f*f+p*p+m*m,l*f+u*p+d*m],S=Math.atan2(v,x),C=Math.atan2(v,y-x),w=Math.atan2(v,b-x);for(let e=0;e<3;e++){let n=a[e]*3,r=i*(e===0?S:e===1?C:w)/v;t[n]=t[n]+h*r,t[n+1]=t[n+1]+g*r,t[n+2]=t[n+2]+_*r}}for(let e=0;e<t.length;e+=3){let[n,r,i]=[t[e],t[e+1],t[e+2]],a=Math.sqrt(n*n+r*r+i*i)||1;t[e]=n/a,t[e+1]=r/a,t[e+2]=i/a}for(let[e,n]of this.level)t.set([0,0,n],e*3);return t}mesh(e){let t=this.normals(e),n=this.corners.length,r={positions:new Float32Array(n*3),normals:new Float32Array(n*3),uvs:new Float32Array(n*2),indices:new Uint32Array(this.tris.length*3)};return this.corners.forEach(({point:n,uv:i},a)=>{r.positions.set(e[n],a*3);for(let e=0;e<3;e++)r.normals[a*3+e]=t[n*3+e];r.uvs.set(i,a*2)}),this.tris.forEach((e,t)=>r.indices.set(e,t*3)),r}};function ri(e,t,n){let{height:r}=n,i=Math.min(n.edge[1],r/2),a=Math.max(n.edge[0],i),o=2*Math.acos(Math.max(0,1-Math.min(1,n.tolerance/Math.max(a,1e-6)))),s=Math.min(8,Math.max(1,Math.ceil(Math.PI/2/Math.max(o,.1)))),c=e=>e/s*Math.PI/2,l=n.belly??0,u=n.edge[0]+l||1,d=(i,a)=>({points:Tr(e,t,(n.edge[0]*i+l*(2*a/r-1)**2)/u),z:a}),f=[];for(let e=s;e>=0;e--)f.push(d(1-Math.cos(c(e)),i-i*Math.sin(c(e))));let p=r-2*i;if(l>0||n.tufts){let e=Math.ceil(p/(n.tolerance<1?35:120));for(let t=1;t<e;t++)f.push(d(0,i+p*t/e))}for(let e=0;e<=s;e++)e===0&&p<.01||f.push(d(1-Math.cos(c(e)),r-i+i*Math.sin(c(e))));return f}function ii(e,t,n,r){let i=t[0].points.length,a=t[Math.floor(t.length/2)].points,o=[0];for(let e=0;e<i;e++)o.push(o[e]+R(L(a[(e+1)%i],a[e])));let s=[0];for(let e=1;e<t.length;e++){let[n,r]=[t[e],t[e-1]],i=R(L(n.points[0],r.points[0]));s.push(s[e-1]+Math.hypot(i,n.z-r.z))}let c=t.at(-1).z,l=t.findIndex(e=>R(L(e.points[0],a[0]))<.01&&e.z>c/2),u=l<0?0:(s.at(-1)-s[l])/2,d=En(o[i]),f=[],p=t.map((t,r)=>{let a=s[r],c=s.at(-1)-u-a,l=t.points.map(n=>e.point([n[0],n[1],t.z]));return f.push(l),o.map((t,r)=>e.corner(l[r%i],n===2?[t,a]:[a,t],[t/o[i]*d,c]))}),m=e=>o[(e+i)%i+1]-o[(e+i)%i];for(let n=1;n<p.length;n++){let[a,o]=[p[n-1],p[n]],s=r&&R(L(t[n].points[0],t[n-1].points[0]))<1e-6;for(let t=0;t<i;t++){let n=m(t)>4*Math.min(m(t-1),m(t+1)),r=s?n?ai**2:ai:1;e.triangle(a[t],a[t+1],o[t+1],r),e.triangle(a[t],o[t+1],o[t],r)}}return{ids:f,along:o.map(e=>e/o[i]*d),folds:d,seam:u}}var ai=1e3;function oi(e,t,n,{z:r,dome:i,spec:a,up:o,wall:s,plain:c}){let l=i!==0&&t.points.length>n.length?ir(t,n.length,a.fullness):null,u=Math.min(...a.edge)<.05,d=a.cloth&&o?nr(t.points.slice(0,n.length),s.along):null,f=d?t.points.map(d):[],p=t.points.length===n.length,m=f.map(e=>[e.along,s.seam+(p?Tn:e.far+300*e.between)]),h=t.points.map((t,s)=>{let d=r+(o?1:-1)*i*(l?.[s]??0),f=(u?void 0:n[s])??e.point([t[0],t[1],d]);return c&&i===0&&e.lies(f,o?1:-1),e.corner(f,a.grain===0?[t[1],t[0]]:[t[0],t[1]],m[s])});for(let n of t.tris){let t=Math.max(...n.map(e=>m[e]?.[0]??0)),[r,i,a]=n.map(n=>d&&t-m[n][0]>s.folds/2?e.beyond(h[n],s.folds):h[n]);o?e.triangle(r,i,a):e.triangle(r,a,i)}}function si(e){for(let t=1;;t*=.75)try{return ci({...e,edge:[e.edge[0]*t,e.edge[1]]})}catch(n){if(t<.2||e.edge[0]===0)throw n}}function ci(e){let t=e.wrap!==0||e.rise!==void 0,n=e.dome[0]!==0||e.dome[1]!==0,r=t||n?ei(Er(e.outline,e.edge[0]),e.tolerance):null,i=r===null?e.outline:Cr(e.outline,r);r!==null&&e.tufts&&(i=ui(e.outline,e.tufts,r));let a=wr(i,e.edge[0]+(e.belly??0)),o=ri(i,a,e),s=new ni,c=!t&&!e.tufts&&!e.belly,l=ii(s,o,e.grain,c),{ids:u}=l,d=o[0].points,[f,p]=[()=>ti(d,null),ti(d,r,e.tufts&&r!==null?function(e,t,n){let r=pr(t.x,li(e,0),n),i=pr(t.y,li(e,1),n);return r.flatMap(e=>i.map(t=>[e,t]))}(d,e.tufts,r):void 0)],[m,h]=e.dome;oi(s,m!==0||t?p:f(),u.at(-1),{z:e.height,dome:m,spec:e,wall:l,plain:c,up:!0}),oi(s,h!==0||t?p:f(),u[0],{z:0,dome:h,spec:e,wall:l,plain:c,up:!1});let g=e.cloth?{folds:s.folds(e.cloth)}:{};return{...s.finish(fi(e),e.tufts&&function(e,t){return([n,r,i])=>{let a=Math.max(0,Math.min(1,(i/t-.6)/.4)),o=a*a*(3-2*a),{by:s,shade:c}=dr(e,[n,r]);return{by:s*o,shade:1-(1-c)*o}}}(e.tufts,e.height)),...g}}var li=(e,t)=>{let n=e.map(e=>e[t]);return[Math.min(...n),Math.max(...n)]};function ui(e,t,n){let r=[pr(t.x,li(e,0),n),pr(t.y,li(e,1),n)];return e.flatMap((t,i)=>{let a=e[(i+1)%e.length],o=Math.abs(a[0]-t[0])>=Math.abs(a[1]-t[1])?0:1,s=a[o]-t[o];return Math.abs(s)<n?[t]:[t,...r[o].map(e=>(e-t[o])/s).filter(e=>e*Math.abs(s)>2&&(1-e)*Math.abs(s)>2).toSorted((e,t)=>e-t).map(e=>z(t,a,e))]})}function di(e){let t=e.edge[0]+(e.belly??0),n=e.wrap!==0||e.rise!==void 0?Cr(e.outline,40):e.outline,r=wr(n,t),i=Math.min(e.edge[1],e.height/2),a=(e.edge[0]*(1-Math.SQRT1_2)+(e.belly??0))/(t||1),o=e.height-i*(1-Math.SQRT1_2),s=fi(e);return Tr(n,r,a).map(e=>s([e[0],e[1],o]))}function fi(e){let{height:t,taper:n,wrap:r,slant:i=[0,0],rise:a}=e,o=e.outline.map(e=>e[0]),s=e.outline.map(e=>e[1]),c=[(Math.min(...o)+Math.max(...o))/2,(Math.min(...s)+Math.max(...s))/2],l=(Math.max(...o)-Math.min(...o))/2||1,u=Math.min(e.edge[1],t/2),d=(e,t,n)=>Math.max(0,Math.min(1,(e-t)/Math.max(n-t,1e-6)));return([e,o,s])=>{let f=d(s,0,t),p=n+(1-n)*f,m=a?a(e,o)*d(s,u,t-u):0,h=s/(t||1);return[c[0]+(e-c[0])*p+i[0]*h,c[1]+(o-c[1])*p+i[1]*h,s+r*((e-c[0])/l)**2+m]}}function pi(e){return Object.fromEntries(Object.entries(e.params).map(([e,t])=>[e,t.default]))}var mi=class extends Error{at;constructor(e,t){super(t),this.at=e,this.name=e}},hi=500,gi=12;function _i(e,t){let n=Math.floor(B(e,t)+1e-9);if(n>hi)throw Error(`repeats ${n} times, more than ${hi}`);return Math.max(0,n)}function vi(e,t){for(let[n,r]of Object.entries(t??{}))e[n]=en(r,e)}function yi(e,t){return e.flatMap(e=>{if(Array.isArray(e)){let[n,r,i={}]=e;return{p:[B(n,t),B(r,t)],r:B(i.r??0,t),bulge:B(i.bulge??0,t),...i.arc===void 0?{}:{arc:B(i.arc,t)},...i.sharp?{sharp:!0}:{},...i.hide?{hide:!0}:{}}}return Array.from({length:_i(e.repeat,t)},(n,r)=>{let i={...t,[e.as??`i`]:r};return vi(i,e.each),yi(e.points,i)}).flat()})}var bi=16;function xi(e,t,n){let r=e.closed===!0,i=yi(e.path??e.curve??[],n);if(i.length<2)throw Error(`goes along a line of ${i.length} points`);let{curves:a}=e.path?ft(i,r):mt(i,r),o=a.flatMap(e=>Array.from({length:bi},(t,n)=>{let[r,i]=[lt(e,n/bi),lt(e,(n+1)/bi)];return{a:r,d:L(i,r),l:R(L(i,r))}}).filter(e=>e.l>1e-6)),s=o.reduce((e,t)=>e+t.l,0),c=t??Math.max(1,Math.round(s/Math.max(1,B(e.step??100,n))));if(c>hi)throw Error(`repeats ${c} times, more than ${hi}`);let l=0,u=0;return Array.from({length:c},(e,t)=>{let n=(t+.5)*s/c;for(;l<o.length-1&&u+o[l].l<n;)u+=o[l++].l;let{a:r,d:i,l:a}=o[l],d=(n-u)/a,f=Math.atan2(i[1],i[0])*180/Math.PI;return{x:r[0]+i[0]*d,y:r[1]+i[1]*d,turn:f,pitch:s/c,count:c}})}function Si(e,t,n){let r=nn,i=nn;if(e.lean&&n.view===`3d`){let[n,i,a]=tn(e.lean,t);r=ln(n,i,a)}if(e.rotate){let[n,r,a]=tn(e.rotate,t);i=sn(n,r,a)}if(e.move){let[n,r,a]=tn(e.move,t);i=rn(on(n,r,a),i)}e.flip!==void 0&&en(e.flip,t)&&(i=rn(cn(B(`W`,t)/2),i));let a=rn(i,r);return e.mirrorX===void 0?[a]:[a,rn(i,rn(cn(B(e.mirrorX,t)),r))]}function Ci(e,t,n){if(e.group)return e.group;if(e.use!==void 0){let t=n.define[e.use];if(!t)throw Error(`"${e.use}" is not in "define"`);return t}if(e.pick!==void 0){let n=e.of??[],r=n[(Math.floor(B(e.pick,t))%n.length+n.length)%n.length];return r?[r]:[]}return null}function wi(e,t,n,r){let i=Ci(e,t,n),a=i?Ti(i,{...t},{...n,depth:n.depth+1},r):r.shape(e,t,n),o=Si(e,t,n);return o.length===1&&o[0]===nn?a:o.flatMap(e=>a.map(t=>r.moved(t,e)))}function Ti(e,t,n,r){if(n.depth>gi)throw new mi(n.at,`its groups are too deep, or use themselves`);let i=e=>e.let!==void 0&&Object.keys(e).every(e=>[`let`,`name`,`note`].includes(e));return e.flatMap((e,a)=>{let o=`${n.at}${n.at?` > `:``}${e.name??a}`;try{if(i(e))return vi(t,e.let),[];if(e.only&&e.only!==n.view)return[];let a={...n,at:o,area:e.area??n.area,dashed:n.dashed||e.dashed===!0,overhang:n.overhang||e.overhang===!0},s={...t};vi(s,e.let);let c=e.repeat===void 0?null:_i(e.repeat,s),l=e.along&&xi(e.along,c,s),u=l?.length??c??1,d=c!==null||l!==void 0;return Array.from({length:u},(t,n)=>{let i=d?{...s,...l?.[n],[e.as??`i`]:n}:s;return vi(i,e.each),e.when!==void 0&&!en(e.when,i)?[]:wi(e,i,a,r)}).flat()}catch(e){throw e instanceof mi?e:new mi(o,e.message)}})}function Ei(e,t,n,r){let i={view:n,at:``,dashed:!1,overhang:!1,define:e.define??{},depth:0};return Ti(e.parts,{...pi(e),...t},i,r)}var ea=[`back`,`right`,`front`,`left`],ta=[`seating`,`beds`,`tables`,`storage`,`kitchen`,`appliances`,`bathroom`,`decor`],na=[`soft`,`crumpled`],ra=e=>({p:e,r:0,bulge:0}),ia=e=>mt(e.map(ra),!1).curves,aa=[[.13,.036],[.32,.058],[.52,.05],[.7,.06],[.88,.034]];function oa(e,t,n,r,i){let a=Math.min(n,r),o=(e,t)=>vt(i*17+e,-t,t)*a,s=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,a],s)=>[e+i*n/2+o(s,.03),t+a*r/2+o(s+9,.03)]),c=a*.03,l=s.flatMap((e,t)=>{let[n,r]=[s[(t+1)%4],s[(t+3)%4]],[l,u]=[at(L(n,e)),at(L(r,e))],d=[-l[1],l[0]];return[I(I(e,u,c),l,c*.1),I(I(e,l,c),u,c*.1),...aa.map(([r,s],c)=>I(z(e,n,r+vt(i*17+20+t*6+c,-.015,.015)),d,a*s+o(50+t*6+c,.008)))]}),[u,d,f,p]=s,m=at(L(u,p)),h=at(L(p,f));return{outline:mt(l.map(ra),!0).curves,creases:[ia([I(z(p,f,.13),m,a*.17),I(z(p,f,.45),m,a*(.3+vt(i*17+80,-.03,.03))),I(z(p,f,.86),m,a*.19)]),ia([I(z(f,d,.92),h,a*.1),I(z(f,d,.74),h,a*.16),I(z(f,d,.55),h,a*.15)])]}}var sa=[{outline:[[-449,290,1],[-351,395],[-251,500],[-169,491],[92,434],[383,357],[494,382,1],[490,258],[422,76],[362,-102],[379,-268],[409,-490,1],[276,-459],[0,-366],[-184,-363],[-505,-369,1],[-441,-210],[-373,-32],[-349,113],[-366,255,1]],creases:[[[-366,-271],[-214,-140],[-62,-103],[122,-156],[313,-340]],[[-285,271],[-306,150],[-373,-32]]]},{outline:[[-497,360,1],[-387,436],[-284,490],[-15,468],[299,443],[393,338],[481,210,1],[360,108,1],[431,-181],[503,-481,1],[235,-446],[-15,-414],[-266,-427],[-492,-455,1],[-431,-274],[-404,-92],[-418,137],[-448,264]],creases:[[[-371,-363],[-204,-210],[0,-159],[174,-204],[367,-331]],[[204,373],[299,213],[360,108]]]},{outline:[[-468,410,1],[-340,490],[-133,446],[133,411],[325,465],[429,411],[503,341,1],[443,213],[406,45],[364,-95,1],[429,-274],[478,-423,1],[406,-487],[193,-433],[-29,-379],[-251,-455],[-497,-513,1],[-429,-306],[-371,-137],[-366,115],[-414,264]],creases:[[[-375,-379],[-222,-252],[-14,-204],[164,-223],[302,-277]],[[251,220],[282,45],[364,-95]],[[-379,150],[-333,115],[-267,108]]]}];function ca(e,t,n,r,i){let a=sa[(Math.round(i)%3+3)%3],o=i=>i.map(([i,a,o])=>({p:[e+i/1e3*n,t+a/1e3*r],r:0,bulge:0,...o?{sharp:!0}:{}}));return{outline:mt(o(a.outline),!0).curves,creases:a.creases.map(e=>mt(o(e),!1).curves)}}function la(e,[t,n],{seed:r=1,style:i=`soft`}={}){return(i===`crumpled`?ca:oa)(e[0],e[1],t,n,r)}var ua=(e,t)=>Array.isArray(e)?tn(e,t):Array.from({length:4},()=>B(e??0,t));function da(e,[t,n,r,i],a,o){if(!(r-t>=1&&i-n>=1)){let e=[t,n,r,i].map(e=>Math.round(e)).join(`, `);throw Error(`is empty or inside out: [${e}]`)}let s=ua(e.r,a),c=ua(e.bulge,a);return[[t,n],[r,n],[r,i],[t,i]].map((t,n)=>({p:t,r:Math.max(s[n],o),bulge:c[n],...e.hide?.includes(ea[n])?{hide:!0}:{}}))}function fa(e,t,n=0){if(e.box)return{...ft(da(e,tn(e.box,t),t,n),!0),closed:!0};if(e.path){let r=e.closed!==!1,i=yi(e.path,t).map(e=>({...e,r:Math.max(e.r,r?n:0)}));if(i.length<2)throw Error(`has only ${i.length} points`);return{...ft(i,r),closed:r}}if(e.curve){let n=e.closed===!0,r=yi(e.curve,t);if(r.length<(n?3:2))throw Error(`has only ${r.length} points`);return{...mt(r,n),closed:n}}if(e.line){let[n,r,i,a]=tn(e.line,t);return{curves:[ot([n,r],[i,a])],closed:!1}}if(e.ellipse){let[n,r,i,a=i]=tn(e.ellipse,t);if(!(i>0&&a>0))throw Error(`has no size`);return{curves:ht(n,r,i,a),closed:!0}}if(e.pillow){let[n,r,i,a]=tn(e.pillow,t);if(!(i>0&&a>0))throw Error(`has no size`);let o=la([n,r],[i,a],{seed:B(e.seed??1,t),style:e.style??`soft`});return{curves:o.outline,closed:!0,details:e.creases||e.style===`crumpled`?o.creases:[]}}return null}var pa=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],ma=(e,t)=>pa(e,t,-1),ha=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],ga=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],_a=e=>Math.hypot(...e),va=e=>{let t=_a(e)||1;return[e[0]/t,e[1]/t,e[2]/t]},ya=(e,t)=>Math.acos(Math.max(-1,Math.min(1,ha(va(e),va(t)))));function ba([e,t,n,r],i){let a=ya(ma(t,e),ma(n,t))+ya(ma(n,t),ma(r,n)),o=Math.max(a/i,a>.01?_a(ma(r,e))*i/4:0),s=Math.max(1,Math.min(48,Math.ceil(o)));return Array.from({length:s},(i,a)=>{let[o,c]=[a/s,1-a/s],l=[0,0,0];for(let[i,a]of[[e,c**3],[t,3*c*c*o],[n,3*c*o*o],[r,o**3]])l=pa(l,i,a);return l})}function xa(e,t,n){let r=e.length,i=t=>e[(t+r)%r],a=e=>{if(t||e>0&&e<r-1)return va(ma(i(e+1),i(e-1)));let n=va(e===0?ma(i(1),i(0)):ma(i(r-1),i(r-2)));if(r===2)return n;let o=a(e===0?1:r-2);return ma(pa([0,0,0],n,2*ha(n,o)),o)},o=Array.from({length:t?r:r-1},(e,t)=>{let[o,s]=[i(t),i(t+1)],c=_a(ma(s,o))/3,l=(t+1)%r;return ba([o,pa(o,a(t),c),pa(s,a(l),-c),s],n)}).flat();return t?o:[...o,i(r-1)]}function Sa(e,t,n,r){let i=e.length;return e.flatMap((a,o)=>{if(!t&&(o===0||o===i-1))return[a];let[s,c]=[ma(e[(o+i-1)%i],a),ma(e[(o+1)%i],a)],l=Math.PI-ya(s,c);if(l<.02)return[a];let u=Math.min(_a(s),_a(c))*.499,d=Math.min(n*Math.tan(l/2),u),[f,p]=[pa(a,va(s),d),pa(a,va(c),d)],m=4/3*Math.tan(l/4)*(d/Math.tan(l/2));return[...ba([f,pa(f,va(s),-m),pa(p,va(c),-m),p],r),p]})}function Ca({line:e,closed:t}){let n=e.filter((t,n)=>n===0||_a(ma(t,e[n-1]))>.05);t&&_a(ma(n[0],n.at(-1)))<=.05&&n.pop();let r=n.length;if(r<2)throw Error(`has no length`);let i=0;return n.map((e,a)=>{a>0&&(i+=_a(ma(e,n[a-1])));let o=t||a>0?va(ma(e,n[(a+r-1)%r])):null,s=t||a<r-1?va(ma(n[(a+1)%r],e)):null;return{at:e,way:va(pa(o??s,s??o)),far:i}})}function wa(e,t){let n=e.filter(e=>e.far>t+.01),[r,i]=[e[e.length-n.length-1],n[0]],a=(t-r.far)/(i.far-r.far);return[{at:pa(r.at,ma(i.at,r.at),a),way:va(ma(i.at,r.at)),far:t},...n]}var Ta=e=>{let t=e.at(-1).far;return e.toReversed().map(({at:e,way:n,far:r})=>({at:e,way:[-n[0],-n[1],-n[2]],far:t-r}))};function Ea(e,t){let n=e[0].way,r=Math.hypot(n[0],n[1])>.3?va(ga([0,0,1],n)):va(ma([1,0,0],pa([0,0,0],n,n[0]))),i=e.map(({way:e})=>r=va(ma(r,pa([0,0,0],e,ha(r,e)))));if(!t)return i;let a=va(ma(r,pa([0,0,0],n,ha(r,n)))),o=Math.atan2(ha(ga(a,i[0]),n),ha(a,i[0]));return i.map((t,n)=>{let r=o*n/e.length;return pa(pa([0,0,0],t,Math.cos(r)),ga(e[n].way,t),Math.sin(r))})}function eo(e,t){let n=t*(e.length-1),r=Math.min(e.length-2,Math.floor(n)),i=t=>e[t+1]-e[t],a=t=>{if(t===0)return i(0);if(t===e.length-1)return i(t-1);let[n,r]=[i(t-1),i(t)];return n*r<=0?0:2*n*r/(n+r)},[o,s]=[n-r,1-n+r],[c,l]=[e[r],e[r+1]];return c*s*s*(1+2*o)+l*o*o*(1+2*s)+a(r)*o*s*s-a(r+1)*o*o*s}function to(e,t){if(t.length<3||t.every(e=>e===t[0]))return[...e];let n=t=>_a(ma(e[t+1],e[t])),r=e.slice(1).reduce((e,t,r)=>e+n(r),0)/(t.length-1)/6;return e.flatMap((t,i)=>{let a=i+1<e.length?Math.max(1,Math.ceil(n(i)/r-1e-6)):1;return Array.from({length:a},(n,r)=>r===0?t:pa(t,ma(e[i+1],t),r/a))})}function no(e){let{outline:t,closed:n,taper:r}=e,i=wr(t,Math.max(...e.edge,.01)),a=Ca({...e,line:to(e.line,r)}),o=a.at(-1).far,[s,c]=e.edge.map(e=>n?0:Math.min(e,o*.45)),l=Math.max(s,c,.01);s>0&&(a=wa(a,s)),c>0&&(a=Ta(wa(Ta(a),c)));let u=Ea(a,n),d=(e,n,s)=>{let{at:c,way:l,far:d}=a[e],f=pa(c,l,n),[p,m]=[u[e],ga(l,u[e])],h=eo(r,Math.max(0,Math.min(1,(d+n)/o)));return{points:Tr(t,i,s).map(e=>pa(pa(f,p,e[0]*h),m,e[1]*h)),far:d+n}},f=a.length-1,p=(e,t,n)=>{let r=t>0?Math.min(8,Math.max(2,Math.ceil(Math.sqrt(t)))):0;return Array.from({length:r},(i,a)=>{let o=(a+1)/r*(Math.PI/2);return d(e,n*t*Math.sin(o),(1-Math.cos(o))*(t/l))})};return ro([...p(0,s,-1).toReversed(),...a.map((e,t)=>d(t,0,0)),...p(f,c,1)],e)}function ro(e,{outline:t,closed:n}){let r=new ni,i=t.length,a=[0];t.forEach((e,n)=>{let r=t[(n+1)%i];a.push(a[n]+Math.hypot(r[0]-e[0],r[1]-e[1]))});let o=e.map(e=>e.points.map(e=>r.point(e))),s=(e,t)=>a.map((n,a)=>r.corner(o[e][a%i],[n,t])),c=e.map((e,t)=>s(t,e.far));if(n){let[t,n]=[e[0].points[0],e.at(-1).points[0]];c.push(s(0,e.at(-1).far+_a(ma(t,n))))}for(let e=1;e<c.length;e++){let[t,n]=[c[e-1],c[e]];for(let e=0;e<i;e++)r.triangle(t[e],t[e+1],n[e+1]),r.triangle(t[e],n[e+1],n[e])}if(!n)for(let[n,i]of[[0,!1],[e.length-1,!0]]){let e=o[n].map((e,n)=>r.corner(e,t[n]));for(let[n,a,o]of hr(t))r.triangle(e[n],e[i?a:o],e[i?o:a])}return r.finish(e=>e)}var io={fine:.6,coarse:4},ao=(e,t,n)=>{if(e===void 0)return t;if(Array.isArray(e))return tn(e,n);let r=B(e,n);return[r,r]},oo=(e,t)=>e===void 0||Array.isArray(e)?ao(e,[0,0],t):[B(e,t),0],so=new Map;function co(e,t){let n=JSON.stringify(e,(e,t)=>typeof t==`number`?Math.round(t*100)/100:t),r=so.get(n);return r||(r=t(e),so.size>3e3&&so.clear(),so.set(n,r)),r}function lo(e,t){let{piping:n=0,tuft:r}=e,i=typeof n==`object`?n:{d:n};return{belly:B(e.belly??0,t),soft:{...r?{tuft:tn(r,t)}:{},pull:B(e.pull??30,t),piping:B(i.d,t),pipingArea:i.area,wrinkle:B(e.wrinkle??1,t)}}}function uo({grain:e,soft:t,...n}){if(!(n.height>=.1))throw Error(`has no height (${Math.round(n.height)})`);let[r,i]=[n.outline.map(e=>e[0]),n.outline.map(e=>e[1])],[a,o,s,c]=[Math.min(...r),Math.max(...r),Math.min(...i),Math.max(...i)],l=[(a+o)/2,(s+c)/2],u=[o-a,c-s,n.height],d=u.indexOf(Math.max(...u)),f=n.outline.map(e=>[e[0]-l[0],e[1]-l[1]]),p={...n,outline:f,grain:e??d};t?.tuft&&(p.tufts=or(f,t.tuft,t.pull),p.fullness=_o.tufted);let m=t&&fo(p,t,l);m&&(p.cloth=m);let h=function(e,t){let{rise:n}=e;return n?{mesh:si({...e,rise:(e,r)=>n(e+t[0],r+t[1])}),middle:t}:{mesh:co(e,si),middle:t}}(p,l);if(!t?.piping)return h;let g={line:di(p),closed:!0,outline:gt(ht(0,0,t.piping/2,t.piping/2),t.piping/14),edge:[0,0],taper:[1,1]};return{...h,cord:{mesh:co(g,po),area:t.pipingArea}}}function fo(e,t,n){let r=t.wrinkle;if(!(r>0)||e.dome[0]<=0&&!t.piping)return null;let{tufts:i}=e;if(t.tips){let e=t.tips.map(e=>[e[0]-n[0],e[1]-n[1]]),[i,a,o]=t.tips,s=Math.min(R(L(i,a)),R(L(i,o)))/2;return{seam:3*r,hold:9*r,reach:s,slack:4*r,holds:e}}if(i){let[e,t]=[i.x.length?i.x:[0],i.y.length?i.y:[0]],n=e.flatMap(e=>t.map(t=>[e,t])),a=Math.min(...i.reach),o=Math.min(1,.3+i.pull/90);return{seam:2.6*o*r,hold:7*o*r,reach:a,slack:3*r,holds:n}}return{seam:(t.piping?1.6:1.2)*r,hold:0,reach:1,slack:3.2*r,holds:[]}}function po(e){let t=no(e);return{...t,shade:new Float32Array(t.positions.length/3).fill(.66)}}function mo({positions:e},t){return Array.from({length:e.length/3},(n,r)=>an(t,[e[r*3],e[r*3+1],e[r*3+2]]))}function ho(e,t,n,r){let i=rn(on(...e.middle),sn(n,0,0)),a=Math.min(...mo(e.mesh,i).map(e=>e[1])),o=rn(ln(-t,0,0),i),s=mo(e.mesh,o);return rn(on(0,a-Math.min(...s.map(e=>e[1])),r-Math.min(...s.map(e=>e[2]))),o)}var go={x:0,y:1,z:2},_o={pillow:.55,cushion:.72,tufted:1};function vo(e,t,n,r){let i=e.pillow!==void 0,a=ao(t.edge,i?[5,5]:[3,3],n),o=lo(t,n),s=fa(i?{...e,style:`soft`}:e,n,a[0]+o.belly);if(!s?.closed)throw Error(`has a body but not a closed shape`);let[c,l]=tn([t.z].flat(),n),u=i?B(t.thick??120,n):0;if(!i&&l===void 0)throw Error(`needs "z" from and to`);let d=Math.min(12,u/3),f=B(t.prop??0,n),p=(u-d)*(.12+.38*Math.min(1,Math.max(0,f)/45)),m=uo({outline:Er(gt(s.curves,r),B(t.inset??0,n)),height:i?d:(l??c)-c,edge:a,dome:i?[u-d-p,p]:oo(t.dome,n),taper:B(t.taper??1,n),wrap:0,fullness:i?_o.pillow:_o.cushion,tolerance:r,grain:t.grain&&go[t.grain],...o,...i?{soft:{...o.soft,tips:function(e,t){let[n,r,i,a]=tn(e.pillow,t);return[-.5,.5].flatMap(e=>[-.5,.5].map(t=>[n+e*i,r+t*a]))}(e,n)}}:{},...t.rise===void 0?{}:{rise:(e,r)=>B(t.rise,{...n,x:e,y:r})}}),h=B(t.spin??0,n);return i||f!==0||h!==0?{...m,prop:f,matrix:ho(m,f,h,c)}:{...m,matrix:on(...m.middle,c)}}function yo(e,t,n){let r=ao(e.edge,[3,3],t),i=lo(e,t),a=r[0]+i.belly,o=e.panel?da(e,tn(e.panel,t),t,a):yi(e.face,t).map(e=>({...e,r:Math.max(e.r,a)}));if(o.length<3)throw Error(`has only ${o.length} points`);let[s,c]=tn(e.y,t),l=uo({outline:gt(ft(o,!0).curves,n).map(([e,t])=>[-e,t]).reverse(),height:c-s,edge:r,dome:oo(e.dome,t),taper:1,wrap:B(e.wrap??0,t),fullness:_o.cushion,tolerance:n,grain:e.grain&&{x:0,z:1,y:2}[e.grain],...i}),[u,d]=l.middle;return{...l,matrix:[-1,0,0,-u,0,0,1,s,0,1,0,d]}}function bo(e,t,n,r){if(e.section){let[i,a]=tn(e.section,t);return{outline:gt(ft(da({...e,bulge:0},[-i/2,-a/2,i/2,a/2],t,r),!0).curves,n),sizes:[1,1]}}let i=tn([e.d??0].flat(),t),a=i.length===1?[i[0],i[0]]:i;if(!a.every(e=>e>0))throw Error(`has no thickness`);let o=Math.max(...a);return{outline:gt(ht(0,0,o/2,o/2),Math.min(n,o/24)),sizes:a.map(e=>e/o)}}function xo(e,t,n){let r=tn(e.bar,t),[i]=ao(e.edge,[2,2],t),a=bo(e,t,n,i),o=r[5]<r[2],[s,c,l,u,d,f]=o?[...r.slice(3),...r.slice(0,3)]:r,[p,m]=o?a.sizes.toReversed():a.sizes,h=ao(e.dome,[0,0],t),g=Math.hypot(u-s,d-c,f-l);if(!(g>=.1))throw Error(`has no length`);let _=va([u-s,d-c,f-l]),v=Math.hypot(_[0],_[1])<=.7,y=uo({outline:a.outline.map(e=>[e[0]*m,e[1]*m]),height:v?f-l:g,edge:[i,i],dome:o?[h[1],h[0]]:h,taper:p/m,wrap:0,fullness:_o.cushion,tolerance:n,grain:2,...v?{slant:[u-s,d-c]}:{}});if(v)return{...y,matrix:on(s,c,l)};let b=va(ga([0,0,1],_)),x=ga(_,b),S=[0,1,2].flatMap(e=>[b[e],x[e],_[e],[s,c,l][e]]);return{...y,matrix:S}}var So=(e,t)=>e.flatMap(e=>Array.isArray(e)?[tn(e,t)]:Array.from({length:_i(e.repeat,t)},(n,r)=>{let i={...t,[e.as??`i`]:r};for(let[t,n]of Object.entries(e.each??{}))i[t]=en(n,i);return So(e.points,i)}).flat());function Co(e,t,n){let r=So(e.tube,t),i=e.closed===!0;if(r.length<(i?3:2))throw Error(`has only ${r.length} points`);let a=ao(e.edge,[2,2],t),{outline:o,sizes:s}=bo(e,t,n,0),c=n<1?.12:.35;return{mesh:co({line:e.bend===void 0?xa(r,i,c):Sa(r,i,B(e.bend,t),c),closed:i,outline:o,edge:a,taper:s},no),middle:[0,0],matrix:nn}}var wo=e=>({shape(t,n,r){let i;if((i=t.bar?[xo(t,n,e)]:t.tube?[Co(t,n,e)]:t.panel||t.face?[yo(t,n,e)]:[t.body??[]].flat().map(r=>({...vo(t,r,n,e),area:r.area}))).length===0)return[];let{at:a,overhang:o}=r;return i.flatMap(({mesh:e,matrix:t,cord:n,prop:i,area:s=r.area})=>{if(!s)throw Error(`has a body but no "area", so no material`);let c={part:a,area:s,mesh:e,matrix:t,overhang:o},l=n?[{...c,mesh:n.mesh,area:n.area??s}]:[];return[i?{...c,prop:i}:c,...l]})},moved:(e,t)=>({...e,matrix:rn(t,e.matrix)})}),To=(e,t={},n=`fine`)=>wn(Ei(e,t,`3d`,wo(io[n])));function Eo(e){let t=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0];for(let r of mo(e.mesh,e.matrix))for(let e=0;e<3;e++)t[e]=Math.min(t[e],r[e]),n[e]=Math.max(n[e],r[e]);return{min:t,max:n}}var es=(e,t)=>e.map(([e,n])=>{let[r,i]=an(t,[e,n,0]);return[r,i]}),ts={shape(e,t,n){let r=fa(e,t);if(!r)return[];let i={part:n.at,...n.area?{area:n.area}:{},dashed:n.dashed,overhang:n.overhang},a=e.stroke===!1?r.curves.map(()=>!1):r.drawn;return[{...i,curves:r.curves,closed:r.closed,fill:r.closed&&e.fill!==!1,...a?{drawn:a}:{}},...(r.details??[]).map(e=>({...i,curves:e,closed:!1,fill:!1}))]},moved:(e,t)=>({...e,curves:e.curves.map(e=>es(e,t))})},ns=(e,t={})=>Ei(e,t,`plan`,ts),rs=[`fabric`,`leather`,`wood`,`paint`,`metal`,`plastic`,`stone`,`glass`];function is(e,t,n={}){return Object.fromEntries(Object.entries(e.areas).map(([e,r])=>{let i=r.fixed?void 0:n[e],a=typeof i==`string`?{material:i}:i,o=a&&t[a.material],s=t[r.material];if(!s)throw Error(`areas.${e}: there is no material "${r.material}"`);let c=o&&r.kinds?.includes(o.kind)?o:s;return[e,a?.color?{...c,color:a.color}:c]}))}function as(e,t,n){let r=e.areas[t],i=!r?.fixed&&r?.kinds||[];return Object.keys(n).filter(e=>i.includes(n[e].kind))}var os=e=>typeof e==`object`&&!!e&&!Array.isArray(e),V=(e,t,n)=>{if(typeof e!=`number`&&typeof e!=`boolean`){if(typeof e!=`string`)return n.say(t,`is not a number or a formula`);try{Et(e)}catch(e){n.say(t,e.message)}}},ss=(e,t,n)=>{typeof e!=`boolean`&&n.say(t,`is not true or false`)},cs=(e,t,n)=>{typeof e!=`string`&&n.say(t,`is not a text`)},ls=e=>(t,n,r)=>{e.includes(t)||r.say(n,`is not one of ${e.join(`, `)}`)},H=(e,...t)=>(n,r,i)=>{if(!Array.isArray(n))return i.say(r,`is not a list`);t.length>0&&!t.includes(n.length)&&i.say(r,`has ${n.length} values, not ${t.join(` or `)}`),n.forEach((t,n)=>e(t,`${r}[${n}]`,i))},us=(e,t)=>(n,r,i)=>(Array.isArray(n)?t:e)(n,r,i),ds=(e,t,n)=>{if(!os(e))return n.say(t,`is not a set of names`);for(let[r,i]of Object.entries(e))/^[A-Za-z_]\w*$/.test(r)||n.say(`${t}.${r}`,`is not a usable name`),Object.hasOwn(yt,r)&&n.say(`${t}.${r}`,`is the name of a function`),n.params.has(r)&&n.say(`${t}.${r}`,`hides the parameter of that name`),V(i,`${t}.${r}`,n)},fs=(e,t=[])=>(n,r,i)=>{if(!os(n))return i.say(r,`is not an object`);for(let[t,a]of Object.entries(n))Object.hasOwn(e,t)?e[t](a,`${r}.${t}`,i):i.say(r,`has an unknown key "${t}" (known: ${Object.keys(e).join(`, `)})`);for(let e of t)e in n||i.say(r,`lacks "${e}"`)},ps=(e,t,n)=>{if(os(e))return fs({repeat:V,as:cs,each:ds,points:H(ps)},[`repeat`,`points`])(e,t,n);if(!Array.isArray(e)||e.length<2||e.length>3)return n.say(t,`is not a point [x, y] or [x, y, { … }]`);V(e[0],`${t}[0]`,n),V(e[1],`${t}[1]`,n),e.length===3&&fs({r:V,bulge:V,arc:V,sharp:ss,hide:ss})(e[2],`${t}[2]`,n)},ms=(e,t,n)=>{if(Array.isArray(e))return H(V,3)(e,t,n);fs({repeat:V,as:cs,each:ds,points:H(ms)},[`repeat`,`points`])(e,t,n)},hs=us(V,H(V,2)),gs=us(V,H(V,4)),_s=ls([`x`,`y`,`z`]),vs=(e,t,n)=>{if(!Array.isArray(e))return n.say(t,`is not a list of parts`);e.forEach((e,r)=>ec(e,`${t}[${r}]`,n))},ys=(e,t,n)=>{n.areas.has(e)||n.say(t,`"${String(e)}" is not one of the piece's areas`)},bs={belly:V,tuft:H(V,2),pull:V,wrinkle:V,piping:us(V,fs({d:V,area:ys},[`d`]))},xs=fs({z:hs,area:ys,thick:V,edge:hs,dome:hs,...bs,taper:V,inset:V,rise:V,prop:V,spin:V,grain:_s},[`z`]),Ss={name:cs,note:cs,only:ls([`plan`,`3d`]),area:ys,let:ds,when:V,repeat:V,along:(e,t,n)=>{fs({path:H(ps),curve:H(ps),closed:ss,step:V})(e,t,n),os(e)&&`path`in e==`curve`in e&&n.say(t,`needs either "path" or "curve"`)},as:cs,each:ds,lean:H(V,3),mirrorX:V,flip:V,rotate:H(V,3),move:H(V,2,3)},Cs={dashed:ss,overhang:ss},ws={...Cs,fill:ss,stroke:ss,body:us(xs,H(xs))},Ts={overhang:ss,y:H(V,2),edge:hs,dome:hs,wrap:V,...bs,grain:_s},Es={box:{box:H(V,4),r:gs,bulge:gs,hide:H(ls(ea)),...ws},path:{path:H(ps),closed:ss,...ws},curve:{curve:H(ps),closed:ss,...ws},line:{line:H(V,4),...Cs},ellipse:{ellipse:H(V,3,4),...ws},pillow:{pillow:H(V,4),seed:V,style:ls(na),creases:ss,...ws},group:{group:vs,...Cs},pick:{pick:V,of:vs,...Cs},use:{use:(e,t,n)=>{n.defined.has(e)||n.say(t,`"${String(e)}" is not in "define"`)},...Cs},bar:{bar:H(V,6),d:hs,section:H(V,2),r:V,edge:V,dome:hs,overhang:ss},tube:{tube:H(ms),d:us(V,H(V)),section:H(V,2),r:V,edge:hs,bend:V,closed:ss,overhang:ss},panel:{panel:H(V,4),r:gs,bulge:gs,...Ts},face:{face:H(ps),...Ts}};function ec(e,t,n){if(!os(e))return n.say(t,`is not a part`);let r=typeof e.name==`string`?`${t} "${e.name}"`:t,i=Object.keys(Es).filter(t=>t in e);if(i.length===0)return`let`in e?fs({name:cs,note:cs,let:ds})(e,r,n):n.say(r,`has no shape (one of ${Object.keys(Es).join(`, `)})`);if(i.length>1)return n.say(r,`has more than one shape: ${i.join(`, `)}`);let a=i[0];fs({...Ss,...Es[a]})(e,r,n),(a===`bar`||a===`tube`)&&`d`in e==`section`in e&&n.say(r,`needs either "d" (round) or "section" (square)`),a!==`panel`&&a!==`face`||`y`in e||n.say(r,`lacks "y"`),a===`pick`&&!(`of`in e)&&n.say(r,`lacks "of"`)}var tc=fs({en:cs,ru:cs},[`en`]),nc=(e,t,n)=>{if(!os(e))return n.say(t,`is not a parameter`);if(e.type===`choice`){fs({type:cs,values:H(cs),default:cs,label:tc},[`values`,`default`])(e,t,n),Array.isArray(e.values)&&!e.values.includes(e.default)&&n.say(t,`has a default that is not one of its values`);return}if(e.type===`toggle`)return fs({type:cs,default:ss,label:tc},[`default`])(e,t,n);if(e.type!==`length`&&e.type!==`count`)return n.say(t,`has no type (length, count, choice or toggle)`);let r=(e,t)=>{typeof e!=`number`&&n.say(t,`is not a number`)};fs({type:cs,min:r,max:r,default:r,step:r,label:tc},[`min`,`max`,`default`])(e,t,n);let{min:i,max:a,default:o}=e;i<=o&&o<=a||n.say(t,`has a default outside its range`)},rc=e=>(t,n,r)=>{if(!os(t))return r.say(n,`is not an object`);for(let[i,a]of Object.entries(t))e(a,`${n}.${i}`,r)},ic=(e,t,n)=>{if(!os(e))return n.say(t,`is not a set of parameters`);for(let r of Object.keys(e))n.params.has(r)||n.say(t,`"${r}" is not a parameter`)},ac=class{issues=[];params;areas;defined;constructor(e){let t=e=>new Set(os(e)?Object.keys(e):[]);this.params=t(e.params),this.areas=t(e.areas),this.defined=t(e.define)}say(e,t){this.issues.push({at:e.replace(/^\./,``),message:t})}};function oc(e){if(!os(e))return[{at:`piece`,message:`is not an object`}];let t=new ac(e),n=Object.fromEntries(ea.map(e=>[e,V]));fs({format:(e,n)=>{e!==1&&t.say(n,`is not 1, the only format there is`)},id:(e,n)=>{/^[a-z][a-z0-9-]*$/.test(String(e))||t.say(n,`is not like "corner-sofa"`)},name:tc,category:ls(ta),params:rc(nc),presets:H(ic),areas:rc((e,n)=>{fs({name:tc,kinds:H(ls(rs)),material:cs,fixed:ss},[`name`,`material`])(e,n,t),os(e)&&!e.fixed&&!(`kinds`in e)&&t.say(n,`lacks "kinds", and is not "fixed"`)}),placement:fs({backs:ss,clearance:fs(n)}),define:rc(vs),parts:vs},[`format`,`id`,`name`,`category`,`params`,`areas`,`parts`])(e,``,t);for(let n of[`W`,`D`,`H`]){let r=os(e.params)?e.params[n]:void 0;os(r)&&r.type===`length`||t.say(`params`,`lacks the length "${n}"`)}return t.issues}var sc={movable:`#0b7f99`,locked:`#3c4146`},cc={ink:sc.movable,paper:`#fafafa`,width:8},lc=e=>String(Math.round(e*10)/10),uc=e=>`${lc(e[0])} ${lc(e[1])}`;function dc(e,t=!1){let n=``,r=null;for(let[t,i,a,o]of e)(!r||Math.hypot(r[0]-t[0],r[1]-t[1])>.05)&&(n+=`M${uc(t)}`),n+=`C${uc(i)} ${uc(a)} ${uc(o)}`,r=o;return t?`${n}Z`:n}function fc(e,t={},n={}){let{ink:r,paper:i,width:a,tint:o=0}={...cc,...t};return e.map(e=>{let t=e.area&&n[e.area]?.color,s=e.fill?t&&o>0?function(e,t,n){let r=e=>[1,3,5].map(t=>Number.parseInt(e.slice(t,t+2),16)),[i,a]=[r(e),r(t)];return`#${i.map((e,t)=>Math.round(e+(a[t]-e)*n)).map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}(i,t,o):i:`none`,c=`stroke="${r}" stroke-width="${lc(a)}" stroke-linejoin="round" stroke-linecap="round"`+(e.dashed?` stroke-dasharray="${lc(a*5)} ${lc(a*3.5)}"`:``),l=dc(e.curves,e.closed);if(!e.drawn)return`<path d="${l}" fill="${s}" ${c}/>`;let u=e.curves.filter((t,n)=>e.drawn[n]);return(e.fill?`<path d="${l}" fill="${s}"/>`:``)+(u.length>0?`<path d="${dc(u)}" fill="none" ${c}/>`:``)}).join(``)}var pc={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},mc={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hc=1e3,gc=1001,_c=1002,vc=1003,yc=1004,bc=1005,xc=1006,Sc=1007,Cc=1008,wc=1009,Tc=1010,Ec=1011,el=1012,tl=1013,nl=1014,rl=1015,il=1016,al=1017,ol=1018,sl=1020,cl=35902,ll=35899,ul=1021,dl=1022,fl=1023,pl=1026,ml=1027,hl=1028,gl=1029,_l=1030,vl=1031,yl=1033,bl=33776,xl=33777,Sl=33778,Cl=33779,wl=35840,Tl=35841,El=35842,eu=35843,tu=36196,nu=37492,ru=37496,iu=37488,au=37489,ou=37490,su=37491,cu=37808,lu=37809,uu=37810,du=37811,fu=37812,pu=37813,mu=37814,hu=37815,gu=37816,_u=37817,vu=37818,yu=37819,bu=37820,xu=37821,Su=36492,Cu=36494,wu=36495,Tu=36283,Eu=36284,ed=36285,td=36286,nd=2300,rd=2301,id=2302,ad=2303,od=2400,sd=2401,cd=2402,ld=3200,ud=`srgb`,dd=`srgb-linear`,fd=`linear`,pd=`srgb`,md=7680,hd=35044,gd=2e3;function _d(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function vd(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function yd(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function bd(){let e=yd(`canvas`);return e.style.display=`block`,e}var xd={};function Sd(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Cd(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=Cd(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function W(...e){e=Cd(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function wd(...e){let t=e.join(` `);t in xd||(xd[t]=!0,U(...e))}function Td(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Ed={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ef=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tf=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nf=1234567,rf=Math.PI/180,af=180/Math.PI;function of(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tf[e&255]+tf[e>>8&255]+tf[e>>16&255]+tf[e>>24&255]+`-`+tf[t&255]+tf[t>>8&255]+`-`+tf[t>>16&15|64]+tf[t>>24&255]+`-`+tf[n&63|128]+tf[n>>8&255]+`-`+tf[n>>16&255]+tf[n>>24&255]+tf[r&255]+tf[r>>8&255]+tf[r>>16&255]+tf[r>>24&255]).toLowerCase()}function G(e,t,n){return Math.max(t,Math.min(n,e))}function sf(e,t){return(e%t+t)%t}function cf(e,t,n){return(1-n)*e+n*t}function lf(e){return 2**Math.floor(Math.log2(e))}function uf(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function df(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=uf(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ff(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=uf(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var pf={DEG2RAD:rf,RAD2DEG:af,generateUUID:of,clamp:G,euclideanModulo:sf,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:cf,damp:function(e,t,n,r){return cf(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(sf(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(nf=e);let t=nf+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*rf},radToDeg:function(e){return e*af},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:lf,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:U(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:ff,denormalize:df},K=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(G(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mf=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(G(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this.z=G(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this.z=G(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hf.copy(this).projectOnVector(e),this.sub(hf)}reflect(e){return this.sub(hf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(G(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hf=new q,gf=new mf,J=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return wd(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_f.makeScale(e,t)),this}rotate(e){return wd(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_f.makeRotation(-e)),this}translate(e,t){return wd(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_f.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_f=new J,vf=new J().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yf=new J().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Y=function(){let e={enabled:!0,workingColorSpace:dd,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=bf(e.r),e.g=bf(e.g),e.b=bf(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=xf(e.r),e.g=xf(e.g),e.b=xf(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?fd:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[dd]:{primaries:t,whitePoint:r,transfer:fd,toXYZ:vf,fromXYZ:yf,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ud},outputColorSpaceConfig:{drawingBufferColorSpace:ud}},[ud]:{primaries:t,whitePoint:r,transfer:pd,toXYZ:vf,fromXYZ:yf,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ud}}}),e}();function bf(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function xf(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Sf,Cf=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sf===void 0&&(Sf=yd(`canvas`)),Sf.width=e.width,Sf.height=e.height;let t=Sf.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Sf}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=yd(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=bf(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(bf(t[e]/255)*255):t[e]=bf(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},wf=0,Tf=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=of(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ef(r[t].image)):e.push(Ef(r[t]))}else e=Ef(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ef(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Cf.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var ep=0,tp=new q,np=class e extends ef{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=gc,i=gc,a=xc,o=Cc,s=fl,c=wc,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=of(),this.name=``,this.source=new Tf(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new J,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tp).x}get height(){return this.source.getSize(tp).y}get depth(){return this.source.getSize(tp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hc:e.x-=Math.floor(e.x);break;case gc:e.x=e.x<0?0:1;break;case _c:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case hc:e.y-=Math.floor(e.y);break;case gc:e.y=e.y<0?0:1;break;case _c:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};np.DEFAULT_IMAGE=null,np.DEFAULT_MAPPING=300,np.DEFAULT_ANISOTROPY=1;var rp=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=G(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this.z=G(this.z,e.z,t.z),this.w=G(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this.z=G(this.z,e,t),this.w=G(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ip=class extends ef{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xc,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rp(0,0,e,t),this.scissorTest=!1,this.viewport=new rp(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new np({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xc,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Tf(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ap=class extends ip{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},op=class extends np{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=vc,this.minFilter=vc,this.wrapR=gc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},sp=class extends np{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=vc,this.minFilter=vc,this.wrapR=gc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},cp=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/lp.setFromMatrixColumn(e,0).length(),i=1/lp.setFromMatrixColumn(e,1).length(),a=1/lp.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dp,e,fp)}lookAt(e,t,n){let r=this.elements;return hp.subVectors(e,t),hp.lengthSq()===0&&(hp.z=1),hp.normalize(),pp.crossVectors(n,hp),pp.lengthSq()===0&&(Math.abs(n.z)===1?hp.x+=1e-4:hp.z+=1e-4,hp.normalize(),pp.crossVectors(n,hp)),pp.normalize(),mp.crossVectors(hp,pp),r[0]=pp.x,r[4]=mp.x,r[8]=hp.x,r[1]=pp.y,r[5]=mp.y,r[9]=hp.y,r[2]=pp.z,r[6]=mp.z,r[10]=hp.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=lp.set(r[0],r[1],r[2]).length(),o=lp.set(r[4],r[5],r[6]).length(),s=lp.set(r[8],r[9],r[10]).length();i<0&&(a=-a),up.copy(this);let c=1/a,l=1/o,u=1/s;return up.elements[0]*=c,up.elements[1]*=c,up.elements[2]*=c,up.elements[4]*=l,up.elements[5]*=l,up.elements[6]*=l,up.elements[8]*=u,up.elements[9]*=u,up.elements[10]*=u,t.setFromRotationMatrix(up),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=gd,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=gd,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lp=new q,up=new cp,dp=new q(0,0,0),fp=new q(1,1,1),pp=new q,mp=new q,hp=new q,gp=new cp,_p=new mf,vp=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(G(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-G(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(G(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-G(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(G(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-G(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _p.setFromEuler(this),this.setFromQuaternion(_p,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vp.DEFAULT_ORDER=`XYZ`;var yp=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},bp=0,xp=new q,Sp=new mf,Cp=new cp,wp=new q,Tp=new q,Ep=new q,em=new mf,tm=new q(1,0,0),nm=new q(0,1,0),rm=new q(0,0,1),im={type:`added`},am={type:`removed`},om={type:`childadded`,child:null},sm={type:`childremoved`,child:null},cm=!0,lm=!0,um=class e extends ef{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=of(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new vp,r=new mf,i=new q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new cp},normalMatrix:{value:new J}}),this.matrix=new cp,this.matrixWorld=new cp,this.matrixAutoUpdate=cm,this.matrixWorldAutoUpdate=lm,this.matrixWorldNeedsUpdate=!1,this.layers=new yp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sp.setFromAxisAngle(e,t),this.quaternion.multiply(Sp),this}rotateOnWorldAxis(e,t){return Sp.setFromAxisAngle(e,t),this.quaternion.premultiply(Sp),this}rotateX(e){return this.rotateOnAxis(tm,e)}rotateY(e){return this.rotateOnAxis(nm,e)}rotateZ(e){return this.rotateOnAxis(rm,e)}translateOnAxis(e,t){return xp.copy(e).applyQuaternion(this.quaternion),this.position.add(xp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tm,e)}translateY(e){return this.translateOnAxis(nm,e)}translateZ(e){return this.translateOnAxis(rm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cp.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wp.copy(e):wp.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Tp.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cp.lookAt(Tp,wp,this.up):Cp.lookAt(wp,Tp,this.up),this.quaternion.setFromRotationMatrix(Cp),r&&(Cp.extractRotation(r.matrixWorld),Sp.setFromRotationMatrix(Cp),this.quaternion.premultiply(Sp.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(W(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(im),om.child=e,this.dispatchEvent(om),om.child=null):W(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(am),sm.child=e,this.dispatchEvent(sm),sm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cp.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cp.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cp),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(im),om.child=e,this.dispatchEvent(om),om.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tp,e,Ep),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tp,em,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wd(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),cm}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wd(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),cm=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wd(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),lm}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wd(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),lm=e}};um.DEFAULT_UP=new q(0,1,0);var dm=class extends um{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fm={type:`move`},pm=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dm,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dm,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dm,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fm)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dm;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mm={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},hm={h:0,s:0,l:0},gm={h:0,s:0,l:0};function _m(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var X=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ud){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Y.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Y.workingColorSpace){return this.r=e,this.g=t,this.b=n,Y.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Y.workingColorSpace){if(e=sf(e,1),t=G(t,0,1),n=G(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_m(i,r,e+1/3),this.g=_m(i,r,e),this.b=_m(i,r,e-1/3)}return Y.colorSpaceToWorking(this,r),this}setStyle(e,t=ud){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ud){let n=mm[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bf(e.r),this.g=bf(e.g),this.b=bf(e.b),this}copyLinearToSRGB(e){return this.r=xf(e.r),this.g=xf(e.g),this.b=xf(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ud){return Y.workingToColorSpace(vm.copy(this),e),Math.round(G(vm.r*255,0,255))*65536+Math.round(G(vm.g*255,0,255))*256+Math.round(G(vm.b*255,0,255))}getHexString(e=ud){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Y.workingColorSpace){Y.workingToColorSpace(vm.copy(this),t);let n=vm.r,r=vm.g,i=vm.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Y.workingColorSpace){return Y.workingToColorSpace(vm.copy(this),t),e.r=vm.r,e.g=vm.g,e.b=vm.b,e}getStyle(e=ud){Y.workingToColorSpace(vm.copy(this),e);let t=vm.r,n=vm.g,r=vm.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(hm),this.setHSL(hm.h+e,hm.s+t,hm.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hm),e.getHSL(gm),hm.s===0&&(hm.h=gm.h),gm.s===0&&(gm.h=hm.h);let n=cf(hm.h,gm.h,t),r=cf(hm.s,gm.s,t),i=cf(hm.l,gm.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vm=new X;X.NAMES=mm;var ym=class extends um{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vp,this.environmentIntensity=1,this.environmentRotation=new vp,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bm=new q,xm=new q,Sm=new q,Cm=new q,wm=new q,Tm=new q,Em=new q,eh=new q,th=new q,nh=new q,rh=new rp,ih=new rp,ah=new rp,oh=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),bm.subVectors(e,t),r.cross(bm);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){bm.subVectors(r,t),xm.subVectors(n,t),Sm.subVectors(e,t);let a=bm.dot(bm),o=bm.dot(xm),s=bm.dot(Sm),c=xm.dot(xm),l=xm.dot(Sm),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Cm)!==null&&Cm.x>=0&&Cm.y>=0&&Cm.x+Cm.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Cm)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Cm.x),s.addScaledVector(a,Cm.y),s.addScaledVector(o,Cm.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return rh.setScalar(0),ih.setScalar(0),ah.setScalar(0),rh.fromBufferAttribute(e,t),ih.fromBufferAttribute(e,n),ah.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(rh,i.x),a.addScaledVector(ih,i.y),a.addScaledVector(ah,i.z),a}static isFrontFacing(e,t,n,r){return bm.subVectors(n,t),xm.subVectors(e,t),bm.cross(xm).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bm.subVectors(this.c,this.b),xm.subVectors(this.a,this.b),bm.cross(xm).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;wm.subVectors(r,n),Tm.subVectors(i,n),eh.subVectors(e,n);let s=wm.dot(eh),c=Tm.dot(eh);if(s<=0&&c<=0)return t.copy(n);th.subVectors(e,r);let l=wm.dot(th),u=Tm.dot(th);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(wm,a);nh.subVectors(e,i);let f=wm.dot(nh),p=Tm.dot(nh);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Tm,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Em.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Em,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(wm,a).addScaledVector(Tm,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sh=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(lh.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(lh.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=lh.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,lh):lh.fromBufferAttribute(r,t),lh.applyMatrix4(e.matrixWorld),this.expandByPoint(lh);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),uh.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),uh.copy(e.boundingBox)),uh.applyMatrix4(e.matrixWorld),this.union(uh)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,lh),lh.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_h),vh.subVectors(this.max,_h),dh.subVectors(e.a,_h),fh.subVectors(e.b,_h),ph.subVectors(e.c,_h),!Sh(xh,dh,fh,ph,vh)))return!1;mh.subVectors(fh,dh),hh.subVectors(ph,fh),gh.subVectors(dh,ph);let t=[0,-mh.z,mh.y,0,-hh.z,hh.y,0,-gh.z,gh.y,mh.z,0,-mh.x,hh.z,0,-hh.x,gh.z,0,-gh.x,-mh.y,mh.x,0,-hh.y,hh.x,0,-gh.y,gh.x,0];return Sh(t,dh,fh,ph,vh)?(yh.crossVectors(mh,hh),t=[yh.x,yh.y,yh.z],Sh(t,dh,fh,ph,vh)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,lh).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(lh).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ch[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ch[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ch[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ch[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ch[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ch[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ch[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ch[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ch)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ch=[new q,new q,new q,new q,new q,new q,new q,new q],lh=new q,uh=new sh,dh=new q,fh=new q,ph=new q,mh=new q,hh=new q,gh=new q,_h=new q,vh=new q,yh=new q,bh=new q,xh=[1,0,0,0,1,0,0,0,1];function Sh(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){bh.fromArray(e,a);let o=i.x*Math.abs(bh.x)+i.y*Math.abs(bh.y)+i.z*Math.abs(bh.z),s=t.dot(bh),c=n.dot(bh),l=r.dot(bh);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ch=new q,wh=new K,Th=0,Eh=class extends ef{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Th++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=hd,this.updateRanges=[],this.gpuType=rl,this.version=0,this._normalizationScale=e===void 0?void 0:uf(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wh.fromBufferAttribute(this,t),wh.applyMatrix3(e),this.setXY(t,wh.x,wh.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ch.fromBufferAttribute(this,t),Ch.applyMatrix3(e),this.setXYZ(t,Ch.x,Ch.y,Ch.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ch.fromBufferAttribute(this,t),Ch.applyMatrix4(e),this.setXYZ(t,Ch.x,Ch.y,Ch.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ch.fromBufferAttribute(this,t),Ch.applyNormalMatrix(e),this.setXYZ(t,Ch.x,Ch.y,Ch.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ch.fromBufferAttribute(this,t),Ch.transformDirection(e),this.setXYZ(t,Ch.x,Ch.y,Ch.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?df(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ff(e,this.array):Math.round(e*t)}},eg=class extends Eh{constructor(e,t,n){super(new Uint16Array(e),t,n)}},tg=class extends Eh{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ng=class extends Eh{constructor(e,t,n){super(new Float32Array(e),t,n)}},rg=new sh,ig=new q,ag=new q,og=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?rg.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ig.subVectors(e,this.center);let t=ig.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ig,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ag.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ig.copy(e.center).add(ag)),this.expandByPoint(ig.copy(e.center).sub(ag))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sg=0,cg=new cp,lg=new um,ug=new q,dg=new sh,fg=new sh,pg=new q,mg=new q,hg=new q,gg=class e extends ef{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=of(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(_d(e)?tg:eg)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new J().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return cg.makeRotationFromQuaternion(e),this.applyMatrix4(cg),this}rotateX(e){return cg.makeRotationX(e),this.applyMatrix4(cg),this}rotateY(e){return cg.makeRotationY(e),this.applyMatrix4(cg),this}rotateZ(e){return cg.makeRotationZ(e),this.applyMatrix4(cg),this}translate(e,t,n){return cg.makeTranslation(e,t,n),this.applyMatrix4(cg),this}scale(e,t,n){return cg.makeScale(e,t,n),this.applyMatrix4(cg),this}lookAt(e){return lg.lookAt(e),lg.updateMatrix(),this.applyMatrix4(lg.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ug).negate(),this.translate(ug.x,ug.y,ug.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ng(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sh);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];dg.setFromBufferAttribute(n),this.morphTargetsRelative?(mg.addVectors(this.boundingBox.min,dg.min),hg.addVectors(this.boundingBox.max,dg.max),this.boundingBox.expandByPoint(mg),this.boundingBox.expandByPoint(hg)):(this.boundingBox.expandByPoint(dg.min),this.boundingBox.expandByPoint(dg.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&W(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new og);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(dg.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fg.setFromBufferAttribute(n),this.morphTargetsRelative?(mg.addVectors(dg.min,fg.min),hg.addVectors(dg.max,fg.max),dg.expandByPoint(mg),dg.expandByPoint(hg)):(dg.expandByPoint(fg.min),dg.expandByPoint(fg.max))}dg.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)pg.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(pg));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)pg.fromBufferAttribute(a,t),o&&(ug.fromBufferAttribute(e,t),pg.add(ug)),r=Math.max(r,n.distanceToSquared(pg))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&W(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){W(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Eh(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new K,p=new K,m=new K,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Eh(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pg.fromBufferAttribute(e,t),pg.normalize(),e.setXYZ(t,pg.x,pg.y,pg.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Eh(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_g=new q,vg=new q,yg=new J,bg=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_g.subVectors(n,t).cross(vg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(_g),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yg.getNormalMatrix(e),r=this.coplanarPoint(_g).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xg=0,Sg=class extends ef{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=of(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=md,this.stencilZFail=md,this.stencilZPass=md,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new X().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new bg().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new K().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Cg=new q,wg=new q,Tg=new q,Eg=new q,e_=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cg)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Cg.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cg.copy(this.origin).addScaledVector(this.direction,t),Cg.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){wg.copy(e).add(t).multiplyScalar(.5),Tg.copy(t).sub(e).normalize(),Eg.copy(this.origin).sub(wg);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Tg),o=Eg.dot(this.direction),s=-Eg.dot(Tg),c=Eg.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(wg).addScaledVector(Tg,d),f}intersectSphere(e,t){if(e.radius<0)return null;Cg.subVectors(e.center,this.origin);let n=Cg.dot(this.direction),r=Cg.dot(Cg)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Cg)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,le=ee-ne*M,ue=ce*se-le*oe,de=ie*le-ae*ce,fe=oe*ae-se*ie;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=re*(ue*D+de*A+fe*M);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},t_=class extends Sg{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new X(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vp,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},n_=new cp,r_=new e_,i_=new og,a_=new q,o_=new q,s_=new q,c_=new q,l_=new q,u_=new q,d_=new q,f_=new K,p_=new K,m_=new K,h_=new rp,g_=new rp,__=new q,v_=new q,y_=class extends um{constructor(e=new gg,t=new t_){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){g_.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(h_.fromBufferAttribute(a[e],t),o?g_.addScaledVector(h_,r):g_.addScaledVector(h_.sub(n),r))}n.add(g_)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),i_.copy(n.boundingSphere),i_.applyMatrix4(i),r_.copy(e.ray).recast(e.near),i_.containsPoint(r_.origin)===!1&&(r_.intersectSphere(i_,a_)===null||r_.origin.distanceToSquared(a_)>(e.far-e.near)**2)||(n_.copy(i).invert(),r_.copy(e.ray).applyMatrix4(n_),(n.boundingBox===null||r_.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,r_)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=x_(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=x_(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=x_(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=x_(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function b_(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;v_.copy(s),v_.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(v_);return c<n.near||c>n.far?null:{distance:c,point:v_.clone(),object:e}}function x_(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,o_),e.getVertexAttribute(`position`,c,s_),e.getVertexAttribute(`position`,l,c_);let u=b_(e,t,n,r,o_,s_,c_,__);if(u){let t=new q;oh.getBarycoord(__,o_,s_,c_,t),i&&(e.getVertexAttribute(`uv`,s,f_),e.getVertexAttribute(`uv`,c,p_),e.getVertexAttribute(`uv`,l,m_),u.uv=new K().addScaledVector(f_,t.x).addScaledVector(p_,t.y).addScaledVector(m_,t.z)),a&&(e.getVertexAttribute(`uv1`,s,f_),e.getVertexAttribute(`uv1`,c,p_),e.getVertexAttribute(`uv1`,l,m_),u.uv1=new K().addScaledVector(f_,t.x).addScaledVector(p_,t.y).addScaledVector(m_,t.z)),o&&(e.getVertexAttribute(`normal`,s,l_),e.getVertexAttribute(`normal`,c,u_),e.getVertexAttribute(`normal`,l,d_),u.normal=new q().addScaledVector(l_,t.x).addScaledVector(u_,t.y).addScaledVector(d_,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new q,materialIndex:0};oh.getNormal(o_,s_,c_,n.normal),u.face=n,u.barycoord=t}return u}var S_=class extends np{constructor(e=null,t=1,n=1,r,i,a,o,s,c=vc,l=vc,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},C_=class extends Eh{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},w_=new cp,T_=new cp,E_=[],e1=new sh,t1=new cp,n1=new y_,r1=new og,i1=class extends y_{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new C_(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,t1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sh),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,w_),e1.copy(e.boundingBox).applyMatrix4(w_),this.boundingBox.union(e1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new og),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,w_),r1.copy(e.boundingSphere).applyMatrix4(w_),this.boundingSphere.union(r1)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(n1.geometry=this.geometry,n1.material=this.material,n1.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),r1.copy(this.boundingSphere),r1.applyMatrix4(n),e.ray.intersectsSphere(r1)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,w_),T_.multiplyMatrices(n,w_),n1.matrixWorld=T_,n1.raycast(e,E_);for(let e=0,n=E_.length;e<n;e++){let n=E_[e];n.instanceId=i,n.object=this,t.push(n)}E_.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new C_(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new S_(new Float32Array(r*this.count),r,this.count,hl,rl));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},a1=new og,o1=new K(.5,.5),s1=new q,c1=class{constructor(e=new bg,t=new bg,n=new bg,r=new bg,i=new bg,a=new bg){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gd,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),a1.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),a1.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(a1)}intersectsSprite(e){return a1.center.set(0,0,0),a1.radius=.7071067811865476+o1.distanceTo(e.center),a1.applyMatrix4(e.matrixWorld),this.intersectsSphere(a1)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(s1.x=r.normal.x>0?e.max.x:e.min.x,s1.y=r.normal.y>0?e.max.y:e.min.y,s1.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(s1)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},l1=new cp,u1=class e{constructor(){this.coordinateSystem=gd,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];l1.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new c1),n[e].setFromProjectionMatrix(l1,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new c1),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},d1=class extends np{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},f1=class extends np{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},p1=class extends np{constructor(e,t,n=nl,r,i,a,o=vc,s=vc,c,l=pl,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},m1=class extends p1{constructor(e,t=nl,n=301,r,i,a=vc,o=vc,s,c=pl){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},h1=class extends np{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},g1=class e extends gg{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ng(c,3)),this.setAttribute(`normal`,new ng(l,3)),this.setAttribute(`uv`,new ng(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},_1=class e extends gg{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ng(p,3)),this.setAttribute(`normal`,new ng(m,3)),this.setAttribute(`uv`,new ng(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},v1=class extends Sg{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new X(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function y1(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(x1(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(x1(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function b1(e){let t={};for(let n=0;n<e.length;n++){let r=y1(e[n]);for(let e in r)t[e]=r[e]}return t}function x1(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function S1(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function C1(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Y.workingColorSpace}var w1={clone:y1,merge:b1},T1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,e0=class extends Sg{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T1,this.fragmentShader=E1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=y1(e.uniforms),this.uniformsGroups=S1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new X().setHex(r.value);break;case`v2`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new rp().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new cp().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},t0=class extends e0{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},n0=class extends Sg{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new X(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vp,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},r0=class extends n0{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new K(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new X(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new X(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new X(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return G(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return wd(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){wd(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},i0=class extends Sg{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new X(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vp,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},a0=class extends Sg{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},o0=class extends Sg{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function s0(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function c0(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var l0=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},u0=class extends l0{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:od,endingEnd:od}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case sd:i=e,o=2*t-n;break;case cd:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case sd:a=e,s=2*n-t;break;case cd:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},d0=class extends l0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},f0=class extends l0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},p0=class extends l0{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=g0(n,t,g,y,r);i[p]=m0(x,o,_,b,m)}return i}};function m0(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function h0(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function g0(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=m0(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=h0(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var _0=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=s0(t,this.TimeBufferType),this.values=s0(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:s0(e.times,Array),values:s0(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),c0(e.settings)&&(n.settings={inTangents:s0(e.settings.inTangents,Array),outTangents:s0(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new f0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new d0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new u0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new p0(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case nd:t=this.InterpolantFactoryMethodDiscrete;break;case rd:t=this.InterpolantFactoryMethodLinear;break;case id:t=this.InterpolantFactoryMethodSmooth;break;case ad:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nd;case this.InterpolantFactoryMethodLinear:return rd;case this.InterpolantFactoryMethodSmooth:return id;case this.InterpolantFactoryMethodBezier:return ad}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;c0(this.settings)&&(v0(this.settings.inTangents,e),v0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;c0(this.settings)&&(y0(this.settings.inTangents,e),y0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(W(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){W(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){W(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&vd(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){W(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===id,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,c0(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function v0(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function y0(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}_0.prototype.ValueTypeName=``,_0.prototype.TimeBufferType=Float32Array,_0.prototype.ValueBufferType=Float32Array,_0.prototype.DefaultInterpolation=rd;var b0=class extends _0{constructor(e,t,n){super(e,t,n)}};b0.prototype.ValueTypeName=`bool`,b0.prototype.ValueBufferType=Array,b0.prototype.DefaultInterpolation=nd,b0.prototype.InterpolantFactoryMethodLinear=void 0,b0.prototype.InterpolantFactoryMethodSmooth=void 0;var x0=class extends _0{constructor(e,t,n,r){super(e,t,n,r)}};x0.prototype.ValueTypeName=`color`;var S0=class extends _0{constructor(e,t,n,r){super(e,t,n,r)}};S0.prototype.ValueTypeName=`number`;var C0=class extends l0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mf.slerpFlat(i,0,a,c-o,a,c,s);return i}},w0=class extends _0{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new C0(this.times,this.values,this.getValueSize(),e)}};w0.prototype.ValueTypeName=`quaternion`,w0.prototype.InterpolantFactoryMethodSmooth=void 0;var T0=class extends _0{constructor(e,t,n){super(e,t,n)}};T0.prototype.ValueTypeName=`string`,T0.prototype.ValueBufferType=Array,T0.prototype.DefaultInterpolation=nd,T0.prototype.InterpolantFactoryMethodLinear=void 0,T0.prototype.InterpolantFactoryMethodSmooth=void 0;var E0=class extends _0{constructor(e,t,n,r){super(e,t,n,r)}};E0.prototype.ValueTypeName=`vector`;var ev=class extends um{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new X(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},tv=new cp,nv=new q,rv=new q,iv=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=wc,this.map=null,this.mapPass=null,this.matrix=new cp,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new c1,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new rp(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;nv.setFromMatrixPosition(e.matrixWorld),t.position.copy(nv),rv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){tv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(tv,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(tv)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},av=new q,ov=new mf,sv=new q,cv=class extends um{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new cp,this.projectionMatrix=new cp,this.projectionMatrixInverse=new cp,this.coordinateSystem=gd,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(av,ov,sv),sv.x===1&&sv.y===1&&sv.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(av,ov,sv.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(av,ov,sv),sv.x===1&&sv.y===1&&sv.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(av,ov,sv.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},lv=new q,uv=new K,dv=new K,fv=class extends cv{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=af*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return af*2*Math.atan(Math.tan(rf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){lv.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lv.x,lv.y).multiplyScalar(-e/lv.z),lv.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lv.x,lv.y).multiplyScalar(-e/lv.z)}getViewSize(e,t){return this.getViewBounds(e,uv,dv),t.subVectors(dv,uv)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rf*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pv=class extends iv{constructor(){super(new fv(90,1,.5,500)),this.isPointLightShadow=!0}},mv=class extends ev{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new pv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},hv=class extends cv{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gv=class extends iv{constructor(){super(new hv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_v=class extends ev{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(um.DEFAULT_UP),this.updateMatrix(),this.target=new um,this.shadow=new gv}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},vv=-90,yv=1,bv=class extends um{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fv(vv,yv,e,t);r.layers=this.layers,this.add(r);let i=new fv(vv,yv,e,t);i.layers=this.layers,this.add(i);let a=new fv(vv,yv,e,t);a.layers=this.layers,this.add(a);let o=new fv(vv,yv,e,t);o.layers=this.layers,this.add(o);let s=new fv(vv,yv,e,t);s.layers=this.layers,this.add(s);let c=new fv(vv,yv,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xv=class extends fv{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Sv=RegExp(`[\\[\\]\\.:\\/]`,`g`),Cv=`[^\\[\\]\\.:\\/]`,wv=`((?:WC+[\\/:])*)`.replace(`WC`,Cv),Tv=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Cv),Ev=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Cv),ey=RegExp(`^`+wv+`([^\\[\\]:\\/]+)?`+Tv+Ev+`$`),ty=[`material`,`materials`,`bones`,`map`],ny=[`__proto__`,`constructor`,`prototype`],ry=class{constructor(e,t,n){let r=n||iy.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},iy=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Sv,``)}static parseTrackName(e){let t=ey.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ty.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ny.includes(r)||ny.includes(n.objectIndex)||ny.includes(i)||ny.includes(a)){W(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){W(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){W(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){W(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){W(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){W(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){W(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){W(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};iy.Composite=ry,iy.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},iy.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},iy.prototype.GetterByBindingType=[iy.prototype._getValue_direct,iy.prototype._getValue_array,iy.prototype._getValue_arrayElement,iy.prototype._getValue_toArray],iy.prototype.SetterByBindingTypeAndVersioning=[[iy.prototype._setValue_direct,iy.prototype._setValue_direct_setNeedsUpdate,iy.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[iy.prototype._setValue_array,iy.prototype._setValue_array_setNeedsUpdate,iy.prototype._setValue_array_setMatrixWorldNeedsUpdate],[iy.prototype._setValue_arrayElement,iy.prototype._setValue_arrayElement_setNeedsUpdate,iy.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[iy.prototype._setValue_fromArray,iy.prototype._setValue_fromArray_setNeedsUpdate,iy.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ay=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=G(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(G(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var oy=class extends ef{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function sy(e,t,n,r){let i=cy(r);switch(n){case ul:return e*t;case hl:case gl:return e*t/i.components*i.byteLength;case _l:case vl:return e*t*2/i.components*i.byteLength;case dl:return e*t*3/i.components*i.byteLength;case fl:case yl:return e*t*4/i.components*i.byteLength;case bl:case xl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Sl:case Cl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Tl:case eu:return Math.max(e,16)*Math.max(t,8)/4;case wl:case El:return Math.max(e,8)*Math.max(t,8)/2;case tu:case nu:case iu:case au:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ru:case ou:case su:case cu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case lu:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case uu:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case du:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case fu:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case pu:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case mu:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case hu:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case gu:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _u:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case vu:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case yu:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case bu:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case xu:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Su:case Cu:case wu:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Tu:case Eu:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ed:case td:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function cy(e){switch(e){case wc:case Tc:return{byteLength:1,components:1};case el:case Ec:case il:return{byteLength:2,components:1};case al:case ol:return{byteLength:2,components:4};case nl:case tl:case rl:return{byteLength:4,components:1};case cl:case ll:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function ly(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function uy(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},dy=class extends ap{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new d1(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new g1(5,5,5),i=new e0({name:`CubemapFromEquirect`,uniforms:y1(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new y_(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=xc),new bv(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},fy=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new bv(1,10,null),this._boxMesh=new y_(new g1(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=gy(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hy(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gy(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hy(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function py(e,t,n){return new dy(e,{minFilter:Cc,generateMipmaps:t,type:il,colorSpace:dd,depthBuffer:n})}function my(e,t,n){return new e0({name:e,uniforms:t,vertexShader:Z.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function hy(e){return my(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function gy(e){return my(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _y=256,vy=256,yy=512,by=class{constructor(e){this._cubeMapGenerator=new fy(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(lf(6/i),16),_y),o=Math.min(2*a,vy),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=py(a,!1,!1),n.texture.minFilter=xc);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=xy());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(lf(n),vy),yy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=py(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function xy(){return my(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Q={common:{diffuse:{value:new X(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new J}},envmap:{envMap:{value:null},envMapRotation:{value:new J},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new J}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new J}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new J},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new J},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new J},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new J}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new J}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new J}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new X(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new X(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0},uvTransform:{value:new J}},sprite:{diffuse:{value:new X(0xffffff)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}}},Sy={basic:{uniforms:b1([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:b1([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new X(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:b1([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new X(0)},specular:{value:new X(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:b1([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new X(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:b1([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new X(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:b1([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:b1([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:b1([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:b1([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:b1([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:b1([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new J},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new J}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:b1([Q.common,Q.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:b1([Q.lights,Q.fog,{color:{value:new X(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};Sy.physical={uniforms:b1([Sy.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new J},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new J},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new J},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new J},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new J},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new J},sheen:{value:0},sheenColor:{value:new X(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new J},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new J},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new J},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new J},attenuationDistance:{value:0},attenuationColor:{value:new X(0)},specularColor:{value:new X(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new J},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new J},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new J}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var Cy={r:0,b:0,g:0},wy=new cp,Ty=new J;Ty.set(-1,0,0,0,1,0,0,0,1);function Ey(e,t,n,r,i,a){let o=new X(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new by(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(Cy,C1(e)),n.buffers.color.setClear(Cy.r,Cy.g,Cy.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new y_(new g1(1,1,1),new e0({name:`BackgroundCubeMaterial`,uniforms:y1(Sy.backgroundCube.uniforms),vertexShader:Sy.backgroundCube.vertexShader,fragmentShader:Sy.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wy.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ty),l.material.toneMapped=Y.getTransfer(i.colorSpace)!==pd,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new y_(new _1(2,2),new e0({name:`BackgroundMaterial`,uniforms:y1(Sy.background.uniforms),vertexShader:Sy.background.vertexShader,fragmentShader:Sy.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Y.getTransfer(i.colorSpace)!==pd,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function e2(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function t2(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function n2(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(U(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function r2(e){let t=this,n=null,r=0,i=!1,a=!1,o=new bg,s=new J,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var i2=256,a2=3,o2=20,s2=256,c2=16,l2=3,u2=new q,d2=new X,f2=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fy(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=u2}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(d2));let h=new bv(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(i2,lf(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?i2:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=py(e,!1,!1),n=Math.log2(e)-a2;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=py(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=p2(),this._integrationMaterial=m2());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/c2);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-l2)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(s2*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=h2());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function p2(){return my(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${s2}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function m2(){return my(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:c2}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function h2(){return my(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${o2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function g2(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new dy(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new f2(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new f2(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function _2(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&wd(`WebGLRenderer: `+e+` extension not supported.`),t}}}function v2(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?tg:eg)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function y2(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function b2(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}}}function x2(e,t,n){let r=new WeakMap,i=new rp;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new op(h,p,m,u);g.type=rl,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new K(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function S2(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var C2={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function w2(e,t,n,r,i,a){let o=new ap(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new gg;u.setAttribute(`position`,new ng([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ng([0,2,0,0,2,0],2));let d=new t0({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new y_(u,d),p=new hv(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ap(t,n,{type:il,depthBuffer:!1,stencilBuffer:!1}),c=new ap(t,n,{type:il,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new p1(t,n),a===!0&&(l.format=ml,l.type=sl)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Y.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=C2[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var T2=new np,E2=new p1(1,1),e4=new m1(1),t4=new op,n4=new sp,r4=new d1,i4=[],a4=[],o4=new Float32Array(16),s4=new Float32Array(9),c4=new Float32Array(4);function l4(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=i4[i];if(a===void 0&&(a=new Float32Array(i),i4[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function u4(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function d4(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function f4(e,t){let n=a4[t];n===void 0&&(n=new Int32Array(t),a4[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function p4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function m4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(u4(n,t))return;e.uniform2fv(this.addr,t),d4(n,t)}}function h4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(u4(n,t))return;e.uniform3fv(this.addr,t),d4(n,t)}}function g4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(u4(n,t))return;e.uniform4fv(this.addr,t),d4(n,t)}}function _4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(u4(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),d4(n,t)}else{if(u4(n,r))return;c4.set(r),e.uniformMatrix2fv(this.addr,!1,c4),d4(n,r)}}function v4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(u4(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),d4(n,t)}else{if(u4(n,r))return;s4.set(r),e.uniformMatrix3fv(this.addr,!1,s4),d4(n,r)}}function y4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(u4(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),d4(n,t)}else{if(u4(n,r))return;o4.set(r),e.uniformMatrix4fv(this.addr,!1,o4),d4(n,r)}}function b4(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function x4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(u4(n,t))return;e.uniform2iv(this.addr,t),d4(n,t)}}function S4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(u4(n,t))return;e.uniform3iv(this.addr,t),d4(n,t)}}function C4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(u4(n,t))return;e.uniform4iv(this.addr,t),d4(n,t)}}function w4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function T4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(u4(n,t))return;e.uniform2uiv(this.addr,t),d4(n,t)}}function E4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(u4(n,t))return;e.uniform3uiv(this.addr,t),d4(n,t)}}function e3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(u4(n,t))return;e.uniform4uiv(this.addr,t),d4(n,t)}}function t3(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function n3(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?t3(E2):T2,n.setTexture2D(t||a,i)}function r3(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||n4,i)}function i3(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?t3(e4):r4,n.setTextureCube(t||a,i)}function a3(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||t4,i)}function o3(e){switch(e){case 5126:return p4;case 35664:return m4;case 35665:return h4;case 35666:return g4;case 35674:return _4;case 35675:return v4;case 35676:return y4;case 5124:case 35670:return b4;case 35667:case 35671:return x4;case 35668:case 35672:return S4;case 35669:case 35673:return C4;case 5125:return w4;case 36294:return T4;case 36295:return E4;case 36296:return e3;case 35678:case 36198:case 36298:case 36306:case 35682:return n3;case 35679:case 36299:case 36307:return r3;case 35680:case 36300:case 36308:case 36293:return i3;case 36289:case 36303:case 36311:case 36292:return a3}}function s3(e,t){e.uniform1fv(this.addr,t)}function c3(e,t){let n=l4(t,this.size,2);e.uniform2fv(this.addr,n)}function l3(e,t){let n=l4(t,this.size,3);e.uniform3fv(this.addr,n)}function u3(e,t){let n=l4(t,this.size,4);e.uniform4fv(this.addr,n)}function d3(e,t){let n=l4(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function f3(e,t){let n=l4(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function p3(e,t){let n=l4(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function m3(e,t){e.uniform1iv(this.addr,t)}function h3(e,t){e.uniform2iv(this.addr,t)}function g3(e,t){e.uniform3iv(this.addr,t)}function _3(e,t){e.uniform4iv(this.addr,t)}function v3(e,t){e.uniform1uiv(this.addr,t)}function y3(e,t){e.uniform2uiv(this.addr,t)}function b3(e,t){e.uniform3uiv(this.addr,t)}function x3(e,t){e.uniform4uiv(this.addr,t)}function S3(e,t,n){let r=this.cache,i=t.length,a=f4(n,i),o;u4(r,a)||(e.uniform1iv(this.addr,a),d4(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?t3(E2):T2;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function C3(e,t,n){let r=this.cache,i=t.length,a=f4(n,i);u4(r,a)||(e.uniform1iv(this.addr,a),d4(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||n4,a[e])}function w3(e,t,n){let r=this.cache,i=t.length,a=f4(n,i),o;u4(r,a)||(e.uniform1iv(this.addr,a),d4(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?t3(e4):r4;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function T3(e,t,n){let r=this.cache,i=t.length,a=f4(n,i);u4(r,a)||(e.uniform1iv(this.addr,a),d4(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||t4,a[e])}function E3(e){switch(e){case 5126:return s3;case 35664:return c3;case 35665:return l3;case 35666:return u3;case 35674:return d3;case 35675:return f3;case 35676:return p3;case 5124:case 35670:return m3;case 35667:case 35671:return h3;case 35668:case 35672:return g3;case 35669:case 35673:return _3;case 5125:return v3;case 36294:return y3;case 36295:return b3;case 36296:return x3;case 35678:case 36198:case 36298:case 36306:case 35682:return S3;case 35679:case 36299:case 36307:return C3;case 35680:case 36300:case 36308:case 36293:return w3;case 36289:case 36303:case 36311:case 36292:return T3}}var e6=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=o3(t.type)}},t6=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E3(t.type)}},n6=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},r6=/(\w+)(\])?(\[|\.)?/g;function i6(e,t){e.seq.push(t),e.map[t.id]=t}function a6(e,t,n){let r=e.name,i=r.length;for(r6.lastIndex=0;;){let a=r6.exec(r),o=r6.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){i6(n,l===void 0?new e6(s,e,t):new t6(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new n6(s),i6(n,e)),n=e}}}var o6=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);a6(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function s6(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var c6=37297,l6=0;function u6(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var d6=new J;function f6(e){Y._getMatrix(d6,Y.workingColorSpace,e);let t=`mat3( ${d6.elements.map(e=>e.toFixed(4))} )`;switch(Y.getTransfer(e)){case fd:return[t,`LinearTransferOETF`];case pd:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function p6(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+u6(e.getShaderSource(t),r)}return i}var m6={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},h6=new q;function g6(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function _6(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function v6(e){return e!==``}function y6(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function b6(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var x6=/^[ \t]*#include +<([\w\d./]+)>/gm;function S6(e){return e.replace(x6,C6)}function C6(e,t){let n=Z[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return S6(n)}var w6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T6(e){return e.replace(w6,E6)}function E6(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function eb(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var tb={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},nb={302:`ENVMAP_MODE_REFRACTION`},rb={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ib(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return tb[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:nb[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:rb[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(v6).join(`
`),p=g6(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(v6).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(v6).join(`
`)).length>0&&(g+=`
`)):(h=[eb(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(v6).join(`
`),g=[eb(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=m6[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,function(e,t){let n=f6(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Y.getLuminanceCoefficients(h6),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${h6.x.toFixed(4)}, ${h6.y.toFixed(4)}, ${h6.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(v6).join(`
`)),o=S6(o),o=y6(o,n),o=b6(o,n),s=S6(s),s=y6(s,n),s=b6(s,n),o=T6(o),s=T6(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=s6(i,i.VERTEX_SHADER,v),x=s6(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=p6(i,b,`vertex`),n=p6(i,x,`fragment`);W(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new o6(i,m),w=_6(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,c6)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=l6++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ab=0,ob=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sb(e),t.set(e,n)),n}},sb=class{constructor(e){this.id=ab++,this.code=e,this.usedTimes=0}};function cb(e,t,n,r,i,a){let o=new yp,s=new ob,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Sy[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,N=ge&&!!i.diffuseRoughnessMap,Ee=ye&&!!i.iridescenceMap,et=ye&&!!i.iridescenceThicknessMap,tt=be&&!!i.sheenColorMap,P=be&&!!i.sheenRoughnessMap,nt=!!i.specularMap,F=!!i.specularColorMap,I=!!i.specularIntensityMap,L=xe&&!!i.transmissionMap,rt=xe&&!!i.thicknessMap,it=!!i.gradientMap,R=!!i.alphaMap,z=i.alphaTest>0,at=!!i.alphaHash,ot=!!i.extensions,st=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Y.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?ct.length-1:null,envMapSize:ae?ct[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:N,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:be,sheenColorMap:tt,sheenRoughnessMap:P,specularMap:nt,specularColorMap:F,specularIntensityMap:I,transmission:xe,transmissionMap:L,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:R,alphaTest:z,alphaHash:at,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:N&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:P&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:F&&p(i.specularColorMap.channel),specularIntensityMapUv:I&&p(i.specularIntensityMap.channel),transmissionMapUv:L&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:R&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||R),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&Y.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&Y.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Sy[t];n=w1.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ib(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function lb(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ub(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function db(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fb(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ub),r.length>1&&r.sort(t||db),i.length>1&&i.sort(t||db)}}}function pb(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new fb,e.set(t,[i])):n>=r.length?(i=new fb,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function mb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new X};break;case`SpotLight`:n={position:new q,direction:new q,color:new X,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new X,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new X,groundColor:new X};break;case`RectAreaLight`:n={color:new X,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function hb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var gb=0;function _b(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function vb(e){let t=new mb,n=hb(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new q,a=new cp,o=new cp;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(_b);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=gb++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function yb(e){let t=new vb(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function bb(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new yb(e),t.set(n,[a])):r>=i.length?(a=new yb(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var xb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Cb=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],wb=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Tb=new cp,Eb=new q,e8=new q;function t8(e,t,n){let r=new c1,i=new K,a=new K,o=new rp,s=new a0,c=new o0,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new e0({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:xb,fragmentShader:Sb}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new gg;m.setAttribute(`position`,new Eh(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new y_(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){U(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ap(i.x,i.y,{format:_l,type:il,minFilter:xc,magFilter:xc,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new p1(i.x,i.y,rl),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=pl,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=vc,d.map.depthTexture.magFilter=vc}else l.isPointLight?(d.map=new dy(i.x),d.map.depthTexture=new m1(i.x,nl)):(d.map=new ap(i.x,i.y),d.map.depthTexture=new p1(i.x,i.y,nl)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=pl,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=xc,d.map.depthTexture.magFilter=xc):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=vc,d.map.depthTexture.magFilter=vc);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Eb.setFromMatrixPosition(l.matrixWorld),e.position.copy(Eb),e8.copy(e.position),e8.add(Cb[t]),e.up.copy(wb[t]),e.lookAt(e8),e.updateMatrixWorld(),n.makeTranslation(-Eb.x,-Eb.y,-Eb.z),Tb.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Tb,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ap(i.x,i.y,{format:_l,type:il}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function n8(e,t){let n=new function(){let t=!1,n=new rp,r=null,i=new rp(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ed[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new rp().fromArray(ne),ae=new rp().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function r8(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new K,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):yd(`canvas`)}function v(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?fd:Y.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[hc]:e.REPEAT,[gc]:e.CLAMP_TO_EDGE,[_c]:e.MIRRORED_REPEAT},oe={[vc]:e.NEAREST,[yc]:e.NEAREST_MIPMAP_NEAREST,[bc]:e.NEAREST_MIPMAP_LINEAR,[xc]:e.LINEAR,[Sc]:e.LINEAR_MIPMAP_NEAREST,[Cc]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&wd(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=vc,s=s!==1003&&s!==1006&&a.mipmaps.length>0?yc:vc),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=le(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Y.getPrimaries(Y.workingColorSpace),r=o.colorSpace===``?null:Y.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=xe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ce(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===ml,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&de(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=sy(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=sy(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=Se(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=Se(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,o,s){if(o.image.length!==6)return;let c=le(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Y.getPrimaries(Y.workingColorSpace),r=o.colorSpace===``?null:Y.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ce(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===ml,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ye(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let u=c.__webglTexture,d=ye(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(i.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Y.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&be(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),he(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ce(c,a),me(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function i8(e,t){return{convert:function(n,r=``){let i,a=Y.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var a8=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o8=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,s8=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new h1(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new e0({vertexShader:a8,fragmentShader:o8,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new y_(new _1(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},c8=class extends ef{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new s8,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new K,C=null,w=null,T=new fv;T.viewport=new rp;let E=new fv;E.viewport=new rp;let D=[T,E],O=new xv,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new pm,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new pm,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new pm,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ml:pl,a=_.stencil?sl:nl);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ap(d.textureWidth,d.textureHeight,{format:fl,type:wc,depthTexture:new p1(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ap(f.framebufferWidth,f.framebufferHeight,{format:fl,type:wc,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=af*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let re=null,ie=new ly;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new fv,o.layers.enable(n),o.viewport=new rp,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new h1,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},l8=new cp,u8=new J;u8.set(-1,0,0,0,1,0,0,0,1);function d8(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(l8.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(u8),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,C1(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function f8(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var p8=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),m8=null;function h8(){return m8===null&&(m8=new S_(p8,16,16,_l,il),m8.name=`DFG_LUT`,m8.minFilter=xc,m8.magFilter=xc,m8.wrapS=gc,m8.wrapT=gc,m8.generateMipmaps=!1,m8.needsUpdate=!0),m8}var g8=class{constructor(e={}){let{canvas:t=bd(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=wc}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([yl,vl,gl]),g=new Set([wc,nl,el,sl,al,ol]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=ud;let j=0,ee=0,M=null,te=-1,ne=null,re=new rp,ie=new rp,ae=null,oe=new X(0),se=0,ce=t.width,le=t.height,ue=1,de=null,fe=null,pe=new rp(0,0,ce,le),me=new rp(0,0,ce,le),he=!1,ge=new c1,_e=new u1,ve=!1,ye=!1,be=new cp,xe=new q,Se=new rp,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Te(){return M===null?ue:1}let N=n;function Ee(e,n){return t.getContext(e,n)}let et,tt,P,nt,F,I,L,rt,it,R,z,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,yt,!1),t.addEventListener(`webglcontextrestored`,bt,!1),t.addEventListener(`webglcontextcreationerror`,xt,!1),N===null){let t=`webgl2`;if((N=Ee(t,e))===null)throw Ee(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}_t()}catch(e){throw t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),W(`WebGLRenderer: `+e.message),e}function _t(){et=new _2(N),et.init(),mt=new i8(N,et),tt=new n2(N,et,e,mt),P=new n8(N,et),tt.reversedDepthBuffer&&d&&P.buffers.depth.setReversed(!0),O=N.createFramebuffer(),k=N.createFramebuffer(),A=N.createFramebuffer(),nt=new b2(N),F=new lb,I=new r8(N,et,P,F,tt,mt,nt),L=new g2(T),rt=new uy(N),ht=new e2(N,rt),it=new v2(N,rt,nt,ht),R=new S2(N,it,rt,ht,nt),dt=new x2(N,tt,I),ct=new r2(F),z=new cb(T,L,et,tt,ht,ct),at=new d8(T,F),ot=new pb,st=new bb(et),ut=new Ey(T,L,P,R,p,s),lt=new t8(T,R,tt),gt=new f8(N,nt,tt,P),ft=new t2(N,et,nt),pt=new y2(N,et,nt),nt.programs=z.programs,T.capabilities=tt,T.extensions=et,T.properties=F,T.renderLists=ot,T.shadowMap=lt,T.state=P,T.info=nt}m!==1009&&(w=new w2(m,t.width,t.height,o,r,i));let vt=new c8(T,N);this.xr=vt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=et.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=et.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(e){e!==void 0&&e!==ue&&(ue=e,this.setSize(ce,le,!1))},this.getSize=function(e){return e.set(ce,le)},this.setSize=function(e,n,r=!0){vt.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,le=n,t.width=Math.floor(e*ue),t.height=Math.floor(n*ue),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*ue,le*ue).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,le=n,ue=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)W(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(pe)},this.setViewport=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),P.viewport(re.copy(pe).multiplyScalar(Te()).round())},this.getScissor=function(e){return e.copy(me)},this.setScissor=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),P.scissor(ie.copy(me).multiplyScalar(Te()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(e){P.setScissorTest(he=e)},this.setOpaqueSort=function(e){de=e},this.setTransparentSort=function(e){fe=e},this.getClearColor=function(e){return e.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=ut.getClearColor(),r=ut.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,N.clearBufferuiv(N.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,N.clearBufferiv(N.COLOR,0,v))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),w!==null&&w.dispose(),ut.dispose(),ot.dispose(),st.dispose(),I.dispose(),F.dispose(),L.dispose(),R.dispose(),it.dispose(),ht.dispose(),gt.dispose(),z.dispose(),vt.dispose(),vt.removeEventListener(`sessionstart`,Tt),vt.removeEventListener(`sessionend`,Et),en.stop()};function yt(e){e.preventDefault(),Sd(`WebGLRenderer: Context Lost.`),E=!0}function bt(){Sd(`WebGLRenderer: Context Restored.`),E=!1;let e=nt.autoReset,t=lt.enabled,n=lt.autoUpdate,r=lt.needsUpdate,i=lt.type;_t(),nt.autoReset=e,lt.enabled=t,lt.autoUpdate=n,lt.needsUpdate=r,lt.type=i}function xt(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function St(e){let t=e.target;t.removeEventListener(`dispose`,St),function(e){(function(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){z.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&z.releaseShaderCache(e)})(e),F.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ce);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=dn(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=it.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ht.setup(i,r,s,n,c);let h,g=ft;if(c!==null&&(h=rt.get(c),(g=pt).setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*Te()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*Te()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(et.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?rt.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ct(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ve===!0&&ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,sn(e,t,r),e.side=0,e.needsUpdate=!0,sn(e,t,r),e.side=2):sn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=st.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ye=this.localClippingEnabled,(ve=ct.init(this.clippingPlanes,ye))===!0&&ct.setGlobalState(this.clippingPlanes,t),D!==null&&lt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Ct(o,n,t,e),r.add(o)}else Ct(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}et.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let wt=null;function Tt(){en.stop()}function Et(){en.start()}let en=new ly;en.setAnimationLoop(function(e){wt&&wt(e)}),typeof self<`u`&&en.setContext(self),this.setAnimationLoop=function(e){wt=e,vt.setAnimationLoop(e),e===null?en.stop():en.start()},vt.addEventListener(`sessionstart`,Tt),vt.addEventListener(`sessionend`,Et),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=vt.enabled===!0&&vt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(t),t=vt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=st.get(e,C.length),x.init(t),x.state.textureUnits=I.getTextureUnits(),C.push(x),be.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?_e.setFromArrayCamera(t):ge.setFromProjectionMatrix(be,gd,t.reversedDepth),ye=this.localClippingEnabled,ve=ct.init(this.clippingPlanes,ye),b=ot.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&B(e,t,-1/0,T.sortObjects)}B(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(de,fe),(we=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1)&&ut.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ve===!0&&ct.beginShadows();let i=x.state.shadowsArray;if(lt.render(i,e,t),ve===!0&&ct.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)nn(n,r,e,i[t]);we&&ut.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];tn(b,e,n,n.viewport)}}else r.length>0&&nn(n,r,e,t),we&&ut.render(e),tn(b,e,t)}M!==null&&ee===0&&(I.updateMultisampleRenderTarget(M),I.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ht.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],I.setTextureUnits(x.state.textureUnits),ve===!0&&ct.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function B(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Se.setFromMatrixPosition(e.matrixWorld).applyMatrix4(be);let i=R.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Se.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=R.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Se.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Se.copy(e.boundingSphere.center)),Se.applyMatrix4(e.matrixWorld).applyMatrix4(be)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Se.z,s,t)}}else a.visible&&b.push(e,i,a,n,Se.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)B(i[e],t,n,r)}function tn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ve===!0&&ct.setGlobalState(T.clippingPlanes,n),r&&P.viewport(re.copy(r)),i.length>0&&rn(i,t,n),a.length>0&&rn(a,t,n),o.length>0&&rn(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function nn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=et.has(`EXT_color_buffer_half_float`)||et.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ap(1,1,{generateMipmaps:!0,type:e?il:wc,minFilter:Cc,samples:Math.max(4,tt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Y.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),we&&ut.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ve===!0&&ct.setGlobalState(T.clippingPlanes,r),rn(e,n,r),I.updateMultisampleRenderTarget(a),I.updateRenderTargetMipmap(a),et.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,an(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(I.updateMultisampleRenderTarget(a),I.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function rn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&an(o,t,n,s,l,c)}}function an(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function on(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function sn(e,t,n){t.isScene!==!0&&(t=Ce);let r=F.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=z.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=z.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=L.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,St),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return un(e,s),d}else s.uniforms=z.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=z.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ct.uniform),un(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=on(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function cn(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ln(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=o6.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function un(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function dn(e,t,n,r,i){t.isScene!==!0&&(t=Ce),I.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Y.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=L.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=F.get(r),b=x.state.lights;if(ve===!0&&(ye===!0||e!==ne)){let t=e===ne&&r.id===te;ct.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ct.numPlanes||v.numIntersection!==ct.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===on(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?cn(r,t,i,s,h):sn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(P.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(N,`projectionMatrix`,e.projectionMatrix),A.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(N,xe.setFromMatrixPosition(e.matrixWorld)),tt.logarithmicDepthBuffer&&A.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(N,`sunShadowMap`,b.state.sunShadowMap,I),b.state.directionalShadowMap.length>0&&A.setValue(N,`directionalShadowMap`,b.state.directionalShadowMap,I),b.state.spotShadowMap.length>0&&A.setValue(N,`spotShadowMap`,b.state.spotShadowMap,I),b.state.pointShadowMap.length>0&&A.setValue(N,`pointShadowMap`,b.state.pointShadowMap,I)),i.isSkinnedMesh){A.setOptional(N,i,`bindMatrix`),A.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(N,`boneTexture`,e.boneTexture,I))}i.isBatchedMesh&&(A.setOptional(N,i,`batchingTexture`),A.setValue(N,`batchingTexture`,i._matricesTexture,I),A.setOptional(N,i,`batchingIdTexture`),A.setValue(N,`batchingIdTexture`,i._indirectTexture,I),A.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(N,`batchingColorTexture`,i._colorsTexture,I));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&dt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=h8()),O){if(A.setValue(N,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&fn(j,k),a&&r.fog===!0&&at.refreshFogUniforms(j,a),at.refreshMaterialUniforms(j,r,ue,le,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}o6.upload(N,ln(v),j,I)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(o6.upload(N,ln(v),j,I),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(N,`center`,i.center),A.setValue(N,`modelViewMatrix`,i.modelViewMatrix),A.setValue(N,`normalMatrix`,i.normalMatrix),A.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];gt.update(n,w),gt.bind(n,w)}}return w}function fn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,P.viewport(re),P.scissor(ie),P.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)I.setupRenderTarget(e);else if(o.__hasExternalTextures)I.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);I.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&I.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(pe).multiplyScalar(ue).round(),ie.copy(me).multiplyScalar(ue).round(),ae=he;if(n!==0&&(r=O),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(re),P.scissor(ie),P.setScissorTest(ae),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=F.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}te=-1};function pn(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=tt.textureFormatReadable(e.format),t.__typeReadable=tt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=pn(o);if(u.__formatReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,mt.convert(c),mt.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=pn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,mt.convert(u),mt.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Td(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;I.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=mt.convert(t.format),_=mt.convert(t.type),v;t.isData3DTexture?(I.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(I.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(I.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,k),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&I.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?I.setTextureCube(e,0):e.isData3DTexture?I.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?I.setTexture2DArray(e,0):I.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,P.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return gd}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Y._getDrawingBufferColorSpace(e),t.unpackColorSpace=Y._getUnpackColorSpace()}},_8={type:`change`},v8={type:`start`},y8={type:`end`},b8=new e_,x8=new bg,S8=Math.cos(70*pf.DEG2RAD),C8=new q,w8=2*Math.PI,$={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},T8=1e-6,E8=class extends oy{constructor(e,t=null){super(e,t),this.state=$.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:pc.ROTATE,MIDDLE:pc.DOLLY,RIGHT:pc.PAN},this.touches={ONE:mc.ROTATE,TWO:mc.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=``,this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new mf,this._lastTargetPosition=new q,this._quat=new mf().setFromUnitVectors(e.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ay,this._sphericalDelta=new ay,this._scale=1,this._panOffset=new q,this._rotateStart=new K,this._rotateEnd=new K,this._rotateDelta=new K,this._panStart=new K,this._panEnd=new K,this._panDelta=new K,this._dollyStart=new K,this._dollyEnd=new K,this._dollyDelta=new K,this._dollyDirection=new q,this._mouse=new K,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=tx.bind(this),this._onPointerDown=ex.bind(this),this._onPointerUp=nx.bind(this),this._onContextMenu=lx.bind(this),this._onMouseWheel=ax.bind(this),this._onKeyDown=ox.bind(this),this._onTouchStart=sx.bind(this),this._onTouchMove=cx.bind(this),this._onMouseDown=rx.bind(this),this._onMouseMove=ix.bind(this),this._interceptControlDown=ux.bind(this),this._interceptControlUp=dx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=``}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=$.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this._cursorStyle===`grab`&&(this.domElement.style.cursor=``)}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(_8),this.update(),this.state=$.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;C8.copy(t).sub(this.target),C8.applyQuaternion(this._quat),this._spherical.setFromVector3(C8),this.autoRotate&&this.state===$.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=w8:n>Math.PI&&(n-=w8),r<-Math.PI?r+=w8:r>Math.PI&&(r-=w8),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(C8.setFromSpherical(this._spherical),C8.applyQuaternion(this._quatInverse),t.copy(this.target).add(C8),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=C8.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new q(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new q(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=C8.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(b8.origin.copy(this.object.position),b8.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(b8.direction))<S8?this.object.lookAt(this.target):(x8.setFromNormalAndCoplanarPoint(this.object.up,this.target),b8.intersectPlane(x8,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>T8||8*(1-this._lastQuaternion.dot(this.object.quaternion))>T8||this._lastTargetPosition.distanceToSquared(this.target)>T8?(this.dispatchEvent(_8),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?w8/60/60*this.autoRotateSpeed:w8/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){C8.setFromMatrixColumn(t,0),C8.multiplyScalar(-e),this._panOffset.add(C8)}_panUp(e,t){this.screenSpacePanning===!0?C8.setFromMatrixColumn(t,1):(C8.setFromMatrixColumn(t,0),C8.crossVectors(this.object.up,C8)),C8.multiplyScalar(e),this._panOffset.add(C8)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;C8.copy(r).sub(this.target);let i=C8.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(w8*this._rotateDelta.x/t.clientHeight),this._rotateUp(w8*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(w8*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-w8*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(w8*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-w8*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(w8*this._rotateDelta.x/t.clientHeight),this._rotateUp(w8*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new K,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ex(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function tx(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function nx(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(y8),this.state=$.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function rx(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case pc.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=$.DOLLY;break;case pc.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=$.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=$.ROTATE}break;case pc.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=$.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=$.PAN}break;default:this.state=$.NONE}this.state!==$.NONE&&this.dispatchEvent(v8)}function ix(e){switch(this.state){case $.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case $.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case $.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function ax(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===$.NONE&&(e.preventDefault(),this.dispatchEvent(v8),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(y8))}function ox(e){this.enabled!==!1&&this._handleKeyDown(e)}function sx(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case mc.ROTATE:if(this.enableRotate===!1){this.state=$.NONE;break}this._handleTouchStartRotate(e),this.state=$.TOUCH_ROTATE;break;case mc.PAN:if(this.enablePan===!1){this.state=$.NONE;break}this._handleTouchStartPan(e),this.state=$.TOUCH_PAN;break;default:this.state=$.NONE}break;case 2:switch(this.touches.TWO){case mc.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=$.TOUCH_DOLLY_PAN;break;case mc.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=$.TOUCH_DOLLY_ROTATE;break;default:this.state=$.NONE}break;default:this.state=$.NONE}this.state!==$.NONE&&this.dispatchEvent(v8)}function cx(e){switch(this._trackPointer(e),this.state){case $.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case $.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case $.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case $.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=$.NONE}}function lx(e){this.enabled!==!1&&e.preventDefault()}function ux(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function dx(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var fx=class extends ym{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new g1;e.deleteAttribute(`uv`);let t=new n0({side:1}),n=new n0,r=new mv(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new y_(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new i1(e,n,6),o=new um;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new y_(e,px(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new y_(e,px(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new y_(e,px(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new y_(e,px(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new y_(e,px(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new y_(e,px(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function px(e){return new i0({color:0,emissive:0xffffff,emissiveIntensity:e})}var mx=`varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,hx=class{count=0;renderer;one;sum;spare;paper;scene=new ym;camera=new hv(-1,1,1,-1,0,1);quad=new y_(new _1(2,2));add=new e0({uniforms:{sum:{value:null},one:{value:null},first:{value:1}},vertexShader:mx,fragmentShader:`uniform sampler2D sum, one; uniform float first; varying vec2 at;
      void main() { gl_FragColor = texture2D(one, at) + (1.0 - first) * texture2D(sum, at); }`,blending:0,depthTest:!1,toneMapped:!1});develop=new e0({uniforms:{sum:{value:null},count:{value:1},paper:{value:new q}},vertexShader:mx,fragmentShader:`uniform sampler2D sum; uniform float count; uniform vec3 paper; varying vec2 at;
      void main() {
        vec4 light = texture2D(sum, at) / count;
        gl_FragColor = vec4(light.rgb / max(light.a, 1e-4), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb = mix(paper, gl_FragColor.rgb, min(1.0, light.a));
      }`,blending:0,depthTest:!1});constructor(e,t){this.renderer=e,this.paper=t;let n=e=>new ap(1,1,{type:il,minFilter:vc,magFilter:vc,depthBuffer:e});[this.one,this.sum,this.spare]=[n(!0),n(!1),n(!1)],this.quad.frustumCulled=!1,this.scene.add(this.quad)}clear(){this.count=0;let{x:e,y:t}=this.renderer.getDrawingBufferSize(new K);for(let n of[this.one,this.sum,this.spare])n.setSize(e,t)}take(e,t){let{renderer:n}=this;n.setRenderTarget(this.one),n.setClearColor(0,0),n.render(e,t),this.add.uniforms.one.value=this.one.texture,this.add.uniforms.sum.value=this.sum.texture,this.add.uniforms.first.value=+(this.count===0),this.quad.material=this.add,n.setRenderTarget(this.spare),n.render(this.scene,this.camera),n.setRenderTarget(null),[this.sum,this.spare]=[this.spare,this.sum],this.count++}show(){let{uniforms:e}=this.develop;e.sum.value=this.sum.texture,e.count.value=Math.max(1,this.count);let[t,n,r]=this.paper.clone().convertLinearToSRGB().toArray();e.paper.value.set(t,n,r),this.quad.material=this.develop,this.renderer.render(this.scene,this.camera)}},gx=`
attribute vec4 foldAt;
attribute vec4 foldBy;
varying vec4 vFoldAt;
varying vec4 vFoldBy;
varying vec4 vFoldPlace;
#include <common>`,_x=`#include <begin_vertex>
vFoldAt = foldAt;
vFoldBy = foldBy;
vFoldPlace = vec4(position * 1000.0, 0.0);
#ifdef USE_INSTANCING
  // Two cushions of one shape are not wrinkled alike.
  vFoldPlace.w = fract(dot(instanceMatrix[3].xyz, vec3(3.17, 5.71, 7.93))) * 97.0;
#endif`,vx=`
varying vec4 vFoldAt;
varying vec4 vFoldBy;
varying vec4 vFoldPlace;

float foldHash(float n) { return fract(sin(n * 12.9898 + 4.1414) * 43758.5453); }
float foldHash(vec3 p) { return foldHash(dot(mod(p, 97.0), vec3(1.0, 57.0, 113.0))); }

/** Smooth noise along a line, from -1 to 1, that repeats after so many cells. */
float foldLine(float x, float period, float seed) {
  float i = floor(x);
  float f = x - i;
  f = f * f * (3.0 - 2.0 * f);
  return mix(foldHash(mod(i, period) + seed), foldHash(mod(i + 1.0, period) + seed), f) * 2.0 - 1.0;
}

float foldCloud(vec3 p) {
  vec3 i = floor(p);
  vec3 f = p - i;
  f = f * f * (3.0 - 2.0 * f);
  vec2 e = vec2(0.0, 1.0);
  return mix(
    mix(mix(foldHash(i), foldHash(i + e.yxx), f.x), mix(foldHash(i + e.xyx), foldHash(i + e.yyx), f.x), f.y),
    mix(mix(foldHash(i + e.xxy), foldHash(i + e.yxy), f.x), mix(foldHash(i + e.xyy), foldHash(i + e.yyy), f.x), f.y),
    f.z) * 2.0 - 1.0;
}

/** From -1 to 1: a broad roll beside a narrow valley, as cloth folds. */
float foldRoll(float n) { return 1.0 - 2.0 * pow(0.5 - 0.5 * n, 2.2); }

/** How many millimetres of cloth a pixel shows, and how much of the gathers there is to see. */
float foldPixel;
float foldClear;

float foldHeight(vec4 at, vec3 place) {
  float seed = vFoldPlace.w;
  vec3 p = place + seed * 31.0;
  // Gathers: across the seam, each of its own length, and none quite straight.
  float d = abs(at.y);
  float s = at.x + 0.5 * foldCloud(p / 45.0) * min(1.0, d / 30.0);
  float far = mix(16.0, 90.0, pow(0.5 + 0.5 * foldLine(s + 0.5, 32.0, seed + 17.0), 1.6));
  float gather = foldRoll(foldLine(s, 32.0, seed)) + 0.4 * foldLine(s * 2.0, 32.0, seed + 41.0);
  float h = foldClear * vFoldBy.x * gather * exp(-pow(d / far, 1.5));
  // Folds that run out from a tuft or a corner, wider as they go, and end before the next one's.
  float r = length(at.zw) / vFoldBy.z;
  // At a corner the gathers of its two edges would cross, so they give way.
  h *= smoothstep(0.35, 1.0, r);
  if (r < 1.0) {
    float turn = atan(at.w, at.z) / 6.2831853 + 0.5;
    turn += 0.035 * foldCloud(p / 70.0) * r;
    float fold = foldRoll(clamp(1.7 * foldLine(turn * 44.0, 44.0, seed + 11.0), -1.0, 1.0));
    float away = 0.62 + 0.38 * foldLine(turn * 22.0, 22.0, seed + 23.0);
    // Near the middle they are narrower than a pixel, and would be dots.
    float seen = smoothstep(1.5, 4.0, 0.14 * r * vFoldBy.z / foldPixel);
    h += seen * vFoldBy.y * fold * smoothstep(0.02, 0.4, r) * (1.0 - smoothstep(0.3, 1.0, r / away));
  }
  // The stuffing under it is not quite even.
  return h + vFoldBy.w * (foldCloud(p / 120.0) + 0.3 * foldCloud(p / 52.0));
}
#include <common>`,yx=`#include <normal_fragment_maps>
{
  // Its slope, from its height a pixel to the right and a pixel up.
  vec3 foldP = vFoldPlace.xyz;
  foldPixel = max(0.01, 0.7 * (length(dFdx(foldP)) + length(dFdy(foldP))));
  // Where they are pressed together, between two sides of a narrow cushion, there are none.
  float foldTight = (abs(dFdx(vFoldAt.x)) + abs(dFdy(vFoldAt.x))) / foldPixel * 28.0;
  foldClear = (1.0 - smoothstep(1.8, 3.5, foldTight)) * smoothstep(1.0, 3.0, 14.0 / foldPixel);
  float foldH = foldHeight(vFoldAt, foldP);
  vec2 foldD = 0.001 * vec2(
    foldHeight(vFoldAt + dFdx(vFoldAt), foldP + dFdx(foldP)) - foldH,
    foldHeight(vFoldAt + dFdy(vFoldAt), foldP + dFdy(foldP)) - foldH);
  vec3 foldX = dFdx(-vViewPosition);
  vec3 foldY = dFdy(-vViewPosition);
  vec3 foldR1 = cross(foldY, normal);
  vec3 foldR2 = cross(normal, foldX);
  float foldDet = dot(foldX, foldR1) * faceDirection;
  vec3 foldSlope = sign(foldDet) * (foldD.x * foldR1 + foldD.y * foldR2);
  normal = normalize(abs(foldDet) * normal - foldSlope);
  // Less light comes into a valley.
  diffuseColor.rgb *= 1.0 - 0.13 * smoothstep(0.5, -6.0, foldH);
}`;function bx(e){e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,gx).replace(`#include <begin_vertex>`,_x),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,vx).replace(`#include <normal_fragment_maps>`,yx)},e.customProgramCacheKey=()=>`wrinkled`}function xx({at:e,seam:t,hold:n,reach:r,slack:i}){let a=new Float32Array(e.length);for(let e=0;e<a.length;e+=4)a.set([t,n,r,i],e);return{foldAt:e,foldBy:a}}var Sx=512;function Cx(e){let t=e;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/2**32}var wx=e=>Math.sin(e*Math.PI*2);function Tx(e,t,n=t){let r=Cx(e),i=Array.from({length:t*n},r),a=(e,r)=>i[r%n*t+e%t],o=e=>e*e*(3-2*e);return(e,r)=>{let[i,s]=[(e%1+1)%1,(r%1+1)%1],[c,l]=[Math.floor(i*t),Math.floor(s*n)],[u,d]=[o(i*t-c),o(s*n-l)],f=a(c,l)*(1-u)+a(c+1,l)*u,p=a(c,l+1)*(1-u)+a(c+1,l+1)*u;return f*(1-d)+p*d}}var Ex=Tx(3,24,6),e5=Tx(5,34),t5=Tx(6,5),n5=Tx(8,4,2),r5=Tx(9,14,1),i5=Tx(10,120,3),a5=Tx(11,4),o5=Tx(12,6),s5={fabric:{tile:120,bump:.2,paint(e,t,n){let[r,i]=[Math.floor(e*50),Math.floor(t*50)],a=(r+i)%2==0?e*50-r:t*50-i;return .3+.25*Math.sin(a*Math.PI)+.09*Ex(e,t)+.08*n()}},velvet:{tile:400,bump:0,paint:(e,t,n)=>.44+.16*(t5(e,t)-.5)+.08*(n()-.5)},leather:{tile:90,bump:.12,paint:(e,t)=>.5+.22*(e5(e,t)-.5)+.07*(t5(e,t)-.5)},wood:{tile:420,bump:.04,paint(e,t){let n=e+.03*n5(e,t);return .5+.2*(r5(n,t)-.5)+.16*(i5(n,t)-.5)}},stone:{tile:900,bump:0,paint(e,t){let n=.7*a5(e,t)+.25*o5(e,t);return .56-.16*Math.max(0,1-Math.abs(wx(e+t+n))*7)-.06*o5(t,e)}},concrete:{tile:700,bump:.03,paint:(e,t,n)=>.5+.14*(o5(e,t)-.5)+.1*(e5(e,t)-.5)+.05*(n()-.5)}},c5={fabric:.45,velvet:.3,concrete:.7,wood:.9,leather:.5,stone:1};function l5(e){let t=s5[e];if(!t)return null;let n=Cx(7),[r,i]=[0,1].map(()=>{let e=document.createElement(`canvas`);return e.width=e.height=Sx,e}),a=[r,i].map(e=>e.getContext(`2d`)),o=a.map(e=>e.createImageData(Sx,Sx)),s=c5[e]??1;for(let e=0;e<Sx*Sx;e++){let[r,i]=[e%Sx/Sx,Math.floor(e/Sx)/Sx],a=t.paint(r,i,n);[Math.min(255,255*(.93+(a-.5)*s)),a*255].forEach((t,n)=>o[n].data.set([t,t,t,255],e*4))}a.forEach((e,t)=>e.putImageData(o[t],0,0));let c=(e,n)=>{let r=new f1(e);return r.wrapS=r.wrapT=hc,r.repeat.setScalar(1/t.tile),r.anisotropy=8,n&&(r.colorSpace=ud),r};return{map:c(r,!0),bump:c(i,!1)}}var u5=class{made=new Map;patterns=new Map;get(e,{shaded:t=!1,folded:n=!1}={}){let{kind:r,finish:i,color:a,roughness:o,metalness:s=0,opacity:c=1}=e,l=i??r,u=n&&(r===`fabric`||r===`leather`),d=[l,a,o,s,c,t,u].join(),f=this.made.get(d);if(!f){this.patterns.has(l)||this.patterns.set(l,l5(l));let e=this.patterns.get(l);f=new r0({color:a,roughness:o,metalness:s,vertexColors:t,...c<1?{transparent:!0,opacity:c}:{},...l===`velvet`?{sheen:1,sheenRoughness:.35,sheenColor:new X(a).lerp(new X(`#ffffff`),.35)}:{},...l===`metal`?{envMapIntensity:1.5}:{},...l===`fabric`?{sheen:.25,sheenRoughness:.6,sheenColor:new X(a)}:{},...e?{map:e.map,bumpMap:e.bump,bumpScale:s5[l].bump}:{}}),u&&bx(f),this.made.set(d,f)}return f}dispose(){for(let e of this.made.values())e.dispose();for(let e of this.patterns.values())e?.map.dispose(),e?.bump.dispose();this.made.clear(),this.patterns.clear()}};function d5(e){let t=(e,t)=>{let n=new Float32Array(e.length);for(let r=0;r<e.length;r+=3)n[r]=e[r]*t,n[r+1]=e[r+2]*t,n[r+2]=e[r+1]*t;return n},n=new Uint32Array(e.indices.length);for(let t=0;t<n.length;t+=3)n[t]=e.indices[t],n[t+1]=e.indices[t+2],n[t+2]=e.indices[t+1];let r=new gg;if(r.setAttribute(`position`,new Eh(t(e.positions,.001),3)),r.setAttribute(`normal`,new Eh(t(e.normals,1),3)),r.setAttribute(`uv`,new Eh(e.uvs,2)),e.shade){let t=Float32Array.from({length:e.shade.length*3},(t,n)=>e.shade[Math.floor(n/3)]);r.setAttribute(`color`,new Eh(t,3))}for(let[t,n]of Object.entries(e.folds?xx(e.folds):{}))r.setAttribute(t,new Eh(n,4));return r.setIndex(new Eh(n,1)),r}var f5=e=>new cp().set(e[0],e[2],e[1],e[3]/1e3,e[8],e[10],e[9],e[11]/1e3,e[4],e[6],e[5],e[7]/1e3,0,0,0,1),p5=new cp().makeScale(-1,1,1);function m5(e,t,n){let r=new dm,i=new Map,a=new Map,o=new Map;for(let t of e){o.has(t.mesh)||o.set(t.mesh,o.size);let e=f5(t.matrix),n=e.determinant()<0,r=`${o.get(t.mesh)}|${t.area}|${n}`,i=a.get(r)??{body:t,mirrored:n,places:[]};i.places.push(n?new cp().multiplyMatrices(p5,e):e),a.set(r,i)}for(let{body:e,mirrored:o,places:s}of a.values()){let a=i.get(e.mesh)??d5(e.mesh);i.set(e.mesh,a);let c=new i1(a,n.get(t[e.area],{shaded:e.mesh.shade!==void 0,folded:e.mesh.folds!==void 0}),s.length);s.forEach((e,t)=>c.setMatrixAt(t,e)),o&&(c.scale.x=-1),c.name=e.part,c.castShadow=c.receiveShadow=!0,r.add(c)}return r}function h5(e){e.traverse(e=>{e instanceof i1&&(e.geometry.dispose(),e.dispose())})}var g5={around:.5,up:.36},_5=.86,v5=96,y5=140,b5={alone:.75,withSky:.42};function x5(e,t){let[n,r]=[0,1/t];for(let i=e;i>0;i=Math.floor(i/t),r/=t)n+=i%t*r;return n}var S5=new q(-2.4,4.4,3.2).multiplyScalar(1.25),C5=class{renderer;scene=new ym;camera=new fv(26,1,.05,60);controls;shelf=new u5;sun=new _v(`#fffaf2`,1.7);sky=new _v(`#f4f7ff`,0);floor=new v1({opacity:.2});exposure;paper;waiting=0;soft=!1;canvas;model=null;box=new sh;constructor(e,t=`#f3f3f0`){this.canvas=e,this.renderer=new g8({canvas:e,antialias:!0,preserveDrawingBuffer:!0}),this.renderer.shadowMap.enabled=!0,this.renderer.toneMapping=7,this.renderer.toneMappingExposure=.8,this.paper=new X(t),this.exposure=new hx(this.renderer,this.paper);let n=new f2(this.renderer);this.scene.environment=n.fromScene(new fx,.04).texture,this.scene.environmentIntensity=b5.alone,n.dispose(),this.light(),this.controls=new E8(this.camera,e),this.controls.enableDamping=!1,this.controls.enablePan=!1,this.controls.maxPolarAngle=1.54,this.controls.addEventListener(`change`,()=>this.render()),new ResizeObserver(()=>this.resize()).observe(e)}light(){for(let[e,t]of[[this.sun,2048],[this.sky,1024]])e.castShadow=!0,e.shadow.mapSize.set(t,t),e.shadow.bias=-4e-4,e.shadow.normalBias=.003,this.scene.add(e,e.target);this.sun.shadow.radius=4,this.sky.shadow.radius=7,this.sky.visible=!1;let e=new y_(new _1(60,60),this.floor);e.rotation.x=-Math.PI/2,e.receiveShadow=!0,this.scene.add(e),this.aim()}aim(){let e=this.box.isEmpty()?3:this.box.getSize(new q).length()/2+.1;this.sun.position.copy(S5);for(let{shadow:t}of[this.sun,this.sky]){let{camera:n}=t;n.left=n.bottom=-e,n.right=n.top=e,n.near=.1,n.far=16,n.updateProjectionMatrix()}}show(e,t){let n=this.camera.position.clone().sub(this.controls.target),r=n.length();n.normalize();let i=this.model&&this.fit(n);this.model&&(this.scene.remove(this.model),h5(this.model)),this.model=m5(e,t,this.shelf),this.box=new sh().setFromObject(this.model);let a=this.box.getCenter(new q);this.model.position.set(-a.x,0,-a.z),this.scene.add(this.model),this.aim(),i?this.place(n,r*this.fit(n)/i):this.look(g5)}fit(e){let t=this.box.getSize(new q),n=new q(e.z,0,-e.x).normalize(),r=new q().crossVectors(e,n),i=Math.tan(pf.degToRad(this.camera.fov/2))*_5,a=i*this.camera.aspect,o=0;for(let s=0;s<8;s++){let c=new q(s&1?.5:-.5,s&2?.5:-.5,s&4?.5:-.5);c.multiply(t);let l=Math.max(Math.abs(c.dot(n))/a,Math.abs(c.dot(r))/i);o=Math.max(o,c.dot(e)+l)}return o}place(e,t,n){if(this.controls.target.set(0,(this.box.max.y-this.box.min.y)/2,0),n&&this.model){let{x:e,z:t}=this.model.position;this.controls.target.set(n[0]/1e3+e,n[2]/1e3,n[1]/1e3+t)}this.camera.position.copy(e).multiplyScalar(t).add(this.controls.target),this.controls.update(),this.render()}look({around:e,up:t,zoom:n=1,at:r}){let i=new q(Math.sin(e)*Math.cos(t),Math.sin(t),Math.cos(e)*Math.cos(t));this.place(i,this.fit(i)/n,r)}resize(){let{clientWidth:e,clientHeight:t}=this.canvas;e&&t&&(this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio)),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.render())}set softShadows(e){this.soft=e,this.render()}render(){this.renderer.setClearColor(this.paper,1),this.renderer.render(this.scene,this.camera),window.clearTimeout(this.waiting),this.soft&&(this.waiting=window.setTimeout(()=>this.refine(),y5))}refine(){this.exposure.clear();let e=performance.now(),t=()=>{this.sample(),this.exposure.count>=v5/4&&this.exposure.show();let{count:n}=this.exposure,r=(performance.now()-e)/n>250;n<v5&&!r&&(this.waiting=window.setTimeout(t,0))};t()}finish(e=v5){for(window.clearTimeout(this.waiting),this.exposure.clear();this.exposure.count<e;)this.sample();this.exposure.show()}sample(){let{sun:e,sky:t,scene:n,camera:r,floor:i}=this,a=this.exposure.count+1,[o,s,c,l]=[x5(a,2),x5(a,3),x5(a,5),x5(a,7)],[u,d]=[o*Math.PI*2,Math.sqrt(s*.96)];t.position.set(d*Math.cos(u),Math.sqrt(1-d*d),d*Math.sin(u)),t.position.multiplyScalar(7),e.position.set(S5.x+(c-.5)*1.6,S5.y,S5.z+(l-.5)*1.6),t.visible=!0,t.intensity=2.3,n.environmentIntensity=b5.withSky,i.opacity=.3;let{x:f,y:p}=this.renderer.getDrawingBufferSize(new K);r.setViewOffset(f,p,c-.5,l-.5,f,p),this.exposure.take(n,r),r.clearViewOffset(),t.visible=!1,e.position.copy(S5),n.environmentIntensity=b5.alone,i.opacity=.2}get cost(){let{triangles:e,calls:t}=this.renderer.info.render;return{triangles:e,calls:t}}},w5={"linen-sage":{name:{en:`Sage linen`,ru:`Лён, шалфей`},kind:`fabric`,color:`#a9b59c`,roughness:.95},"linen-oat":{name:{en:`Oat linen`,ru:`Лён, овсяный`},kind:`fabric`,color:`#d8cdb8`,roughness:.95},"cotton-white":{name:{en:`White cotton`,ru:`Белый хлопок`},kind:`fabric`,color:`#f1eee6`,roughness:.95},"cotton-grey":{name:{en:`Grey cotton`,ru:`Серый хлопок`},kind:`fabric`,color:`#8f9193`,roughness:.95},"wool-graphite":{name:{en:`Graphite wool`,ru:`Шерсть, графит`},kind:`fabric`,color:`#55585a`,roughness:.98},"wool-green":{name:{en:`Forest wool`,ru:`Шерсть, лесная`},kind:`fabric`,color:`#4f7a48`,roughness:.98},"wool-terracotta":{name:{en:`Terracotta wool`,ru:`Шерсть, терракота`},kind:`fabric`,color:`#a8654c`,roughness:.98},"chenille-cream":{name:{en:`Cream chenille`,ru:`Шенилл, кремовый`},kind:`fabric`,color:`#ece6da`,roughness:.97},"chenille-taupe":{name:{en:`Taupe chenille`,ru:`Шенилл, тауп`},kind:`fabric`,color:`#b8ada1`,roughness:.97},"boucle-grey":{name:{en:`Grey boucle`,ru:`Букле, серый`},kind:`fabric`,color:`#b4b1ac`,roughness:.98},"velvet-blue":{name:{en:`Night blue velvet`,ru:`Бархат, ночной синий`},kind:`fabric`,color:`#33496b`,roughness:.8,finish:`velvet`},"velvet-ochre":{name:{en:`Ochre velvet`,ru:`Бархат, охра`},kind:`fabric`,color:`#c08a35`,roughness:.8,finish:`velvet`},"velvet-blush":{name:{en:`Blush velvet`,ru:`Бархат, нежно-розовый`},kind:`fabric`,color:`#d2a9a7`,roughness:.8,finish:`velvet`},"velvet-rose":{name:{en:`Dusty rose velvet`,ru:`Бархат, пыльная роза`},kind:`fabric`,color:`#b98582`,roughness:.8,finish:`velvet`},"velvet-sand":{name:{en:`Sand velvet`,ru:`Бархат, песочный`},kind:`fabric`,color:`#c7b396`,roughness:.8,finish:`velvet`},"velvet-taupe":{name:{en:`Taupe velvet`,ru:`Бархат, тауп`},kind:`fabric`,color:`#998c86`,roughness:.8,finish:`velvet`},"velvet-graphite":{name:{en:`Graphite velvet`,ru:`Бархат, графит`},kind:`fabric`,color:`#55565b`,roughness:.8,finish:`velvet`},"leather-cognac":{name:{en:`Cognac leather`,ru:`Кожа, коньяк`},kind:`leather`,color:`#92573a`,roughness:.5},"leather-black":{name:{en:`Black leather`,ru:`Чёрная кожа`},kind:`leather`,color:`#2b2927`,roughness:.45},"leather-cream":{name:{en:`Cream leather`,ru:`Кремовая кожа`},kind:`leather`,color:`#ddd0ba`,roughness:.5},oak:{name:{en:`Oak`,ru:`Дуб`},kind:`wood`,color:`#c69c6d`,roughness:.6},walnut:{name:{en:`Walnut`,ru:`Орех`},kind:`wood`,color:`#7a5239`,roughness:.55},mahogany:{name:{en:`Mahogany`,ru:`Красное дерево`},kind:`wood`,color:`#5e3527`,roughness:.45},"ash-black":{name:{en:`Black ash`,ru:`Чёрный ясень`},kind:`wood`,color:`#33302d`,roughness:.6},"oak-grey":{name:{en:`Grey oak`,ru:`Серый дуб`},kind:`wood`,color:`#5d5a58`,roughness:.6},birch:{name:{en:`Birch`,ru:`Берёза`},kind:`wood`,color:`#e0c8a0`,roughness:.6},"paint-white":{name:{en:`White paint`,ru:`Белая краска`},kind:`paint`,color:`#efede7`,roughness:.5},"paint-graphite":{name:{en:`Graphite paint`,ru:`Краска, графит`},kind:`paint`,color:`#67656b`,roughness:.5},"paint-stone":{name:{en:`Stone paint`,ru:`Краска, серый камень`},kind:`paint`,color:`#97948d`,roughness:.5},"paint-sage":{name:{en:`Sage paint`,ru:`Краска, шалфей`},kind:`paint`,color:`#9fab93`,roughness:.5},"paint-blue":{name:{en:`Dusty blue paint`,ru:`Краска, пыльно-синяя`},kind:`paint`,color:`#5b7688`,roughness:.5},"paint-navy":{name:{en:`Navy paint`,ru:`Тёмно-синяя краска`},kind:`paint`,color:`#34435a`,roughness:.5},"enamel-white":{name:{en:`White enamel`,ru:`Белая эмаль`},kind:`paint`,color:`#eceae5`,roughness:.18},"lacquer-black":{name:{en:`Black lacquer`,ru:`Чёрный лак`},kind:`paint`,color:`#1f1e1d`,roughness:.12},terracotta:{name:{en:`Terracotta`,ru:`Терракота`},kind:`paint`,color:`#b0694c`,roughness:.9},mirror:{name:{en:`Mirror`,ru:`Зеркало`},kind:`plastic`,color:`#ccd8dd`,roughness:.08},chrome:{name:{en:`Chrome`,ru:`Хром`},kind:`metal`,color:`#dde1e3`,roughness:.22,metalness:.55},steel:{name:{en:`Brushed steel`,ru:`Шлифованная сталь`},kind:`metal`,color:`#b9bcbd`,roughness:.35,metalness:1},"steel-black":{name:{en:`Black steel`,ru:`Чёрная сталь`},kind:`metal`,color:`#3a3c3d`,roughness:.45,metalness:.6},brass:{name:{en:`Brass`,ru:`Латунь`},kind:`metal`,color:`#c9a45c`,roughness:.3,metalness:1},"glass-black":{name:{en:`Black glass`,ru:`Чёрное стекло`},kind:`plastic`,color:`#17191b`,roughness:.08},"plastic-black":{name:{en:`Black plastic`,ru:`Чёрный пластик`},kind:`plastic`,color:`#36393b`,roughness:.55},"plastic-white":{name:{en:`White plastic`,ru:`Белый пластик`},kind:`plastic`,color:`#eeeeea`,roughness:.45},"marble-white":{name:{en:`White marble`,ru:`Белый мрамор`},kind:`stone`,color:`#e9e7e2`,roughness:.25},concrete:{name:{en:`Concrete`,ru:`Бетон`},kind:`stone`,color:`#a7a39b`,roughness:.85,finish:`concrete`},leaf:{name:{en:`Leaves`,ru:`Листва`},kind:`plastic`,color:`#567a45`,roughness:.75},soil:{name:{en:`Soil`,ru:`Земля`},kind:`plastic`,color:`#4b3b30`,roughness:1},"glass-clear":{name:{en:`Clear glass`,ru:`Прозрачное стекло`},kind:`glass`,color:`#dfeae6`,roughness:.05,opacity:.3}},T5=e=>String(Math.round(e)/10);function E5(e,t,n,r){let[i,a]=e,[o,s]=n?[i,a+t]:[i+t,a],c=4*r,l=(e,t)=>`M${e-c} ${t+c}L${e+c} ${t-c}`,[u,d]=[(i+o)/2,(a+s)/2];return`<path d="M${i} ${a}L${o} ${s}${l(i,a)}${l(o,s)}" stroke="#666" stroke-width="${r*.8}" fill="none"/><text x="${u}" y="${d}" dy="${-4*r}" font-size="${12*r}" text-anchor="middle" fill="#333"${n?` transform="rotate(-90 ${u} ${d})"`:``}>${T5(t)}</text>`}function e7(e,t,{pixels:[n,r],room:i,materials:a={},tint:o=0,locked:s=!1}){let[c,l]=[Number(t.W),Number(t.D)],u=Math.max(i[0]/(n-64),i[1]/(r-64)),[d,f]=[n*u,r*u],[p,m]=[(d-c)/2+8*u,(f-l)/2+8*u],h=Array.from({length:Math.ceil(d/100)+1},(e,t)=>`M${t*100} 0V${f}`).concat(Array.from({length:Math.ceil(f/100)+1},(e,t)=>`M0 ${t*100}H${d}`)),g=fc(ns(e,t),{ink:sc[s?`locked`:`movable`],width:1.5*u,tint:o},a);return{viewBox:`0 0 ${d} ${f}`,content:`<path d="${h.join(``)}" stroke="#e6e8e3" stroke-width="${u*.7}"/><g transform="translate(${p} ${m})">${g}</g>`+E5([p,m-12*u],c,!1,u)+E5([p-12*u,m],l,!0,u)}}var t7=w5,n7=Object.values(Object.assign({"../pieces/apothecary-chest.json":e,"../pieces/arc-lamp.json":t,"../pieces/baby-cot.json":n,"../pieces/bed.json":r,"../pieces/block-bed.json":i,"../pieces/bunk-bed.json":a,"../pieces/chaise-sofa.json":o,"../pieces/chesterfield.json":s,"../pieces/chevron-coffee-table.json":c,"../pieces/classic-settee.json":l,"../pieces/corner-sofa.json":u,"../pieces/cube-shelf.json":d,"../pieces/dining-armchair.json":f,"../pieces/drawer-shelf.json":p,"../pieces/electric-cooker.json":m,"../pieces/extending-table.json":h,"../pieces/fluted-table.json":g,"../pieces/folding-screen.json":_,"../pieces/folding-stool.json":v,"../pieces/freestanding-bath.json":y,"../pieces/fridge.json":b,"../pieces/garden-chair.json":x,"../pieces/hall-bench.json":S,"../pieces/kids-corner-bed.json":C,"../pieces/kitchen-island.json":w,"../pieces/kitchen-run.json":T,"../pieces/leather-ottoman.json":E,"../pieces/loft-table.json":D,"../pieces/low-sofa.json":O,"../pieces/metal-bar-stool.json":k,"../pieces/modular-sofa.json":A,"../pieces/nesting-tables.json":j,"../pieces/oak-bed.json":ee,"../pieces/office-chair.json":M,"../pieces/office-desk.json":te,"../pieces/painted-nightstand.json":ne,"../pieces/pedestal-table.json":re,"../pieces/potted-plant.json":ie,"../pieces/ribbed-sideboard.json":ae,"../pieces/ribbon-coffee-table.json":oe,"../pieces/rocking-chair.json":se,"../pieces/round-back-chair.json":ce,"../pieces/rounded-bed.json":le,"../pieces/rug.json":ue,"../pieces/school-desk.json":de,"../pieces/shelf-side-table.json":fe,"../pieces/shower.json":pe,"../pieces/sideboard.json":me,"../pieces/slatted-tv-stand.json":he,"../pieces/sofa.json":ge,"../pieces/standing-mirror.json":_e,"../pieces/steel-rack.json":ve,"../pieces/swivel-lounge-chair.json":ye,"../pieces/tall-side-table.json":be,"../pieces/television.json":xe,"../pieces/toilet.json":Se,"../pieces/tripod-lamp.json":Ce,"../pieces/tub-chair.json":we,"../pieces/tufted-dining-chair.json":Te,"../pieces/tv-cabinet.json":N,"../pieces/tv-dresser.json":Ee,"../pieces/upright-piano.json":et,"../pieces/wardrobe.json":tt,"../pieces/washbasin-vanity.json":P,"../pieces/washing-machine.json":nt,"../pieces/wooden-lounge-chair.json":F})).map(function(e){let t=oc(e);if(t.length>0)throw Error(t.map(e=>`${e.at}: ${e.message}`).join(`
`));return e}),r7=e=>document.querySelector(e),i7=r7(`#plan`),a7=r7(`#controls`),o7=r7(`#locked`),s7=new C5(r7(`#model`)),c7=new Map,l7=n7[0],u7=!0,d7=()=>{let e=c7.get(l7.id)??{params:pi(l7),picks:{}};return c7.set(l7.id,e),e},f7={W:`Width`,D:`Depth`,H:`Height`},p7=e=>{let t=document.createElement(`template`);return t.innerHTML=e.trim(),t.content.firstElementChild};function m7(){let{params:e,picks:t}=d7(),n=is(l7,t7,t),r=e=>l7.params[e].max,{clientWidth:i,clientHeight:a}=i7.parentElement,o=e7(l7,e,{pixels:[i,a],room:[r(`W`),r(`D`)],materials:n,tint:u7?.45:0,locked:o7.checked});i7.setAttribute(`viewBox`,o.viewBox),i7.innerHTML=o.content,s7.show(To(l7,e),n)}function h7(e,t){let{params:n}=d7(),r=t.label?.en??f7[e]??e;if(t.type===`toggle`){let t=p7(`<label><span>${r}</span><input type="checkbox"></label>`),i=t.querySelector(`input`);return i.checked=n[e]===!0,i.oninput=()=>{n[e]=i.checked,m7()},t}if(t.type===`choice`){let i=p7(`<label><span>${r}</span><select></select></label>`),a=i.querySelector(`select`);return a.append(...t.values.map(t=>new Option(t,t,!1,t===n[e]))),a.oninput=()=>{n[e]=a.value,m7()},i}let{min:i,max:a,step:o=t.type===`count`?1:10}=t,s=e=>t.type===`length`?`${Number(e)/10} cm`:String(e),c=p7(`<label><span>${r}</span><input type="range" min="${i}" max="${a}" step="${o}"><output></output></label>`),[l,u]=[c.querySelector(`input`),c.querySelector(`output`)];return l.value=String(n[e]),i===a&&(l.style.visibility=`hidden`),u.textContent=s(n[e]),l.oninput=()=>{n[e]=Number(l.value),u.textContent=s(n[e]),m7()},c}function g7(e){let{picks:t}=d7(),n=l7.areas[e],r=p7(`<fieldset><legend>${n.name.en}: <b></b></legend><div class="swatches"></div></fieldset>`),i=r.querySelector(`.swatches`),a=p7(`<label class="own" title="A colour of your own"><input type="color"></label>`),o=()=>{let o=t[e],s=is(l7,t7,t)[e],c=typeof o==`object`?o.material:o??n.material;r.querySelector(`b`).textContent=s.name.en+(typeof o==`object`?`, own colour`:``),i.querySelectorAll(`button`).forEach(e=>{e.setAttribute(`aria-pressed`,String(e.value===c))}),a.querySelector(`input`).value=s.color};for(let n of as(l7,e,t7)){let{name:r,color:a,kind:s}=t7[n],c=p7(`<button type="button" value="${n}" class="${s}" title="${r.en}" aria-label="${r.en}" style="background-color:${a}"></button>`);c.onclick=()=>{t[e]=n,o(),m7()},i.append(c)}return a.oninput=()=>{let r=t[e],i=typeof r==`object`?r.material:r??n.material;t[e]={material:i,color:a.querySelector(`input`).value},o(),m7()},i.append(a),o(),r}function _7(){if(!l7.presets?.length)return null;let e=p7(`<div class="presets"></div>`);for(let t of l7.presets){let n={...pi(l7),...t},r=p7(`<button type="button">${Number(n.W)/10} × ${Number(n.D)/10}</button>`);r.onclick=()=>{Object.assign(d7().params,t),v7(l7)},e.append(r)}return e}function v7(e){let t=e!==l7;l7=e;for(let e of document.querySelectorAll(`#pieces button`))e.setAttribute(`aria-current`,String(e.value===l7.id));let n=p7(`<div class="group"><h2>Size</h2></div>`);n.append(...[_7()??[]].flat(),...Object.entries(l7.params).map(([e,t])=>h7(e,t)));let r=p7(`<div class="group"><h2>Materials</h2></div>`);r.append(...Object.keys(l7.areas).filter(e=>!l7.areas[e].fixed).map(g7));let i=p7(`<label class="tint"><input type="checkbox"> Tint the plan with them</label>`),a=i.querySelector(`input`);a.checked=u7,a.oninput=()=>{u7=a.checked,m7()},r.append(i),a7.replaceChildren(n,r),m7(),t&&s7.look(g5),function(e){try{history.replaceState(null,``,`#${e}`)}catch{}}(l7.id)}function y7(e){let{W:t,D:n}=pi(e),r=Math.max(t,n*1.4)*1.08;return`<svg viewBox="${(t-r)/2} ${(n-r/1.4)/2} ${r} ${r/1.4}" aria-hidden="true">${fc(ns(e),{width:r/95,paper:`#ffffff`})}</svg>`}for(let e of ta){let t=n7.filter(t=>t.category===e);if(t.length!==0){r7(`#pieces`).append(p7(`<h2>${e} <small>${t.length}</small></h2>`));for(let e of t){let t=p7(`<button type="button" value="${e.id}">${y7(e)}<span>${e.name.en}</span></button>`);t.onclick=()=>v7(e),r7(`#pieces`).append(t)}}}o7.oninput=m7;var b7=r7(`#soft`);b7.oninput=()=>{s7.softShadows=b7.checked},s7.softShadows=b7.checked,a7.onsubmit=e=>e.preventDefault(),new ResizeObserver(m7).observe(i7.parentElement),v7(n7.find(e=>`#${e.id}`===location.hash)??n7.find(e=>e.id===`sofa`)??l7),s7.resize(),s7.look(g5);