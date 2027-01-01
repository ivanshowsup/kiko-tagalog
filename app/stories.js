// Short scenes that reuse words from the lessons. Turns have the same shape as a lesson's talk.
const STORIES=[
{id:'story-lola',name:'A Visit to Lola',icon:'🏡',who:'👵',uses:['greet','family','food','feelings'],talk:[
  {say:'Tok, tok! Sino iyan?',en:'Knock, knock! Who is there?',choices:[['Ako po, Lola!','It is me, Grandma!','Ay, ang apo ko!','Oh, my grandchild!']]},
  {say:'Pasok ka, apo!',en:'Come in, my grandchild!',choices:[['Mano po, Lola.','Your hand, Grandma. (a sign of respect)','Ang galang ng apo ko!','My grandchild is so polite!']]},
  {say:'Kumusta ka?',en:'How are you?',choices:[['Mabuti po.','I am fine.','Mabuti naman!','That is good!'],['Pagod po ako.','I am tired.','Umupo ka muna.','Sit down for a while.']]},
  {say:'Gutom ka na ba?',en:'Are you hungry?',choices:[['Opo, gutom na po ako.','Yes, I am hungry.','Kain tayo ng mangga!','Let us eat mangoes!'],['Busog pa po ako.','I am still full.','Sige, mamaya na.','Okay, later.']]},
  {say:'Uuwi ka na? Ingat ka!',en:'Going home now? Take care!',choices:[['Paalam po, Lola!','Goodbye, Grandma!','Paalam, apo! Mahal kita.','Goodbye! I love you.']]}]},
{id:'story-market',name:'At the Market',icon:'🧺',who:'👩',uses:['greet','numbers','food','colors'],talk:[
  {say:'Magandang umaga! Ano ang bibilhin mo?',en:'Good morning! What will you buy?',choices:[['Mangga po.','Mangoes.','Matamis ang mangga ko!','My mangoes are sweet!'],['Saging po.','Bananas.','Sariwa ang saging!','The bananas are fresh!']]},
  {say:'Ilan ang gusto mo?',en:'How many do you want?',choices:[['Dalawa po.','Two.','Heto, dalawa.','Here are two.'],['Tatlo po.','Three.','Heto, tatlo.','Here are three.']]},
  {say:'Anong kulay ang hinog na mangga?',en:'What color is a ripe mango?',choices:[['Dilaw po.','Yellow.','Tama! Dilaw ang hinog.','Right! Ripe ones are yellow.']]},
  {say:'Heto ang mga prutas mo.',en:'Here is your fruit.',choices:[['Salamat po!','Thank you!','Walang anuman!','You are welcome!']]}]},
{id:'story-school',name:'Off to School',icon:'🎒',who:'👩',uses:['clothes','weather','school','travel'],talk:[
  {say:'Gising na! Umaga na.',en:'Wake up! It is morning.',choices:[['Magandang umaga po, Nanay.','Good morning, Mother.','Magandang umaga, anak!','Good morning, my child!']]},
  {say:'Umuulan. Ano ang isusuot mo?',en:'It is raining. What will you wear?',choices:[['Dyaket po.','A jacket.','Magaling! Hindi ka giginawin.','Good! You will not get cold.']]},
  {say:'Ano ang ilalagay mo sa bag?',en:'What will you put in your bag?',choices:[['Libro po.','A book.','Pati ang lapis mo!','Your pencil too!'],['Lapis po.','A pencil.','Pati ang libro mo!','Your book too!']]},
  {say:'Paano ka pupunta sa paaralan?',en:'How will you get to school?',choices:[['Sasakay po ako ng dyip.','I will ride a jeepney.','Sige, ingat sa biyahe!','Okay, have a safe ride!'],['Maglalakad po ako.','I will walk.','Magdala ka ng payong!','Bring an umbrella!']]},
  {say:'Paalam, anak!',en:'Goodbye, my child!',choices:[['Paalam po!','Goodbye!','Mag-aral nang mabuti!','Study well!']]}]},
{id:'story-play',name:'Playtime',icon:'🪁',who:'🧒',uses:['animals','actions','food'],talk:[
  {say:'Uy! Gusto mo bang maglaro?',en:'Hey! Do you want to play?',choices:[['Oo, tara!','Yes, let us go! (no "po" with friends)','Yehey! Tara na!','Yay! Come on!']]},
  {say:'Tingnan mo, o! Anong hayop iyon?',en:'Look! 🐸 What animal is that?',choices:[['Palaka!','A frog!','Oo! Tumatalon ang palaka.','Yes! Frogs jump.']]},
  {say:'Nauuhaw ako. Ikaw?',en:'I am thirsty. And you?',choices:[['Ako rin!','Me too!','Tara, uminom tayo ng tubig!','Come, let us drink water!'],['Hindi, ayos lang ako.','No, I am fine.','Sige, ako muna ang iinom.','Okay, I will drink first.']]},
  {say:'Gabi na. Uuwi na ako.',en:'It is night. I am going home.',choices:[['Paalam! Bukas ulit!','Bye! Again tomorrow!','Sige, bukas!','Okay, tomorrow!']]}]},
{id:'story-friend',name:'A New Friend',icon:'🤝',who:'🧒',uses:['greet','places','food'],talk:[
  {say:'Uy! Bago ka ba rito?',en:'Hey! Are you new here?',choices:[['Oo, bago lang ako.','Yes, I am new. (no "po" with friends)','Maligayang pagdating!','Welcome!'],['Hindi, dati pa ako rito.','No, I have been here a while.','Ay, ako pala ang bago!','Oh, so I am the new one!']]},
  {say:'Saan ka nakatira?',en:'Where do you live?',choices:[['Malapit lang.','Just nearby.','Ayos! Puwede tayong maglaro.','Nice! We can play.'],['Malayo pa.','Quite far.','Sumasakay ka pala!','So you ride here!']]},
  {say:'Kumain ka na ba?',en:'Have you eaten?',choices:[['Oo, tapos na.','Yes, I have.','Mabuti!','Good!'],['Hindi pa.','Not yet.','Hati tayo sa saging ko.','Let us share my banana.']]},
  {say:'Gusto mo bang maging magkaibigan tayo?',en:'Do you want to be friends?',choices:[['Oo, sige!','Yes, sure!','Yehey! Magkaibigan na tayo!','Yay! We are friends now!']]},
  {say:'Uuwi na ako. Kita tayo bukas!',en:'I am going home. See you tomorrow!',choices:[['Sige, bukas!','Okay, tomorrow!','Ingat ka!','Take care!']]}]},
{id:'story-tito',name:'Tito Drops By',icon:'👋',who:'👨',uses:['greet','school','food'],talk:[
  {say:'Uy, kumusta ka na?',en:'Hey, how have you been?',choices:[['Mabuti po, Tito.','I am fine, Uncle.','Mabuti naman!','That is good!'],['Ayos lang po.','I am okay.','Buti naman!','Good to hear!']]},
  {say:'Nag-aaral ka ba nang mabuti?',en:'Are you studying well?',choices:[['Opo, Tito.','Yes, Uncle.','Ang galing mo!','You are great!']]},
  {say:'Gusto mo ng meryenda?',en:'Would you like a snack?',choices:[['Opo, salamat po.','Yes, thank you.','Heto, kain ka.','Here, eat.'],['Busog pa po ako.','I am still full.','Sige, itabi mo na lang.','Okay, save it for later.']]},
  {say:'Sabihin mo kay Nanay, kumusta.',en:'Tell your mother I said hello.',choices:[['Opo, sasabihin ko po.','Yes, I will tell her.','Salamat, ha!','Thanks!']]}]},
{id:'story-permission',name:'May I Play?',icon:'🙏',who:'👩',uses:['family','actions','places'],talk:[
  {say:'O anak, ano iyon?',en:'Yes, child, what is it?',choices:[['Puwede po ba akong maglaro?','May I play?','Tingnan muna natin.','Let us see first.']]},
  {say:'Tapos na ba ang takdang-aralin mo?',en:'Is your homework done?',choices:[['Opo, tapos na po.','Yes, it is done.','Magaling!','Great!'],['Hindi pa po.','Not yet.','Tapusin mo muna, ha.','Finish it first.']]},
  {say:'Saan ka maglalaro?',en:'Where will you play?',choices:[['Sa labas lang po.','Just outside.','Huwag lalayo.','Do not go far.'],['Sa loob lang po.','Just inside.','Sige, dahan-dahan lang.','Okay, play gently.']]},
  {say:'Umuwi ka bago gumabi, ha?',en:'Come home before dark, okay?',choices:[['Opo, salamat po!','Yes, thank you!','Ingat ka, anak.','Take care, my child.']]}]},
{id:'story-help',name:'Helping at Home',icon:'🧺',who:'👵',uses:['house','doing','places'],talk:[
  {say:'Apo, puwede mo ba akong tulungan?',en:'Grandchild, can you help me?',choices:[['Opo, ano po iyon?','Yes, what is it?','Salamat, apo.','Thank you, grandchild.']]},
  {say:'Pakikuha ang baso sa mesa.',en:'Please get the glass on the table.',choices:[['Heto na po.','Here it is.','Ang bilis mo!','You are so quick!']]},
  {say:'Pakilagay sa kusina.',en:'Please put it in the kitchen.',choices:[['Sige po.','Okay.','Dahan-dahan, ha.','Carefully, now.']]},
  {say:'Salamat sa tulong mo!',en:'Thank you for your help!',choices:[['Walang anuman po.','You are welcome.','Ang bait mo talaga.','You are really kind.']]}]},
{id:'story-table',name:'Time to Eat',icon:'🍽️',who:'👨',uses:['food','doing','feelings'],talk:[
  {say:'Kakain na! Halika rito.',en:'Time to eat! Come here.',choices:[['Opo, nandiyan na po!','Yes, I am coming!','Bilis, mainit pa!','Quick, it is still hot!']]},
  {say:'Naghugas ka na ba ng kamay?',en:'Did you wash your hands?',choices:[['Opo, tapos na po.','Yes, I did.','Magaling!','Great!'],['Hindi pa po.','Not yet.','Maghugas ka muna.','Wash first.']]},
  {say:'Gusto mo pa ng kanin?',en:'Would you like more rice?',choices:[['Opo, konti lang po.','Yes, just a little.','Heto, konti.','Here, a little.'],['Busog na po ako.','I am full.','Sige, tama na.','Okay, that is enough.']]},
  {say:'Masarap ba?',en:'Is it tasty?',choices:[['Opo, ang sarap po!','Yes, it is delicious!','Salamat, anak!','Thank you, child!']]}]}
];
if(typeof module!=='undefined')module.exports=STORIES;
