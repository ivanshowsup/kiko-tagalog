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
  {say:'Ilang taon ka na?',en:'How old are you?',choices:[['Walong taon na po ako.','I am eight.','Ang laki mo na!','You are so big now!'],['Pitong taon na po ako.','I am seven.','Ang laki mo na!','You are so big now!'],['Siyam na taon na po ako.','I am nine.','Ang laki mo na!','You are so big now!'],['Limang taon na po ako.','I am five.','Ang laki mo na!','You are so big now!'],['Anim na taon na po ako.','I am six.','Ang laki mo na!','You are so big now!'],['Sampung taon na po ako.','I am ten.','Ang laki mo na!','You are so big now!']]},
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
  {say:'Sino ang kaibigan mo?',en:'Who is your friend?',choices:[['Ikaw po, Kiko!','You, Kiko!','Yehey! Magkaibigan tayo!','Yay! We are friends!']]}]},
{id:'body',name:'Body',icon:'🖐️',goal:'Name parts of the body and talk about clean hands.',
 words:[['Mata','Eyes','👀'],['Ilong','Nose','👃'],['Bibig','Mouth','👄'],['Tainga','Ear','👂'],['Ngipin','Teeth','🦷'],['Kamay','Hand','✋'],['Paa','Foot','🦶']],
 talk:[
  {say:'Ano ang ginagamit mo para makakita?',en:'What do you use to see?',choices:[['Mata po.','My eyes.','Tama! Nakakakita ang mata.','Right! Eyes can see.']]},
  {say:'Ano ang ginagamit mo para makaamoy?',en:'What do you use to smell?',choices:[['Ilong po.','My nose.','Tama! Singhot, singhot!','Right! Sniff, sniff!']]},
  {say:'Malinis ba ang mga kamay mo?',en:'Are your hands clean?',choices:[['Opo, malinis po.','Yes, they are clean.','Magaling! Tara, kain na.','Great! Come and eat.'],['Hindi pa po.','Not yet.','Maghugas muna tayo!','Let us wash first!']]}]},
{id:'clothes',name:'Clothes',icon:'👕',goal:'Name clothes and say what you wear.',
 words:[['Damit','Clothes','👚'],['Pantalon','Pants','👖'],['Sapatos','Shoes','👟'],['Medyas','Socks','🧦'],['Sombrero','Hat','👒'],['Salamin','Eyeglasses','👓'],['Dyaket','Jacket','🧥']],
 talk:[
  {say:'Ano ang suot mo sa paa?',en:'What do you wear on your feet?',choices:[['Sapatos po.','Shoes.','Ang ganda ng sapatos mo!','Your shoes are nice!'],['Medyas po.','Socks.','Ang lambot ng medyas!','Socks are so soft!']]},
  {say:'Malamig ngayon. Ano ang isusuot mo?',en:'It is cold today. What will you wear?',choices:[['Dyaket po.','A jacket.','Tama! Para hindi ka ginawin.','Right! So you will not be cold.']]},
  {say:'Mainit ang araw. Ano ang isusuot mo sa ulo?',en:'The sun is hot. What will you wear on your head?',choices:[['Sombrero po.','A hat.','Tama! Para hindi ka mainitan.','Right! So you will not be too hot.']]}]},
{id:'house',name:'Home',icon:'🏡',goal:'Name rooms and things at home.',
 words:[['Bahay','House','🏠'],['Pinto','Door','🚪'],['Kama','Bed','🛏️'],['Upuan','Chair','🪑'],['Kusina','Kitchen','🍳'],['Banyo','Bathroom','🛁'],['Susi','Key','🔑']],
 talk:[
  {say:'Saan ka natutulog?',en:'Where do you sleep?',choices:[['Sa kama po.','On the bed.','Tulog nang mahimbing!','Sleep well!']]},
  {say:'Saan nagluluto si Tatay?',en:'Where does Father cook?',choices:[['Sa kusina po.','In the kitchen.','Ang bango ng luto!','The cooking smells good!']]},
  {say:'Saan ka naliligo?',en:'Where do you take a bath?',choices:[['Sa banyo po.','In the bathroom.','Linis na linis!','So very clean!']]}]},
{id:'feelings',name:'Feelings',icon:'💛',goal:'Say how you feel.',
 words:[['Masaya','Happy','😄'],['Malungkot','Sad','😢'],['Galit','Angry','😠'],['Takot','Scared','😨'],['Pagod','Tired','😫'],['Inaantok','Sleepy','😴'],['Nagulat','Surprised','😲']],
 talk:[
  {say:'Kumusta ang pakiramdam mo?',en:'How do you feel?',choices:[['Masaya po ako.','I am happy.','Masaya rin ako!','I am happy too!'],['Malungkot po ako.','I am sad.','Heto ang yakap ko.','Here is a hug.'],['Inaantok po ako.','I am sleepy.','Matulog ka na.','Go to sleep now.']]},
  {say:'Nawala ang laruan mo. Ano ang pakiramdam mo?',en:'Your toy is lost. How do you feel?',choices:[['Malungkot po.','Sad.','Hanapin natin!','Let us look for it!']]},
  {say:'May regalo ka! Masaya ka ba?',en:'You have a gift! Are you happy?',choices:[['Opo, masaya po ako!','Yes, I am happy!','Yehey! Buksan natin!','Yay! Let us open it!']]}]},
{id:'weather',name:'Weather',icon:'🌦️',goal:'Talk about the weather and the sky.',
 words:[['Araw','Sun','☀️'],['Ulan','Rain','🌧️'],['Ulap','Cloud','☁️'],['Hangin','Wind','🌬️'],['Bahaghari','Rainbow','🌈'],['Mainit','Hot','🥵'],['Malamig','Cold','🥶']],
 talk:[
  {say:'Ano ang panahon ngayon?',en:'What is the weather today?',choices:[['Mainit po.','It is hot.','Uminom ka ng tubig.','Drink some water.'],['Umuulan po.','It is raining.','Magdala ka ng payong.','Bring an umbrella.']]},
  {say:'Ano ang makulay sa langit pagkatapos ng ulan?',en:'What is colorful in the sky after rain?',choices:[['Bahaghari po.','A rainbow.','Tama! Ang daming kulay!','Right! So many colors!']]},
  {say:'Ano ang sumisikat sa umaga?',en:'What rises in the morning?',choices:[['Araw po.','The sun.','Tama! Magandang umaga, araw!','Right! Good morning, sun!']]}]},
{id:'actions',name:'Actions',icon:'🤸',goal:'Say what you want to do.',
 words:[['Kumain','To eat','🍽️'],['Uminom','To drink','🥤'],['Matulog','To sleep','🛌'],['Maglaro','To play','🪁'],['Magbasa','To read','📚'],['Tumakbo','To run','🏃'],['Kumanta','To sing','🎤']],
 talk:[
  {say:'Ano ang gusto mong gawin?',en:'What do you want to do?',choices:[['Gusto ko pong maglaro.','I want to play.','Tara, laro tayo!','Come, let us play!'],['Gusto ko pong magbasa.','I want to read.','Basahin natin ang kuwento!','Let us read the story!']]},
  {say:'Gabi na. Ano ang gagawin mo?',en:'It is night. What will you do?',choices:[['Matutulog na po ako.','I will go to sleep.','Sige, magandang gabi!','Okay, good night!']]},
  {say:'Nauuhaw ka ba? Ano ang gagawin mo?',en:'Are you thirsty? What will you do?',choices:[['Iinom po ako ng tubig.','I will drink water.','Ang sarap ng malamig na tubig!','Cold water is so good!']]}]},
{id:'travel',name:'Getting Around',icon:'🚌',goal:'Name ways to travel and say how you get to school.',
 words:[['Kotse','Car','🚗'],['Dyip','Jeepney','🚙'],['Traysikel','Tricycle','🛺'],['Bus','Bus','🚌'],['Bangka','Boat','🛶'],['Eroplano','Airplane','✈️'],['Bisikleta','Bicycle','🚲']],
 talk:[
  {say:'Paano ka pupunta sa paaralan?',en:'How will you get to school?',choices:[['Sasakay po ako ng dyip.','I will ride a jeepney.','Huwag kalimutang magbayad!','Do not forget to pay!'],['Maglalakad po ako.','I will walk.','Ingat sa daan!','Be careful on the way!']]},
  {say:'Ano ang lumilipad sa langit?',en:'What flies in the sky?',choices:[['Eroplano po.','An airplane.','Tama! Ang taas ng lipad!','Right! It flies so high!']]},
  {say:'Ano ang sinasakyan sa dagat?',en:'What do you ride on the sea?',choices:[['Bangka po.','A boat.','Tama! Lumulutang ang bangka.','Right! Boats float.']]}]},
{id:'pronouns',name:'Me and You',icon:'🫵',goal:'Use I, you, he or she, we and they.',
 words:[['Ako','I, me','🙋'],['Ikaw','You','🫵'],['Siya','He or she','🧍'],['Tayo','We, you too','🫂'],['Kami','We, not you','👨‍👩‍👧'],['Kayo','You all','👥'],['Sila','They','🚶']],
 talk:[
  {say:'Sino ang gutom? Ikaw ba?',en:'Who is hungry? Is it you?',choices:[['Opo, ako po.','Yes, me.','Kain ka na!','Go and eat!'],['Hindi po ako.','Not me.','Sige, mamaya na.','Okay, later.']]},
  {say:'Si Ana ba ang kalaro mo?',en:'Is Ana your playmate?',choices:[['Opo, siya po.','Yes, it is her.','Ang saya naman!','How fun!']]},
  {say:'Maglalaro ako. Sasama ka ba?',en:'I am going to play. Will you come?',choices:[['Opo, tayo na po!','Yes, let us go!','Yehey! Tara!','Yay! Come on!']]},
  {say:'Nasaan sina Nanay at Tatay?',en:'Where are Mother and Father?',choices:[['Nasa palengke po sila.','They are at the market.','Bibili sila ng pagkain.','They will buy food.']]}]},
{id:'doing',name:'More Actions',icon:'🧹',goal:'Say what you do to help and to stay clean.',
 words:[['Maligo','To take a bath','🚿'],['Maglinis','To clean','🧹'],['Maghugas','To wash','🧼'],['Magsulat','To write','✍️'],['Makinig','To listen','👂'],['Umupo','To sit','🪑'],['Tumayo','To stand','🧍'],['Tumulong','To help','🤲'],['Magbigay','To give','🎁']],
 talk:[
  {say:'Gusto mo bang tumulong?',en:'Do you want to help?',choices:[['Opo, gusto ko pong tumulong.','Yes, I want to help.','Ang bait mo!','You are so kind!'],['Mamaya na po.','Later, please.','Sige, hihintayin kita.','Okay, I will wait for you.']]},
  {say:'Pagod na ang paa mo. Ano ang gusto mong gawin?',en:'Your feet are tired. What do you want to do?',choices:[['Gusto ko pong umupo.','I want to sit.','Heto ang upuan.','Here is a chair.']]},
  {say:'Ano ang ginagawa mo bago kumain?',en:'What do you do before eating?',choices:[['Naghuhugas po ng kamay.','I wash my hands.','Tama! Malinis na!','Right! All clean!']]},
  {say:'Magsasalita ang guro. Ano ang gagawin mo?',en:'The teacher is going to talk. What will you do?',choices:[['Makikinig po ako.','I will listen.','Magaling!','Great!']]}]},
{id:'places',name:'Where Is It?',icon:'📍',goal:'Say where things are: on, under, inside, beside.',
 words:[['Sa ibabaw','On top','🔝'],['Sa ilalim','Under','⬇️'],['Sa loob','Inside','📥'],['Sa labas','Outside','🌳'],['Sa harap','In front','⏩'],['Sa likod','Behind','⏪'],['Sa tabi','Beside','↔️'],['Malapit','Near','📍'],['Malayo','Far','🔭']],
 talk:[
  {say:'Nakahiga ang pusa sa mesa. Nasaan ang pusa?',en:'The cat is lying on the table. Where is the cat?',choices:[['Sa ibabaw po ng mesa.','On top of the table.','Tama! Baba ka, muning!','Right! Get down, kitty!']]},
  {say:'Wala ang aso sa kama. Saan ka titingin?',en:'The dog is not on the bed. Where will you look?',choices:[['Sa ilalim po ng kama.','Under the bed.','Ayun ang aso!','There is the dog!']]},
  {say:'Umuulan. Saan ka maglalaro?',en:'It is raining. Where will you play?',choices:[['Sa loob po ng bahay.','Inside the house.','Tama, para hindi ka mabasa.','Right, so you will not get wet.']]},
  {say:'Saan ka uupo?',en:'Where will you sit?',choices:[['Sa tabi po ninyo.','Beside you.','Halika, upo ka!','Come, sit down!'],['Sa harap po.','In front.','Sige, para kita mo.','Okay, so you can see.']]},
  {say:'Malapit ba ang paaralan mo?',en:'Is your school near?',choices:[['Opo, malapit lang po.','Yes, it is near.','Puwede kang maglakad!','You can walk!'],['Malayo po.','It is far.','Sumakay ka ng dyip.','Ride a jeepney.']]}]}
];
if(typeof module!=='undefined')module.exports=LESSONS;
