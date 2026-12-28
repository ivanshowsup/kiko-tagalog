// words: [Tagalog, English, picture]. choices: [say, meaning, Kiko's reply, meaning, 0 if the answer is wrong].
const LESSONS=[
{id:'greet',name:'Greetings',icon:'👋',goal:'Greet people politely, using "po".',
 words:[['Magandang umaga','Good morning','🌅'],['Magandang gabi','Good evening','🌙'],['Kumusta?','How are you?','👋'],['Mabuti po','I am fine','😊'],['Salamat','Thank you','🙏'],['Paalam','Goodbye','🚪']],
 talk:[
  {say:'Magandang umaga!',en:'Good morning!',choices:[['Magandang umaga po!','Good morning!','Ang galang mo!','You are so polite!']]},
  {say:'Kumusta ka?',en:'How are you?',choices:[['Mabuti po.','I am fine.','Mabuti rin ako!','I am fine too!'],['Pagod po ako.','I am tired.','Pahinga ka muna.','Rest for a while.']]},
  {say:'Paalam na!',en:'Goodbye now!',choices:[['Paalam po!','Goodbye!','Hanggang sa muli!','Until next time!']]}]},
{id:'family',name:'Family',icon:'👨‍👩‍👧',goal:'Name family members and say who you love.',
 words:[['Nanay','Mother','👩'],['Tatay','Father','👨'],['Kuya','Big brother','👦'],['Ate','Big sister','👧'],['Lola','Grandmother','👵'],['Lolo','Grandfather','👴'],['Bunso','Youngest child','👶']],
 talk:[
  {say:'Sino ang kasama mo sa bahay?',en:'Who is with you at home?',choices:[['Si Nanay po.','My mother.','Mahal ka ng nanay mo!','Your mother loves you!'],['Si Tatay po.','My father.','Ang bait ng tatay mo!','Your father is so kind!']]},
  {say:'May kapatid ka ba?',en:'Do you have a brother or sister?',choices:[['Opo, may kuya ako.','Yes, a big brother.','Ang saya naman!','How fun!'],['Opo, may ate ako.','Yes, a big sister.','Ang galing!','Great!'],['Wala po.','No.','Ako ang kalaro mo!','I will be your playmate!']]},
  {say:'Mahal mo ba ang lola mo?',en:'Do you love your grandma?',choices:[['Opo, mahal ko si Lola.','Yes, I love Grandma.','Ang tamis naman!','How sweet!']]}]},
{id:'numbers',name:'Numbers',icon:'🔢',goal:'Count to six and say your age.',
 words:[['Isa','One','1️⃣'],['Dalawa','Two','2️⃣'],['Tatlo','Three','3️⃣'],['Apat','Four','4️⃣'],['Lima','Five','5️⃣'],['Anim','Six','6️⃣']],
 talk:[
  {say:'Ilang taon ka na?',en:'How old are you?',choices:[['Walong taon na po ako.','I am eight.','Ang laki mo na!','You are so big now!'],['Pitong taon na po ako.','I am seven.','Ang laki mo na!','You are so big now!'],['Siyam na taon na po ako.','I am nine.','Ang laki mo na!','You are so big now!']]},
  {say:'Ilan ang mata mo?',en:'How many eyes do you have?',choices:[['Dalawa po.','Two.','Tama! Dalawa!','Right! Two!'],['Tatlo po.','Three.','Hala! Dalawa lang!','Oh! Only two!',0]]},
  {say:'Ilan ang daliri sa isang kamay?',en:'How many fingers on one hand?',choices:[['Lima po.','Five.','Tama! Lima!','Right! Five!']]}]},
{id:'colors',name:'Colors',icon:'🎨',goal:'Name colors and say your favorite.',
 words:[['Pula','Red','🔴'],['Asul','Blue','🔵'],['Dilaw','Yellow','🟡'],['Berde','Green','🟢'],['Itim','Black','⚫'],['Puti','White','⚪']],
 talk:[
  {say:'Ano ang paborito mong kulay?',en:'What is your favorite color?',choices:[['Pula po.','Red.','Pula rin ang mansanas!','Apples are red too!'],['Asul po.','Blue.','Asul ang langit!','The sky is blue!'],['Dilaw po.','Yellow.','Dilaw ang araw!','The sun is yellow!']]},
  {say:'Anong kulay ang dahon?',en:'What color is a leaf?',choices:[['Berde po.','Green.','Tama! Berde ang dahon.','Right! Leaves are green.']]},
  {say:'Anong kulay ang ulap?',en:'What color is a cloud?',choices:[['Puti po.','White.','Tama! Puti ang ulap.','Right! Clouds are white.']]}]},
{id:'food',name:'Food',icon:'🍚',goal:'Say you are hungry and ask for food and drink.',
 words:[['Kanin','Rice','🍚'],['Tubig','Water','💧'],['Manok','Chicken','🍗'],['Isda','Fish','🐟'],['Saging','Banana','🍌'],['Mangga','Mango','🥭'],['Gatas','Milk','🥛']],
 talk:[
  {say:'Gutom ka na ba?',en:'Are you hungry?',choices:[['Opo, gutom na ako.','Yes, I am hungry.','Tara, kain tayo!','Come, let us eat!'],['Busog pa po ako.','I am still full.','Sige, mamaya na.','Okay, later.']]},
  {say:'Ano ang gusto mong kainin?',en:'What would you like to eat?',choices:[['Gusto ko po ng manok.','I would like chicken.','Masarap ang manok!','Chicken is yummy!'],['Gusto ko po ng isda.','I would like fish.','Masustansya ang isda!','Fish is healthy!']]},
  {say:'Ano ang gusto mong inumin?',en:'What would you like to drink?',choices:[['Tubig po.','Water.','Heto ang tubig.','Here is the water.'],['Gatas po.','Milk.','Pampalakas ang gatas!','Milk makes you strong!']]}]},
{id:'animals',name:'Animals',icon:'🐶',goal:'Name animals and say your favorite.',
 words:[['Aso','Dog','🐶'],['Pusa','Cat','🐱'],['Ibon','Bird','🐦'],['Baboy','Pig','🐷'],['Kalabaw','Carabao','🐃'],['Palaka','Frog','🐸']],
 talk:[
  {say:'Ano ang paborito mong hayop?',en:'What is your favorite animal?',choices:[['Aso po.','Dog.','Aw aw! Ang bait ng aso.','Woof! Dogs are good.'],['Pusa po.','Cat.','Miyaw! Ang cute ng pusa.','Meow! Cats are cute.']]},
  {say:'Anong hayop ang lumilipad?',en:'Which animal flies?',choices:[['Ibon po.','A bird.','Tama! Lumilipad ang ibon.','Right! Birds fly.']]},
  {say:'Anong hayop ako?',en:'What animal am I?',choices:[['Kalabaw po!','A carabao!','Tama! Ako si Kiko, ang kalabaw!','Right! I am Kiko the carabao!']]}]},
{id:'school',name:'School',icon:'🎒',goal:'Talk about school things and friends.',
 words:[['Libro','Book','📖'],['Lapis','Pencil','✏️'],['Guro','Teacher','🧑‍🏫'],['Paaralan','School','🏫'],['Kaibigan','Friend','🤝'],['Bag','Bag','🎒']],
 talk:[
  {say:'Saan ka pupunta?',en:'Where are you going?',choices:[['Sa paaralan po.','To school.','Ingat ka!','Take care!']]},
  {say:'Ano ang nasa bag mo?',en:'What is in your bag?',choices:[['Libro po.','A book.','Magbasa tayo!','Let us read!'],['Lapis po.','A pencil.','Sumulat tayo!','Let us write!']]},
  {say:'Sino ang kaibigan mo?',en:'Who is your friend?',choices:[['Ikaw po, Kiko!','You, Kiko!','Yehey! Magkaibigan tayo!','Yay! We are friends!']]}]}
];
if(typeof module!=='undefined')module.exports=LESSONS;
