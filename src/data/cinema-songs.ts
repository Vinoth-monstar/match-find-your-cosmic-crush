import type { filmExpansion } from './cinema-expansion'

type FilmSong = { song: string; singers: string; songReference?: string; instagramAudio?: string }

export const expandedFilmSongs: Record<keyof typeof filmExpansion, FilmSong> = {
  "with-love-2026": {
    song: "Aiyo Kadhaley", singers: "Sean Roldan, Vijaynarain & Mohan Rajan", songReference: "https://music.apple.com/in/album/aiyo-kadhaley/1874266264?i=1874266265",
  },
  "youth-2026": {
    song: "Paranthene Penne", singers: "G.V. Prakash Kumar, Ken Karunaas, Sony Daffodil & Vignesh Srikanth", songReference: "https://music.apple.com/in/album/paranthene-penne-from-youth/1887759220?i=1887759228",
  },
  "dude-2025": {
    song: "Singari", singers: "Sai Abhyankkar, Pradeep Ranganathan & Sai Smriti", songReference: "https://music.apple.com/in/album/singari/1848715390?i=1848715399",
  },
  "kiss-2025": {
    song: "Thirudi", singers: "Jen Martin, Anirudh Ravichander & Ashique AR", songReference: "https://music.apple.com/in/album/thirudi/1839915614?i=1839915615",
  },
  "kadhalikka-neramillai-2025": {
    song: "Yennai Izhukkuthadi", singers: "A.R. Rahman & Dhee", songReference: "https://music.apple.com/in/album/yennai-izhukkuthadi/1789107196?i=1789107469",
  },
  "dragon-2025": {
    song: "Vazhithunaiye", singers: "Sid Sriram & Sanjana Kalmanje", songReference: "https://music.apple.com/in/album/vazhithunaiye/1797782734?i=1797782743",
  },
  "nilavuku-en-mel-ennadi-kobam-2025": {
    song: "Yedi", singers: "G.V. Prakash Kumar, Vivek, Dhanush & Jonita Gandhi", songReference: "https://music.apple.com/in/album/yedi-from-nilavuku-en-mel-ennadi-kobam/1805180358?i=1805180666",
  },
  "2k-love-story-2025": {
    song: "Vittukoduthu Poda", singers: "D. Imman, Adithya RK, Nikhita Gandhi & Karthik Netha", songReference: "https://music.apple.com/in/album/vittukoduthu-poda-from-2k-love-story/1782587047?i=1782587049",
  },
  "oho-enthan-baby-2025": {
    song: "Oho Enthan Baby (Title Track)", singers: "Jen Martin, Sid Sriram & Ashique AR", songReference: "https://music.apple.com/in/album/oho-enthan-baby-title-track-from-oho-enthan-baby/1822215427?i=1822215431",
  },
  "lover-2024": {
    song: "Thaensudare", singers: "Sean Roldan, Shakthisree Gopalan & Mohan Rajan", songReference: "https://music.apple.com/in/album/thaensudare-from-lover/1728805672?i=1728805691",
  },
  "romeo-2024": {
    song: "Thaniya Naan", singers: "Barath Dhanasekar, Vijay Antony & Hemanth Prakash", songReference: "https://music.apple.com/in/album/thaniya-naan/1740558793?i=1740559140",
  },
  "dada-2023": {
    song: "Klesa Kadhala", singers: "Jen Martin, Janani, Malvi Sundaresan & Kalyan Manjunath", songReference: "https://music.apple.com/in/album/klesa-kadhala/1669893226?i=1669893456",
  },
  "good-night-2023": {
    song: "Naan Gaali", singers: "Sean Roldan", songReference: "https://music.apple.com/in/album/naan-gaali/1687730822?i=1687731364",
  },
  "joe-2023": {
    song: "Urugi Urugi", singers: "Siddhu Kumar, Vignesh Ramakrishna & Anand Aravindakshan", songReference: "https://music.apple.com/in/album/urugi-urugi/1717119092?i=1717119502",
  },
  "irugapatru-2023": {
    song: "Piriyathiru", singers: "Justin Prabhakaran, Yuvan Shankar Raja & Karthik Netha", songReference: "https://music.apple.com/in/album/piriyathiru-from-irugapatru/1711039938?i=1711039948",
  },
  "adiyae-2023": {
    song: "Vaa Senthaazhini", singers: "Justin Prabhakaran & Sid Sriram", songReference: "https://music.apple.com/in/album/vaa-senthaazhini/1702258473?i=1702258485",
  },
  "love-today-2022": {
    song: "Ennai Vittu", singers: "Yuvan Shankar Raja & Sid Sriram", songReference: "https://music.apple.com/in/album/ennai-vittu/1653350783?i=1653350787",
  },
  "mudhal-nee-mudivum-nee-2022": {
    song: "Mudhal Nee Mudivum Nee (Title Track)", singers: "Darbuka Siva & Sid Sriram", songReference: "https://music.apple.com/in/album/mudhal-nee-mudivum-nee-title-track/1555660135?i=1555660139",
  },
  "kaathuvaakula-rendu-kaadhal-2022": {
    song: "Naan Pizhai", singers: "Anirudh Ravichander, Ravi G & Shashaa Tirupati", songReference: "https://music.apple.com/in/album/naan-pizhai/1621461143?i=1621461149",
  },
  "nitham-oru-vaanam-2022": {
    song: "Vandhai En Varamagave", singers: "Keerthana Vaidhyanathan", songReference: "https://music.apple.com/in/album/vandhai-en-varamagave/1652216629?i=1652216633",
  },
  "sita-ramam-2022": {
    song: "Hey Sita Hey Rama (Tamil)", singers: "Vishal Chandrashekar, S.P. Charan & Sinduri", songReference: "https://music.apple.com/in/album/hey-sita-hey-rama-from-sita-ramam-tamil/1623154890?i=1623155107",
  },
  "bachelor-2021": {
    song: "Adiye", singers: "Dhibu Ninan Thomas & Kapil Kapilan", songReference: "https://music.apple.com/in/album/adiye/1597475928?i=1597476255",
  },
  "oh-my-kadavule-2020": {
    song: "Kadhaippoma", singers: "Leon James & Sid Sriram", songReference: "https://music.apple.com/in/album/kadhaippoma/1498169548?i=1498169812",
  },
  "kannum-kannum-kollaiyadithaal-2020": {
    song: "Kanave Nee Naan", singers: "Sooraj Santhosh", songReference: "https://music.apple.com/in/album/kanave-nee-naan/1529545680?i=1529545685",
  },
  "angadi-theru-2010": {
    song: "Aval Appadi Onrum", singers: "Vijay Antony, Vineeth Sreenivasan, Ranjith, Janaki Iyer & Na. Muthukumar", songReference: "https://music.apple.com/in/album/aval-appadi-onrum/1702509936?i=1702509937",
  },
  "paiyaa-2010": {
    song: "Thuli Thuli", singers: "Haricharan & Tanvi", songReference: "https://music.apple.com/in/album/thuli-thuli/530856880?i=530856882",
  },
  "madrasapattinam-2010": {
    song: "Pookkal Pookkum", singers: "Roop Kumar Rathod, Harini, Andrea Jeremiah & G.V. Prakash Kumar", songReference: "https://music.apple.com/in/album/pookkal-pookkum/479501311?i=479501312",
  },
  "boss-engira-baskaran-2010": {
    song: "Yaar Intha", singers: "Haricharan", songReference: "https://music.apple.com/in/album/yaar-intha-from-boss-engira-baskaran/1445713172?i=1445713368",
  },
  "mynaa-2010": {
    song: "Mynaa Mynaa", singers: "Shaan", songReference: "https://music.apple.com/in/album/mynaa-mynaa/414858811?i=414858817",
  },
  "engeyum-kadhal-2011": {
    song: "Nenjil Nenjil", singers: "Chinmayi Sripada, Harris Jayaraj & Harish Raghavendra", songReference: "https://music.apple.com/in/album/nenjil-nenjil/402013773?i=402013827",
  },
  "180-2011": {
    song: "Nee Korinaal", singers: "Karthik & Swetha Mohan", songReference: "https://music.apple.com/in/album/nee-korinaal-from-180/964251547?i=964251864",
  },
  "engaeyum-eppothum-2011": {
    song: "Chotta Chotta", singers: "Chinmayi Sripada & C. Sathya", songReference: "https://music.apple.com/in/album/chotta-chotta/945149216?i=945149227",
  },
  "3-2012": {
    song: "Kannazhaga", singers: "Anirudh Ravichander, Dhanush & Shruti Haasan", songReference: "https://music.apple.com/in/album/kannazhaga-from-3-the-kiss-of-love/747584727?i=747584736",
  },
  "kadhalil-sodhappuvadhu-yeppadi-2012": {
    song: "Azhaipaya Azhaipaya", singers: "S.S. Thaman, Karthik, Harini & Madhan Karky", songReference: "https://music.apple.com/in/album/azhaipaya-azhaipaya/1103658764?i=1103659034",
  },
  "oru-kal-oru-kannadi-2012": {
    song: "Akila Akila", singers: "Aalaap Raju, Chinmayi Sripada, Sharmila, Udhayanidhi Stalin, Santhanam & Hansikha Motwani", songReference: "https://music.apple.com/in/album/akila-akila/507133255?i=507133292",
  },
  "podaa-podi-2012": {
    song: "Podaa Podi (Title Track)", singers: "Benny Dayal, Andrea Jeremiah & Dharan Kumar", songReference: "https://music.apple.com/in/album/podaa-podi/569184729?i=569184845",
  },
  "neethaane-en-ponvasantham-2012": {
    song: "Saayndhu Saayndhu", singers: "Ramya NSK, Ilaiyaraaja & Yuvan Shankar Raja", songReference: "https://music.apple.com/in/album/saayndhu-saayndhu/555750706?i=555750708",
  },
  "kumki-2012": {
    song: "Sollitaley Ava Kaadhala", singers: "Shreya Ghoshal, D. Imman & K.G. Ranjith", songReference: "https://music.apple.com/in/album/sollitaley-ava-kaadhala/547596327?i=547596695",
  },
  "kadal-2013": {
    song: "Moongil Thottam", singers: "A.R. Rahman, Abhay Jodhpurkar & Harini", songReference: "https://music.apple.com/in/album/moongil-thottam/585713899?i=585714019",
  },
  "maryan-2013": {
    song: "Innum Konjam Neram", singers: "A.R. Rahman, Vijay Prakash & Shweta Mohan", songReference: "https://music.apple.com/in/album/innum-konjam-naeram/646629781?i=646630025",
  },
  "varuthapadatha-valibar-sangam-2013": {
    song: "Paakaadhae Paakaadhae", singers: "D. Imman, Vijay Yesudas & A.V. Pooja", songReference: "https://music.apple.com/in/album/paakaadhae-paakaadhae/671579177?i=671579973",
  },
  "cuckoo-2014": {
    song: "Manasula Soora Kaathey", singers: "R. R. & Divya Ramani", songReference: "https://music.apple.com/in/album/manasula-soora-kaathey/968545010?i=968545011",
  },
  "vaayai-moodi-pesavum-2014": {
    song: "Kadhal Ara Onnu Vizundhuchu", singers: "Sean Roldan & Shakthisree Gopalan", songReference: "https://music.apple.com/in/album/kadhal-ara-onnu-vizundhuchu/1061890441?i=1061890444",
  },
  "thirumanam-enum-nikkah-2014": {
    song: "Enthaaraa Enthaaraa", singers: "Shadab Faridi & Chinmayi Sripada", songReference: "https://music.apple.com/in/album/enthaaraa-enthaaraa/955153418?i=955153426",
  },
  "amara-kaaviyam-2014": {
    song: "Saridhaana Saridhaana", singers: "Ghibran, Yazin Nizar & Thomson Andrews", songReference: "https://music.apple.com/in/album/saridhaana-saridhaana/891259727?i=891259735",
  },
  "naanum-rowdy-dhaan-2015": {
    song: "Neeyum Naanum", singers: "Anirudh Ravichander, Thamarai & Neeti Mohan", songReference: "https://music.apple.com/in/album/neeyum-naanum-from-naanum-rowdy-dhaan/1702946971?i=1702946973",
  },
  "kadhalum-kadandhu-pogum-2016": {
    song: "Ka Ka Ka Po", singers: "Santhosh Narayanan, Ananthu & Meenakshi", songReference: "https://music.apple.com/in/album/ka-ka-ka-po/1089095038?i=1089095254",
  },
  "achcham-yenbadhu-madamaiyada-2016": {
    song: "Thalli Pogathey", singers: "A.R. Rahman, Sid Sriram, Aaryan Dinesh Kanagaratnam & Aparna Narayanan", songReference: "https://music.apple.com/in/album/thalli-pogathey-from-achcham-yenbadhu-madamaiyada/1702691392?i=1702691746",
  },
  "remo-2016": {
    song: "Sirikkadhey", singers: "Anirudh Ravichander, Arjun Kanungo & Srinidhi Venkatesh", songReference: "https://music.apple.com/in/album/sirikkadhey/1126377404?i=1126377575",
  },
  "kaatru-veliyidai-2017": {
    song: "Vaan (Vaan Varuvaan)", singers: "A.R. Rahman & Shashaa Tirupati", songReference: "https://music.apple.com/in/album/vaan/1215595688?i=1215596663",
  },
  "meesaya-murukku-2017": {
    song: "Enna Nadanthalum", singers: "Hiphop Tamizha & Kaushik Krish", songReference: "https://music.apple.com/in/album/enna-nadanthalum/1267315675?i=1267316101",
  },
  "pyaar-prema-kaadhal-2018": {
    song: "High On Love", singers: "Sid Sriram & Yuvan Shankar Raja", songReference: "https://music.apple.com/in/album/high-on-love/1569896290?i=1569896315",
  },
  "ispade-rajavum-idhaya-raniyum-2019": {
    song: "Kannamma", singers: "Sam C.S. & Anirudh Ravichander", songReference: "https://music.apple.com/in/album/kannamma/1450811663?i=1450812118",
  },
  "sillu-karuppatti-2019": {
    song: "Agam Thaanai", singers: "Pradeep Kumar & Susha", songReference: "https://music.apple.com/in/album/agam-thaanai-from-sillu-karuppatti/1453403049?i=1453403050",
  },
  "kushi-2000": {
    song: "Mottu Onru", singers: "Hariharan & Sadhana Sargam", songReference: "https://music.apple.com/us/song/652740582",
  },
  "rhythm-2000": {
    song: "Kaatre En Vaasal", singers: "P. Unnikrishnan & Kavita Krishnamurthy", songReference: "https://www.youtube.com/watch?v=a73eydgJkMo",
  },
  "kandukondain-kandukondain-2000": {
    song: "Enna Solla Pogirai", singers: "Shankar Mahadevan & Vairamuthu", songReference: "https://music.apple.com/in/album/enna-solla-pogirai/1717348187?i=1717348201",
  },
  "priyamaanavale-2000": {
    song: "Enakkoru Snehidhi", singers: "Hariharan, S.A. Rajkumar & Mahalakshmi Iyer", songReference: "https://music.apple.com/in/album/enakkoru-snehidhi-from-priyamaanavale/1100594057?i=1100594167",
  },
  "dumm-dumm-dumm-2001": {
    song: "Ragasiyamaai", singers: "Hariharan, G. Ramanathan, Sadhana Sargam & Na Muthukumar", songReference: "https://music.apple.com/in/album/ragasiyamaai/1338714792?i=1338714814",
  },
  "poovellam-un-vasam-2001": {
    song: "Thaalattum Kaatre Vaa", singers: "Shankar Mahadevan & Vairamuthu", songReference: "https://music.apple.com/in/album/thalattum-katre-vaa/1063143499?i=1063143932",
  },
  "majunu-2001": {
    song: "Gulmuhar Malare", singers: "Hariharan, Timmy, Anupama & Vairamuthu", songReference: "https://music.apple.com/in/album/gulmuhar-malare/1564362532?i=1564362539",
  },
  "12b-2001": {
    song: "Poove Vai Pesum Pothu", singers: "Harris Jayaraj, Harish Raghavendra & Mahalakshmi Iyer", songReference: "https://music.apple.com/us/song/1702879339",
  },
  "chocolate-2001": {
    song: "Maleh Maleh", singers: "Deva, Anuradha Sriram & A.R. Raihanah", songReference: "https://open.spotify.com/track/67SfPU1kKKVc9uM1Dl364D",
  },
  "shahjahan-2001": {
    song: "Melliname", singers: "Harish Raghavendra", songReference: "https://music.apple.com/in/album/melliname-from-shahjahan/1374263526?i=1374264434",
  },
  "roja-kootam-2002": {
    song: "Apple Penne", singers: "Srinivas", songReference: "https://www.youtube.com/watch?v=tc6nErD_Zjc",
  },
  "youth-2002": {
    song: "Sakkarai Nilave", singers: "Mani Sharma, Harish Raghavendra & Vairamuthu", songReference: "https://music.apple.com/in/album/sakkarai-nilave/1702621802?i=1702622282",
  },
  "april-maadhathil-2002": {
    song: "Poi Solla Intha Manasukku", singers: "Yuvan Shankar Raja & Snehan", songReference: "https://music.apple.com/us/song/1840647866",
  },
  "mounam-pesiyadhe-2002": {
    song: "En Anbae En Anbae", singers: "Shankar Mahadevan", songReference: "https://www.youtube.com/watch?v=7BsW4yIOUF8",
  },
  "kadhal-virus-2002": {
    song: "Sonnallum", singers: "A.R. Rahman, P. Unnikrishnan & Harini", songReference: "https://music.apple.com/in/album/sonnallum-from-kaadhal-virus/1188684539?i=1188684650",
  },
  "kaadhal-kondein-2003": {
    song: "Devathaiya Kandein", singers: "Yuvan Shankar Raja, Harish Raghavendra & Na. Muthukumar", songReference: "https://music.apple.com/in/album/devathaiya-kandein-from-kadhal-kondaen/1875038855?i=1875038858",
  },
  "boys-2003": {
    song: "Ale Ale", singers: "Karthik, K.S. Chithra & Sivaraman", songReference: "https://music.apple.com/in/album/ale-ale/928328171?i=928328217",
  },
  "jay-jay-2003": {
    song: "Unnai Naan", singers: "Bharadwaj, Vairamuthu & Hariharan", songReference: "https://music.apple.com/in/album/unnai-naan/1705938560?i=1705938567",
  },
  "autograph-2004": {
    song: "Manasukkulle Dhagam", singers: "Harish Raghavendra & Reshmi", songReference: "https://music.apple.com/in/album/manasukkulle-dhagam/1326237567?i=1326238916",
  },
  "7g-rainbow-colony-2004": {
    song: "Kan Pesum Varthaigal", singers: "Yuvan Shankar Raja, Karthik & Na.Muthukumar", songReference: "https://music.apple.com/in/album/kan-pesum-varthaigal-from-7g-rainbow-colony/1874971606?i=1874971612",
  },
  "perazhagan-2004": {
    song: "Kadhalukku Pallikoodam", singers: "Yuvan Shankar Raja, Kabilan, Pushpavanam Kuppusamy & Sri Vardhini", songReference: "https://music.apple.com/in/album/kadhalukku-pallikoodam/1872390159?i=1872390162",
  },
  "ullam-ketkumae-2005": {
    song: "Mazhai Mazhai", singers: "Harris Jayaraj, Unnikrishnan & Harini", songReference: "https://music.apple.com/in/album/mazhai-mazhai/1701617068?i=1701617081",
  },
  "sachien-2005": {
    song: "Kannmoodi Thirakkum", singers: "Devi Sri Prasad", songReference: "https://music.apple.com/in/album/kannmoodi-thirakkum/1573739844?i=1573739846",
  },
  "ghajini-2005": {
    song: "Suttum Vizhi", singers: "Sriram Parthasarathy & Bombay Jayashri", songReference: "https://music.apple.com/in/album/suttum-vizhi/1323959710?i=1323960693",
  },
  "oru-kalluriyin-kathai-2005": {
    song: "Kadhal Yenbathu", singers: "Harish Raghavendra & Chinmayi", songReference: "https://www.youtube.com/watch?v=3pjrxvibgvs",
  },
  "kanda-naal-mudhal-2005": {
    song: "Koo Koovena", singers: "Karthik, Harish Raghavendra, Mahalakshmi Iyer & Thamarai", songReference: "https://music.apple.com/in/album/koo-koovena/1393138948?i=1393139628",
  },
  "unakkum-enakkum-2006": {
    song: "Un Paarvaiyil", singers: "Karthik, Sumangali & Kabilan", songReference: "https://music.apple.com/in/album/un-paarvaiyil/1352504922?i=1352504940",
  },
  "vallavan-2006": {
    song: "Loosu Penne", singers: "Yuvan Shankar Raja, STR & Blaze", songReference: "https://music.apple.com/in/album/loosu-pennae/1842064915?i=1842064920",
  },
  "mozhi-2007": {
    song: "Katrin Mozhiye (Female Vocals)", singers: "Sujatha", songReference: "https://music.apple.com/in/album/katrin-mozhiye-female-vocals/1327883724?i=1327884524",
  },
  "unnale-unnale-2007": {
    song: "June Ponal", singers: "Krish, Arun & Pa. Vijay", songReference: "https://music.apple.com/in/album/june-ponal/1409651383?i=1409651398",
  },
  "yaaradi-nee-mohini-2008": {
    song: "Venmegam", singers: "Hariharan", songReference: "https://music.apple.com/in/album/venmegam/474459286?i=474459440",
  },
  "santosh-subramaniam-2008": {
    song: "Adada Adada", singers: "Siddharth & Devi Sri Prasad", songReference: "https://music.apple.com/in/album/adada-adada/1462803257?i=1462803267",
  },
  "siva-manasula-sakthi-2009": {
    song: "Oru Kal", singers: "Yuvan Shankar Raja & Na.Muthukumar", songReference: "https://music.apple.com/in/album/oru-kal-yuvan-shankar-raja-from-siva-manasula-sakthi/1837106241?i=1837106246",
  },
  "kanden-kadhalai-2009": {
    song: "Venpanju", singers: "Udit Narayan & Karthik", songReference: "https://music.apple.com/in/album/venpanju/472595766?i=472595767",
  },
  "alaigal-oivathillai-1981": {
    song: "Kathal Oviyam", singers: "Ilaiyaraaja & Jensy", songReference: "https://music.apple.com/in/album/kathal-oviyam/1442680930?i=1442681273",
  },
  "panneer-pushpangal-1981": {
    song: "Aanandha Raagam", singers: "Deepan Chakravarthy & Uma Ramanan", songReference: "https://www.youtube.com/watch?v=giBjC47yiSc",
  },
  "moondram-pirai-1982": {
    song: "Kanne Kalaimaane", singers: "Ilaiyaraaja, Kannadhasan & K. J. Yesudas", songReference: "https://music.apple.com/in/album/kanne-kalaimaane/1606713811?i=1606713814",
  },
  "payanangal-mudivathillai-1982": {
    song: "Ilaya Nila", singers: "Ilaiyaraaja & S.P. Balasubrahmanyam", songReference: "https://music.apple.com/in/album/ilaya-nila/1604839298?i=1604839507",
  },
  "ninaivellam-nithya-1982": {
    song: "Neethane Enthan Pon Vasantham", singers: "Ilaiyaraaja & S.P. Balasubrahmanyam", songReference: "https://music.apple.com/in/album/neethane-enthan-pon-vasantham/1605131568?i=1605131572",
  },
  "mouna-ragam-1986": {
    song: "Mandram Vandha", singers: "Ilaiyaraaja, Vaalee & S.P. Balasubrahmanyam", songReference: "https://music.apple.com/in/album/mandram-vandha/1729751812?i=1729751827",
  },
  "punnagai-mannan-1986": {
    song: "Enna Satham Indha Neram", singers: "Ilaiyaraaja, Vairamuthu & S.P. Balasubrahmanyam", songReference: "https://music.apple.com/in/album/enna-saththam-indha-neram/1729751673?i=1729751891",
  },
  "kadalora-kavithaigal-1986": {
    song: "Adi Aathadi", singers: "Ilaiyaraaja & S. Janaki", songReference: "https://music.apple.com/in/album/adi-aathadi/1604832702?i=1604833112",
  },
  "keladi-kanmani-1990": {
    song: "Mannil Indha Kadhal", singers: "Ilaiyaraaja & S.P. Balasubrahmanyam", songReference: "https://music.apple.com/in/album/mannil-indha/1605093718?i=1605093725",
  },
  "idhayam-1991": {
    song: "Pottu Vaitha Oru Vatta Nila", singers: "K. J. Yesudas", songReference: "https://music.apple.com/in/album/pottu-vaitha-oru-vatta-nila-from-idhayam/1578477135?i=1578477136",
  },
  "chinna-thambi-1991": {
    song: "Povoma Oorkolam", singers: "Ilaiyaraaja, Swarnalatha & S.P. Balasubrahmanyam", songReference: "https://music.apple.com/in/album/povoma-oorkolam/1605093668?i=1605093694",
  },
  "gunaa-1991": {
    song: "Kanmani Anbodu", singers: "Kamal Hasan & S. Janaki", songReference: "https://music.apple.com/in/album/kanmani/1580740105?i=1580740110",
  },
  "roja-1992": {
    song: "Pudhu Vellai Mazhai", singers: "Unni Menon & Sujatha", songReference: "https://music.apple.com/in/album/pudhu-vellai-mazhai/1842069592?i=1842069597",
  },
  "kadhalan-1994": {
    song: "Ennavale Adi Ennavale", singers: "A.R. Rahman, Vairamuthu & P. Unnikrishnan", songReference: "https://music.apple.com/us/song/1733553335",
  },
  "duet-1994": {
    song: "Anjali Anjali", singers: "A.R. Rahman, Vairamuthu, S.P. Balasubrahmanyam & K.S. Chithra", songReference: "https://music.apple.com/us/song/1730016414",
  },
  "may-madham-1994": {
    song: "Minnale Nee Vanthathenadi", singers: "A.R. Rahman & S.P. Balasubrahmanyam", songReference: "https://www.youtube.com/watch?v=6bq8FURdGVk",
  },
  "poove-unakkaga-1996": {
    song: "Sollamale", singers: "S.A. Rajkumar, P. Jayachandran & K.S. Chithra", songReference: "https://music.amazon.in/albums/B09VYB2SVS",
  },
  "kadhal-desam-1996": {
    song: "Ennai Kaanavillaiye", singers: "S.P. Balasubrahmanyam, O. S. Arun & Rafee", songReference: "https://music.apple.com/in/album/ennai-kaanavillaiye/6774619377?i=6774619382",
  },
  "kadhal-kottai-1996": {
    song: "Nalam Nalamariya Aaval", singers: "Deva, Agathiyan, S.P. Balasubrahmanyam & Anuradha Sriram", songReference: "https://music.apple.com/in/album/nalam-nalamariya-aval/1704758998?i=1704759004",
  },
  "minsara-kanavu-1997": {
    song: "Vennilave Vennilave", singers: "Hariharan & Sadana Sargam", songReference: "https://music.apple.com/in/album/vennilave-vennilave-vinnai/1705056444?i=1705057128",
  },
  "kadhalukku-mariyadhai-1997": {
    song: "Ennai Thalatta Varuvala", singers: "Hariharan, Bavatharini & Palani Bharathi", songReference: "https://music.apple.com/in/album/ennai-thalatta-varuvala/951413022?i=951413028",
  },
  "love-today-1997": {
    song: "Enna Azhagu Ethanai Azhagu", singers: "Shiva, Vairamuthu & S. P. Balasubrahmanyam", songReference: "https://music.apple.com/in/album/enna-azhagu-ethanai-azhagu/1861841390?i=1861841398",
  },
  "kadhal-mannan-1998": {
    song: "Unnai Paartha", singers: "S.P. Balasubrahmanyam", songReference: "https://music.apple.com/in/album/unnai-paartha/586977331?i=586977339",
  },
  "jeans-1998": {
    song: "Poovukkul", singers: "UnniKrishnan & Sujatha", songReference: "https://music.apple.com/in/album/poovukkul/686344080?i=686344302",
  },
  "unnidathil-ennai-koduthen-1998": {
    song: "Edho Oru Paatu (Female)", singers: "Kalaikumar, S.A. Rajkumar & Sujatha", songReference: "https://music.apple.com/us/song/1835794963",
  },
  "kadhalar-dhinam-1999": {
    song: "Roja Roja", singers: "A.R. Rahman, P. Unnikrishnan & Vaali", songReference: "https://music.apple.com/in/album/roja-roja-from-kadhalar-dhinam/1874972200?i=1874972212",
  },
  "thulladha-manamum-thullum-1999": {
    song: "Innisai Paadivarum (Male Vocals)", singers: "P. Unnikrishnan", songReference: "https://music.apple.com/in/album/innisai-paadivarum-male-vocals/948963992?i=948978059",
  },
  "amarkalam-1999": {
    song: "Unnodu Vaazhatha", singers: "Shalini", songReference: "https://music.apple.com/us/album/amarkalam-original-motion-picture-soundtrack-ep/1840650627",
  },
  "poovellam-kettuppar-1999": {
    song: "Chudithar Aninthu", singers: "Yuvan Shankar Raja, Hariharan & Sadhana Sargam", songReference: "https://music.apple.com/us/song/1730094223",
  },
  "sethu-1999": {
    song: "Enge Sellum Intha", singers: "Ilaiyaraaja", songReference: "https://www.youtube.com/watch?v=Er5gBC36B-8&t=856s",
  },
}
