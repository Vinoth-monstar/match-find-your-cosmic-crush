import { createFileRoute } from '@tanstack/react-router'
import { storage } from '@/lib/storage'

const expiry = 1797347622638
const tokenDigest = 'a89ac8f9edd8262d4352494189d26bf25d30c4a1c04f4e7419f03c6a0bff495b'
const clips: Readonly<Record<string, { size: number; sha256: string }>> = {
  "alaipayuthey": {
    "size": 125457,
    "sha256": "4ca3fb8a5c1d91a2ebe4027b5215fe1994f803a0ca44a63c66c01f4a973dbdde"
  },
  "kadhal": {
    "size": 124013,
    "sha256": "5e5f6762e7fb900f9f518529ed8bed141b21439b0cee80b06fea0707e1ccefcc"
  },
  "uyire": {
    "size": 128591,
    "sha256": "d592e8a876ecb7c1411824224474d97c711366809a179a5103b5949bed4997f0"
  },
  "ninety-six": {
    "size": 124078,
    "sha256": "b995b1418336712a3bb6e8dbd20bd760807a216730ce83d15e20e94ce51db07e"
  },
  "vinnai": {
    "size": 130534,
    "sha256": "1fe9de99daae0a05c24f443a7e974d0d02f63f80c4c295c11c085b47bb3d94ce"
  },
  "okkanmani": {
    "size": 127881,
    "sha256": "5afefb51f3f154d2bf984917017e2210be7a3012648a293261d5c960858ebd5c"
  },
  "minnale": {
    "size": 123739,
    "sha256": "2b5d9d4f16fb4820c8264403f5224df6a12241580033bf55665233f08d897b89"
  },
  "vaaranam": {
    "size": 124486,
    "sha256": "1b0fc2c2f3ac4078b4138141597764ac50af9ebb2687a325977f4b2ab15b5185"
  },
  "sillunu": {
    "size": 129555,
    "sha256": "4ab63777acd95695c3e878b160ed215ebd5e92446fb585b77d005adc98041a03"
  },
  "rajarani": {
    "size": 124362,
    "sha256": "f528d369a0321c15005d9c3f1ddd4b81f16704b9a9b61377aaa9a29deca3a7c0"
  },
  "thiruchitrambalam": {
    "size": 124366,
    "sha256": "68ec51f0082d633f98a74f25496cce92a56acaf60b97d1ad8b91babc6eeea621"
  },
  "bombay": {
    "size": 125567,
    "sha256": "75946183f9cae901d67880fe9b4216eb675245871644bde9527a90cb688cbaf8"
  },
  "with-love-2026": {
    "size": 122986,
    "sha256": "82d74e793cd06c4a464de869b882e795aa4df8cf0941b37303b683b01427cbc5"
  },
  "youth-2026": {
    "size": 124528,
    "sha256": "4070beaa7150e2b064396123ed6db65c1470de48ba4541c0898c63e34ad191e7"
  },
  "dude-2025": {
    "size": 125279,
    "sha256": "68aee4aca7ae58870a59ac61d7548565efcf40608ae5edc0382a0bc53981e30a"
  },
  "kiss-2025": {
    "size": 124387,
    "sha256": "5c63ac300522352cdee7a26af5b56ee7a0e418b80f7e6fcf3b5a7df10427d54b"
  },
  "kadhalikka-neramillai-2025": {
    "size": 123399,
    "sha256": "44ce25a739eac447c1d0df657259ac57a16fa98bea1110afaf24c0dfa6562769"
  },
  "dragon-2025": {
    "size": 123392,
    "sha256": "a86da27920f40bcdf6aa77ba73381ea978b6408b38cc922185e9b1ea424d31bd"
  },
  "nilavuku-en-mel-ennadi-kobam-2025": {
    "size": 127833,
    "sha256": "bd899ffaf48a38516a3a8ee82ec9fa1a8e8dd2ea578d46456fc048132a84d799"
  },
  "2k-love-story-2025": {
    "size": 126371,
    "sha256": "687aca80a378ced9a83e53e4dd14bf8db3c131dec99be4c52d093933450b969b"
  },
  "oho-enthan-baby-2025": {
    "size": 125125,
    "sha256": "858a58dee3c1a57c8eaf69ad7d2dbefbc5e3937380da4d165051cd9a890c2693"
  },
  "lover-2024": {
    "size": 124176,
    "sha256": "593e42eb1a49961011cbf128a9dc3a34b1b012b48f4ffd0aab229a88475f80a1"
  },
  "romeo-2024": {
    "size": 124388,
    "sha256": "aa439784efe286e57935b2041db2726fea7d22e5eeddf6afaabb35140faedf40"
  },
  "dada-2023": {
    "size": 123651,
    "sha256": "d2fbc115ebe8da33614e259a1b7b52c0dc7fea32e83d4cb05e22ed4b5c0ea182"
  },
  "good-night-2023": {
    "size": 125539,
    "sha256": "1373f596f850f04a87954a11ca85aa6d3981c31ffa203af86e242372a8c1bc26"
  },
  "joe-2023": {
    "size": 123282,
    "sha256": "770c32c525ea4ca1c00687f796ede2c645f8a79de2b3491e748d37e110849b75"
  },
  "irugapatru-2023": {
    "size": 125561,
    "sha256": "66736af90032c4b283d7de7dc7917fce8cf87126925df55b48941aca687ea16a"
  },
  "adiyae-2023": {
    "size": 125919,
    "sha256": "2659406bc2041f5ff963f58aeccb3fe5a63efa92e825c581410e908099c92dad"
  },
  "love-today-2022": {
    "size": 124541,
    "sha256": "5c64df26f1886920f12ca99b4b064ff09e311cab2f57958bdcd10caf5d0c69da"
  },
  "mudhal-nee-mudivum-nee-2022": {
    "size": 123268,
    "sha256": "526daa02b1aa4b1e2cc6d6b4f6f17fca2af542bd1a1ce614ddcac4e7abff73b1"
  },
  "kaathuvaakula-rendu-kaadhal-2022": {
    "size": 122057,
    "sha256": "49bba0898f28baec4a5fa443247c5d641f2713b996adfd4529dd87255280a8f4"
  },
  "nitham-oru-vaanam-2022": {
    "size": 126025,
    "sha256": "4301e6020322ea5471ef5ce5b9db308d9e057f0b368f154da6c6ff149819ec44"
  },
  "sita-ramam-2022": {
    "size": 124958,
    "sha256": "96b0acc6ff4b1a85e854e63b4b97ab470044eabc513c09ad690db8376ae4522d"
  },
  "bachelor-2021": {
    "size": 122104,
    "sha256": "733a98fb32d33c7cf29db184d6e45c899741d03e78f2657408dbc5f2cae79d7d"
  },
  "oh-my-kadavule-2020": {
    "size": 124034,
    "sha256": "7eddcb7b38860b1851a3f9e7489e89ec36caf03d4cf9b3d2d1bdd8404ce5f6ab"
  },
  "kannum-kannum-kollaiyadithaal-2020": {
    "size": 122320,
    "sha256": "ac15ac1720e2e7cdf79f931417fae57914f7dd0fffc4613087ac2c51e69474d5"
  },
  "angadi-theru-2010": {
    "size": 123625,
    "sha256": "a623ee379e951a93c064ce5724d6600bdb488ce33b219cb4ff562641c5af2c2f"
  },
  "paiyaa-2010": {
    "size": 125970,
    "sha256": "b5a8c5818a1f97e00ad015181c85d5b0d78055ab1e38c0b0953b7c5e38f21c44"
  },
  "madrasapattinam-2010": {
    "size": 125970,
    "sha256": "c56a2d30131fd1fb697352b9aee4cb56331740398f46a23e17387126d00b98da"
  },
  "boss-engira-baskaran-2010": {
    "size": 124330,
    "sha256": "d5f18c618874e63c5d5d74b406574ebd3c248e78d8fa5b323564949af17ecf28"
  },
  "mynaa-2010": {
    "size": 122582,
    "sha256": "b6502e08f55dcb9d35e03fc3aab2c45ac83bf38041a6b320ec8ee3e4307399b6"
  },
  "engeyum-kadhal-2011": {
    "size": 128728,
    "sha256": "cc3d8b605a6d07641f0b00a6ecf3241937c05f088b861d47bcabbf8696edcff3"
  },
  "180-2011": {
    "size": 124695,
    "sha256": "442ce8b7649f3c37c52ec3f5f81041afa1661b686474de66cf49c2e2a4a8155e"
  },
  "engaeyum-eppothum-2011": {
    "size": 126586,
    "sha256": "4f3d3d009a5e1a2c5ad96a35a10f7a6dfae4af92259766b47a4cfa09d93593fa"
  },
  "3-2012": {
    "size": 124400,
    "sha256": "c02347072303048bfe1150ee4e671fb6c510a305c4bc88558179552a992b10e0"
  },
  "kadhalil-sodhappuvadhu-yeppadi-2012": {
    "size": 128494,
    "sha256": "444e1823e4e53455aaafa96e0dbe7776f453f533ca341538173f2efad1bba2b2"
  },
  "oru-kal-oru-kannadi-2012": {
    "size": 124066,
    "sha256": "d7dd92382f7f66249f1d1e65476a781d18416965ec146777e9bafa1c57f6f3f0"
  },
  "podaa-podi-2012": {
    "size": 122070,
    "sha256": "6e6f51f9a00955e0894294fa0ab0170bc89fd0a5e46e0f15a32b47afe0e25e5d"
  },
  "neethaane-en-ponvasantham-2012": {
    "size": 124519,
    "sha256": "0252179b344d9a879f010eb1faf4766a38b51c7694751c82a2b77209dd5414be"
  },
  "kumki-2012": {
    "size": 124116,
    "sha256": "3cff5323c7539e1038b63192938926584606b5f0eb2f37e052be7e2c896eb9f5"
  },
  "kadal-2013": {
    "size": 122006,
    "sha256": "fea2484c14b37e4844387d84f9c4ed442244ce2a477a669c840c2dab4ea4efc6"
  },
  "maryan-2013": {
    "size": 123700,
    "sha256": "fac583f7758a82a33e884d75d119a19b213c27fc129cbeacc3284c0429d80b0b"
  },
  "varuthapadatha-valibar-sangam-2013": {
    "size": 126718,
    "sha256": "116c85b6e5894b09b66412ed21afcae1896829bcce390c6fa03878d3d0365ebe"
  },
  "cuckoo-2014": {
    "size": 123858,
    "sha256": "44aadabf5aa912d8539dc6b1cfd6fb7b8cbc68f0926731bdf9521d5a609282a6"
  },
  "vaayai-moodi-pesavum-2014": {
    "size": 124395,
    "sha256": "d7442fc9ef2eece1434468d1f93bdde3765c8898eaf081473ff7ce8f50ff612d"
  },
  "thirumanam-enum-nikkah-2014": {
    "size": 124762,
    "sha256": "900f109b4b98945e85022a78747f1cbfd84a49d826412b366699f01734974be0"
  },
  "amara-kaaviyam-2014": {
    "size": 124603,
    "sha256": "624da048e49dab09cdb6ba367803783810c568af1e68c53fe220c60d4c14b0f3"
  },
  "naanum-rowdy-dhaan-2015": {
    "size": 121999,
    "sha256": "6ed029ac2158cfe04db910903113420c94541e1842c93e28664856214322ead6"
  },
  "kadhalum-kadandhu-pogum-2016": {
    "size": 124560,
    "sha256": "fdb72bc281cd673605fdbce56e9d12316e4237550924786ad9f134431cbb9ec9"
  },
  "achcham-yenbadhu-madamaiyada-2016": {
    "size": 123719,
    "sha256": "7aca60fba79122084c2ab0226c1718f10b1b8edfbc7fcb4b58dd73ca10c1eb4c"
  },
  "remo-2016": {
    "size": 127712,
    "sha256": "28a3b7ce7c4631068413848e6d7cce66d57a0bb2c9675289b39032861de208ed"
  },
  "kaatru-veliyidai-2017": {
    "size": 124602,
    "sha256": "9450380d5323df6be130c8f4148d5f4973d94e5c7531090f97edac921e20e81b"
  },
  "meesaya-murukku-2017": {
    "size": 124552,
    "sha256": "03fd5b378c3d36c7bbbdb669780c6fd36c8d0dffda2653453b89e14dfd5d6fcc"
  },
  "pyaar-prema-kaadhal-2018": {
    "size": 123118,
    "sha256": "7d07d7646411957e31b286a4204396a05d134f8deceaab599b37321a50aaf71c"
  },
  "ispade-rajavum-idhaya-raniyum-2019": {
    "size": 125536,
    "sha256": "645636a8cb3ba59033e1731d948553aa10ce9b557b7bf6ce550a3dbbe1c7c4db"
  },
  "sillu-karuppatti-2019": {
    "size": 124378,
    "sha256": "ffa818ba652eb746ee6dbff30625150f65a75ca87c88b599aa9a77f7c89f7885"
  },
  "kushi-2000": {
    "size": 122848,
    "sha256": "f04ee6eb2736ae73966165efca7b52ee221e794641b9b199c69d50bdf415ac9a"
  },
  "rhythm-2000": {
    "size": 125655,
    "sha256": "67bf0a0636703ee1fc4dc2859e3e66a2e7a3f2e26f00c85d137c326264280fca"
  },
  "kandukondain-kandukondain-2000": {
    "size": 126080,
    "sha256": "edf0fb03018cb50f09032f3629b7cd4c2e32298bf07def8cee2f6a42029ef36c"
  },
  "priyamaanavale-2000": {
    "size": 126205,
    "sha256": "8eaa7d068951719bb182e4b2e3cd610e3154d7de4bb4891ee6a4923dde97be32"
  },
  "dumm-dumm-dumm-2001": {
    "size": 127350,
    "sha256": "484bd62440424dd1f8fc3be10d4aabe75efa820ca64b6d137a1e87533a23fef6"
  },
  "poovellam-un-vasam-2001": {
    "size": 125177,
    "sha256": "ec5493205b525147e74dd7e3fb40cdb1bb25e77de6eec47e85e8eb24e222e2b7"
  },
  "majunu-2001": {
    "size": 130131,
    "sha256": "6f84fa2336cb2f6d4cf5ee6bf3530d463c7c678ba586b4922747351969833728"
  },
  "12b-2001": {
    "size": 125411,
    "sha256": "58eb08175511ca1dcc2b04e2c2f7c011aefaadf65af7ba73183993be4b794c12"
  },
  "chocolate-2001": {
    "size": 123072,
    "sha256": "3e9ec7088b69abe59d1c90f75c7adf250c916aa7f811be7d8964e3e13bba9a2c"
  },
  "shahjahan-2001": {
    "size": 127706,
    "sha256": "2de454ab8262874d33d45e19ba1d3e1138ed3156460708dcddd0697ee9d0cd5c"
  },
  "roja-kootam-2002": {
    "size": 126248,
    "sha256": "026700947fc379c434f233f0f24bcb4db897b3dcba285890594251463f5a76ab"
  },
  "youth-2002": {
    "size": 124880,
    "sha256": "3a25f5a4a04cfc35a142a6d8957205091cc4f4a5ea489ced44a77fece1e4f6b4"
  },
  "april-maadhathil-2002": {
    "size": 127548,
    "sha256": "0e1ffd7fd12efcf46861f6a3fcef7a2c5dc4b59f4b1cab537cc37f82480366ce"
  },
  "mounam-pesiyadhe-2002": {
    "size": 124941,
    "sha256": "5c17739c883afc93e46c2bc313c9bbf3c62ff2ee10139bdceb5e1eb6b6ec3710"
  },
  "kadhal-virus-2002": {
    "size": 122166,
    "sha256": "12a4cb7b42e6fb37815cff89ec4ff41f0bf60cc30b697a338b8430beb8bd38ed"
  },
  "kaadhal-kondein-2003": {
    "size": 124227,
    "sha256": "4118c1a0ac272b733bf6d93736c346952448a08b41a4c41fd6ffe5d68239eac6"
  },
  "boys-2003": {
    "size": 122124,
    "sha256": "b7cfe8242543db10cde9ecae26e9261a6fcdc7ab14fc8db99c259d89204cfe3e"
  },
  "jay-jay-2003": {
    "size": 123880,
    "sha256": "d580989a6d0304a62de7c0bccb38569fafccb7bd24e7f760d46d3da3d44b6b08"
  },
  "autograph-2004": {
    "size": 124457,
    "sha256": "a8439bf51f48c2fdcb8db88ddedd6d0b682a6fba6a766912e44442366258776b"
  },
  "7g-rainbow-colony-2004": {
    "size": 127492,
    "sha256": "1577e8fba8495ba0427ab5077bb87d60ba4f2525a45bed36409fdaf8fc0fb784"
  },
  "perazhagan-2004": {
    "size": 123852,
    "sha256": "31474a5031c054ed96b3168cdd0a77cb8627e0b9b2d9c10d84c837d9f9dba0ba"
  },
  "ullam-ketkumae-2005": {
    "size": 124079,
    "sha256": "adb86e5c406b6414f308142e06b54ad96cf9c1fa193fc984dc985f2e76594e78"
  },
  "sachien-2005": {
    "size": 127771,
    "sha256": "32b648e5868d1e1b52115eda477d4d0e02a214b301bc25aee6f8ab71c58427de"
  },
  "ghajini-2005": {
    "size": 137882,
    "sha256": "464dc75e8a78db2fea453cd8311cf05fbc71efba96379a7566c7b69a2469d937"
  },
  "oru-kalluriyin-kathai-2005": {
    "size": 124141,
    "sha256": "55c7744565f5ab7f72a55e0ab0dc12755a3f1a628e643308c6439e3036c5cd73"
  },
  "kanda-naal-mudhal-2005": {
    "size": 129487,
    "sha256": "b9a0680996e002ffc5f8cf85bd2223fa63124e31794f3a54b9e31bd7f5c1c579"
  },
  "unakkum-enakkum-2006": {
    "size": 125285,
    "sha256": "ef7db1c2ce2edfbbbb67d165745fa7e16af3f7687df6db091383257c28dcfff9"
  },
  "vallavan-2006": {
    "size": 126462,
    "sha256": "6134f1630cc02531d96be1926a255678e6f5ba150939dd4dc249ad0f36a28dfc"
  },
  "mozhi-2007": {
    "size": 123838,
    "sha256": "af46c1138f513122c27add624700afe0679a3aecc5e4f1573242a8ab4b15c4ef"
  },
  "unnale-unnale-2007": {
    "size": 128052,
    "sha256": "33b1eed51d9a6dc5caff2eff9dce45f15520681f9b53791aa2e42fe2685837c3"
  },
  "yaaradi-nee-mohini-2008": {
    "size": 127307,
    "sha256": "ef71e1ae0aa89b390084a7f50a9174aed2a8d004773ef86333b04435c18d6b79"
  },
  "santosh-subramaniam-2008": {
    "size": 128117,
    "sha256": "6efb1315b36ae85f1169e02007ebde757150c546d36207d710dd5dd4b0c3e98e"
  },
  "siva-manasula-sakthi-2009": {
    "size": 126080,
    "sha256": "f12abd992093acf165cd9afc56a6e9da56bfbdbce4654eabfcd4dc0d0ef9a156"
  },
  "kanden-kadhalai-2009": {
    "size": 129681,
    "sha256": "326f087cd5cf98be8aeac5eda5653857c4e3bb68da4a1ef633884d15b1c69de7"
  },
  "alaigal-oivathillai-1981": {
    "size": 125231,
    "sha256": "0626aed50bfd7e6934cdff8117450fa069f705b7c0ead565dfc3ddf456867f15"
  },
  "panneer-pushpangal-1981": {
    "size": 124371,
    "sha256": "514a30ecf11af582e6b8512d0f1369f5279528c11853b5757b537be84a6e58a0"
  },
  "moondram-pirai-1982": {
    "size": 130065,
    "sha256": "209f9ff16ea47051929ed2691b9e50e766d1d037b191bf97f5eaae01ad91b90d"
  },
  "payanangal-mudivathillai-1982": {
    "size": 124393,
    "sha256": "15243cde925bf174c1219771a2e4838545d56cfc7f509b90537efadd2d6580f5"
  },
  "ninaivellam-nithya-1982": {
    "size": 124579,
    "sha256": "5a4347a236775f1eb1980b27fd7ca12dff2f0fe41eb30d05adf170d2d62bec98"
  },
  "mouna-ragam-1986": {
    "size": 124290,
    "sha256": "90e9a3e35d5474250f8cdddcdee9b8b6c8903fb6ebf070f42c18179aef596361"
  },
  "punnagai-mannan-1986": {
    "size": 126590,
    "sha256": "4e7535f60137d856e961f1890964916801add3a947afecef19ad495fbe7f94b2"
  },
  "kadalora-kavithaigal-1986": {
    "size": 123675,
    "sha256": "43bfed8b4774caad22ce456b9450c1561d691c4dee0660070272f576b5dd4d02"
  },
  "keladi-kanmani-1990": {
    "size": 121936,
    "sha256": "33031c36b8d752baf54dce432a1e4bdfd715def747b6ae7f56ee68566f1a8e19"
  },
  "idhayam-1991": {
    "size": 126546,
    "sha256": "b99839b9aa7d4ff1c70b9ea365b3b7d2af50aca3c53342238cdc5375303a1faf"
  },
  "chinna-thambi-1991": {
    "size": 124256,
    "sha256": "aa31076b458d6ed186d7a3b51fafc96b98c2151e751e85245742668a6cf6468e"
  },
  "gunaa-1991": {
    "size": 124440,
    "sha256": "ee43653875228e28cbd80a16080735158dfb3075416504a381110c9ccfde501f"
  },
  "roja-1992": {
    "size": 124365,
    "sha256": "49f5348da3a6609503ff0e57a565fb52e7836e19e075a2a101c61832d43c7c4f"
  },
  "kadhalan-1994": {
    "size": 124800,
    "sha256": "ddf5edef9f1027be3b8417157347dc625b2bc0fa4a4e1faf01424c72be639d91"
  },
  "duet-1994": {
    "size": 122437,
    "sha256": "243b65b1ed5a9c6d91744690d311f11aa2d0a2a027ccaa99643dc3fa3e436049"
  },
  "may-madham-1994": {
    "size": 124241,
    "sha256": "4b5c4bcafd8fe8642b239858798aa8eff2cc56a6210ee589487c4c7a665a774e"
  },
  "poove-unakkaga-1996": {
    "size": 125285,
    "sha256": "68dae42f7eb2f18b8960209f058f5c4d422000daf539399be645746b0c5a8653"
  },
  "kadhal-desam-1996": {
    "size": 124367,
    "sha256": "9d35c0580705b3dd27b57c642d99020e75e6b3f39f52d7bee51fb257cfe74718"
  },
  "kadhal-kottai-1996": {
    "size": 122618,
    "sha256": "f6275e041fbb4e65d5dfe3f95817ef0db44373392f25dbec77dd856e1eee22b3"
  },
  "minsara-kanavu-1997": {
    "size": 122725,
    "sha256": "83d89938aac01fcdb0d3e15271c5c56818fac8dc7d6c80294b72fbecfc004200"
  },
  "kadhalukku-mariyadhai-1997": {
    "size": 126972,
    "sha256": "eb64bf5c232d2f0054066bdb8ea3e42ed150da006e35a3d78a71fe35572667d3"
  },
  "love-today-1997": {
    "size": 123932,
    "sha256": "5d74599f8dcadf01a8cbc4889f51976c07a6b9a123a8fbb71039721ebb48a373"
  },
  "kadhal-mannan-1998": {
    "size": 126056,
    "sha256": "da3c99c35ff2772cc4f5ceb4cfcc2de9a62f1e5a6986fc69e3308f31467981b6"
  },
  "jeans-1998": {
    "size": 123833,
    "sha256": "f3ce8615a81509b282d358b7fad30816133052f24dfdd71f7a1315b6d84f09b5"
  },
  "unnidathil-ennai-koduthen-1998": {
    "size": 124755,
    "sha256": "5786b95a005f513fb943b85b8a86f05060dab5314c834e271a2d1fdd58eadc45"
  },
  "kadhalar-dhinam-1999": {
    "size": 124460,
    "sha256": "4c355ede66866cfcb49ac50bf69b0259eae059d427e285f97ea8b3598c600e8f"
  },
  "thulladha-manamum-thullum-1999": {
    "size": 122526,
    "sha256": "7371b679c3893a1fd67556525d4aa64870dd9a5aac163abcd0c8dae93d6cfcd1"
  },
  "amarkalam-1999": {
    "size": 123881,
    "sha256": "f1c5d349145047e149833dac2f80d96c5ad207beac76812ae28dac05e04ce1af"
  },
  "poovellam-kettuppar-1999": {
    "size": 124219,
    "sha256": "b172163cd538105f715c9a3f076c2d95cd828aef011962a10ae229b939b92483"
  },
  "sethu-1999": {
    "size": 124122,
    "sha256": "35a5749a56262238e41e3d38c689d4d54671a588995359e79494b226134e1544"
  }
}

async function sha256(data: ArrayBuffer | Uint8Array<ArrayBuffer>) {
  const hash = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('')
}

export const Route = createFileRoute('/api/soundtrack-import')({
  server: {
    handlers: {
      PUT: async ({ request }) => {
        if (process.env.MONSTARX_PREVIEW !== '1' || Date.now() >= expiry) return new Response(null, { status: 404 })
        const auth = request.headers.get('Authorization') ?? ''
        if (!/^Bearer [a-f0-9]{64}$/.test(auth) || await sha256(new TextEncoder().encode(auth.slice(7))) !== tokenDigest) {
          return new Response(null, { status: 404 })
        }
        const film = request.headers.get('X-Film-Id') ?? ''
        if (!Object.hasOwn(clips, film)) return new Response(null, { status: 400 })
        const clip = clips[film]
        if (Number(request.headers.get('Content-Length')) !== clip.size || request.headers.get('Content-Type') !== 'audio/mp4') {
          return new Response(null, { status: 400 })
        }
        const audio = await request.arrayBuffer()
        if (audio.byteLength !== clip.size || await sha256(audio) !== clip.sha256) return new Response(null, { status: 422 })
        const key = 'public/media/cinema/soundtracks/' + film + '.m4a'
        try {
          const existing = await storage.get(key)
          if (existing) {
            const existingBytes = await new Response(existing.body).arrayBuffer()
            const same = await sha256(existingBytes) === clip.sha256
            return Response.json({ film, sha256: clip.sha256 }, { status: same ? 200 : 409 })
          }
          const saved = await storage.put(key, audio, { contentType: 'audio/mp4' })
          if (saved.key !== key || saved.size !== clip.size) return new Response(null, { status: 502 })
          return Response.json({ film, sha256: clip.sha256 }, { status: 201 })
        } catch {
          return new Response(null, { status: 502 })
        }
      },
    },
  },
})
