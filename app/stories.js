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
  {say:'Gabi na. Uuwi na ako.',en:'It is night. I am going home.',choices:[['Paalam! Bukas ulit!','Bye! Again tomorrow!','Sige, bukas!','Okay, tomorrow!']]}]}
];
if(typeof module!=='undefined')module.exports=STORIES;
