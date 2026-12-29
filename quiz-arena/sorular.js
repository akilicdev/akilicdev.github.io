// Quiz Arena soru bankası
// Başlık: #kategori zorluk (1 kolay, 2 orta, 3 zor, 4 çok zor)
// Soru: metin|DOĞRU|yanlış|yanlış|yanlış|isteğe bağlı açıklama   (şıkları oyun karıştırır)
const SORU_METNI=`
#astronomi 1
Güneş'e en yakın gezegen hangisidir?|Merkür|Venüs|Mars|Dünya
Güneş Sistemi'nin en büyük gezegeni hangisidir?|Jüpiter|Satürn|Neptün|Uranüs
Dünya'nın doğal uydusu hangisidir?|Ay|Titan|Europa|Phobos
"Kızıl Gezegen" diye anılan gezegen hangisidir?|Mars|Venüs|Jüpiter|Merkür
Güneş nasıl bir gök cismidir?|Yıldız|Gezegen|Uydu|Kuyruklu yıldız
Halkalarıyla en çok bilinen gezegen hangisidir?|Satürn|Mars|Venüs|Merkür
Dünya Güneş çevresinde bir turu ne kadar sürede tamamlar?|1 yıl|1 gün|1 ay|10 yıl
Dünya kendi çevresinde bir turu ne kadar sürede tamamlar?|1 gün|1 ay|1 yıl|1 hafta
Ay kendi ışığını nereden alır?|Güneş'ten yansıtır|Kendi üretir|Yıldızlardan|Dünya'dan
#astronomi 2
Güneş Sistemi'nde kaç gezegen vardır?|8|7|9|10
Dünya'nın içinde bulunduğu gökadanın adı nedir?|Samanyolu|Andromeda|Sombrero|Üçgen
Ay, Dünya ile Güneş arasına girdiğinde ne olur?|Güneş tutulması|Ay tutulması|Dolunay|Meteor yağmuru
Güneş'e uzaklıkta Dünya kaçıncı gezegendir?|Üçüncü|İkinci|Dördüncü|Beşinci
Güneş'e en uzak gezegen hangisidir?|Neptün|Uranüs|Satürn|Plüton
2006'da gezegenlikten çıkarılan gök cismi hangisidir?|Plüton|Eris|Ceres|Sedna
Halley neyin adıdır?|Kuyruklu yıldız|Gezegen|Uydu|Takımyıldız
Kutup Yıldızı hangi yönü gösterir?|Kuzey|Güney|Doğu|Batı
Büyükayı nedir?|Takımyıldız|Gezegen|Gökada|Uydu
Güneş Sistemi'nin en sıcak gezegeni hangisidir?|Venüs|Merkür|Mars|Jüpiter
#astronomi 3
Satürn'ün en büyük uydusu hangisidir?|Titan|Ganymede|Europa|Triton
Olympus Mons yanardağı hangi gezegendedir?|Mars|Venüs|Merkür|Dünya
Triton hangi gezegenin uydusudur?|Neptün|Uranüs|Satürn|Jüpiter
Halley kuyruklu yıldızı yaklaşık kaç yılda bir görülür?|76|10|33|150
Güneş ışığı Dünya'ya yaklaşık kaç dakikada ulaşır?|8|1|30|60
Ay'ın evreleri yaklaşık kaç günde tamamlanır?|29,5|7|15|45
Asteroit kuşağı hangi iki gezegen arasındadır?|Mars ve Jüpiter|Dünya ve Mars|Jüpiter ve Satürn|Venüs ve Dünya
Yan yatmış biçimde dönen gezegen hangisidir?|Uranüs|Neptün|Mars|Satürn
Jüpiter'deki dev fırtınanın adı nedir?|Büyük Kırmızı Leke|Kara Göz|Mavi Girdap|Altın Halka
#astronomi 4
Güneş'ten sonra Dünya'ya en yakın yıldız hangisidir?|Proxima Centauri|Sirius|Vega|Barnard Yıldızı
Gece gökyüzünün en parlak yıldızı hangisidir?|Sirius|Kutup Yıldızı|Betelgeuse|Vega
Kendi çevresinde dönüşü yörünge turundan uzun süren gezegen hangisidir?|Venüs|Mars|Uranüs|Satürn
Jüpiter'in 1610'da Galileo'nun gözlediği dört büyük uydusundan biri hangisidir?|Callisto|Titan|Triton|Charon
Güneş en çok hangi elementten oluşur?|Hidrojen|Helyum|Demir|Oksijen
Mars'ın iki uydusu hangileridir?|Phobos ve Deimos|Io ve Europa|Titan ve Rhea|Ariel ve Miranda
Güneş Sistemi'nin en büyük uydusu hangisidir?|Ganymede|Titan|Ay|Callisto
Yıldızların yüzeyinden kaçan parçacık akışına Güneş için ne denir?|Güneş rüzgârı|Güneş lekesi|Güneş taçı|Kozmik toz
Bir parsek yaklaşık kaç ışık yılıdır?|3,26|1|10|0,5
#bilim 1
Suyun kimyasal formülü nedir?|H₂O|CO₂|O₂|NaCl
Saf su deniz seviyesinde kaç derecede kaynar?|100 °C|80 °C|90 °C|120 °C
Sıcaklığı ölçen alet hangisidir?|Termometre|Barometre|Anemometre|Voltmetre
Düşen elma hikâyesiyle anılan bilim insanı kimdir?|Isaac Newton|Albert Einstein|Galileo Galilei|Nikola Tesla
Buz, suyun hangi hâlidir?|Katı|Sıvı|Gaz|Plazma
Hangisi maddenin hâllerinden biridir?|Gaz|Isı|Işık|Ses
Mıknatıs hangisini çeker?|Demir|Tahta|Cam|Plastik
Suyun donma noktası deniz seviyesinde kaç derecedir?|0 °C|−10 °C|4 °C|10 °C
Mikroskop ne için kullanılır?|Küçük cisimleri görmek|Yıldızlara bakmak|Ses kaydetmek|Ağırlık ölçmek
Teleskop ne için kullanılır?|Uzak cisimleri görmek|Hücre incelemek|Sıcaklık ölçmek|Yazı yazmak
Sofra tuzunun kimyasal adı nedir?|Sodyum klorür|Kalsiyum karbonat|Karbondioksit|Sodyum hidroksit
Kimyasal simgesi C olan element hangisidir?|Karbon|Alüminyum|Mangan|Kobalt
Kimyasal simgesi O olan element hangisidir?|Oksijen|Lityum|Krom|Kükürt
Kimyasal simgesi H olan element hangisidir?|Hidrojen|Alüminyum|Helyum|Radon
#bilim 2
Altının kimyasal simgesi nedir?|Au|Ag|Al|Ar
Demirin kimyasal simgesi nedir?|Fe|De|Ir|Pb
Görelilik kuramını kim geliştirdi?|Albert Einstein|Niels Bohr|Isaac Newton|Max Planck
"Türlerin Kökeni" kitabını kim yazdı?|Charles Darwin|Gregor Mendel|Carl Linnaeus|Louis Pasteur
25 °C'de saf suyun pH değeri kaçtır?|7|0|5|14
Kuvvetin SI birimi nedir?|Newton|Joule|Watt|Pascal
Işık boşlukta saniyede yaklaşık kaç kilometre yol alır?|300.000|30.000|3.000|3.000.000
Polonyum ve radyumu eşi Pierre ile birlikte kim keşfetti?|Marie Curie|Rosalind Franklin|Ada Lovelace|Lise Meitner
1869'da periyodik tabloyu yayımlayan Rus kimyager kimdir?|Dmitri Mendeleyev|Mihail Lomonosov|İvan Pavlov|Andrey Saharov
Hücrede enerji üretiminin büyük kısmı nerede gerçekleşir?|Mitokondri|Ribozom|Golgi cisimciği|Lizozom
Elektriksel direncin birimi nedir?|Ohm|Volt|Amper|Watt
Gümüşün kimyasal simgesi nedir?|Ag|Au|Si|Gm
Suyu oluşturan iki element hangileridir?|Hidrojen ve oksijen|Karbon ve oksijen|Azot ve hidrojen|Sodyum ve klor
Uçan balonlarda kullanılan yanmaz gaz hangisidir?|Helyum|Hidrojen|Metan|Oksijen
Kurşun kalemin ucu neyden yapılır?|Grafit|Kurşun|Kömür|Çinko
Elmas hangi elementten oluşur?|Karbon|Silisyum|Demir|Bor
Ses hangi ortamda yayılamaz?|Boşlukta|Suda|Havada|Çelikte
Paslanma demirin neyle tepkimesidir?|Oksijen|Helyum|Azot|Altın
Kaldıraç ilkesiyle "Bana bir dayanak noktası verin" sözü kime atfedilir?|Arşimet|Pisagor|Öklid|Galileo
"Evreka" diye haykırdığı anlatılan bilim insanı kimdir?|Arşimet|Newton|Kopernik|Tales
Hangisi asittir?|Sirke|Sabun|Çamaşır sodası|Kireç suyu
Kimyasal simgesi Ca olan element hangisidir?|Kalsiyum|Fosfor|Magnezyum|Klor
Kimyasal simgesi Na olan element hangisidir?|Sodyum|Çinko|Krom|Azot
Kimyasal simgesi Cu olan element hangisidir?|Bakır|İyot|Çinko|Hidrojen
Kimyasal simgesi Zn olan element hangisidir?|Çinko|Krom|Neon|Antimon
Kimyasal simgesi Al olan element hangisidir?|Alüminyum|Çinko|Radon|Bor
Kimyasal simgesi N olan element hangisidir?|Azot|Alüminyum|Mangan|Magnezyum
Kimyasal simgesi He olan element hangisidir?|Helyum|Hidrojen|Flor|Mangan
Kimyasal simgesi Ne olan element hangisidir?|Neon|Çinko|Fosfor|Radon
Kimyasal simgesi Cl olan element hangisidir?|Klor|Kurşun|Karbon|Krom
Kimyasal simgesi U olan element hangisidir?|Uranyum|Platin|Helyum|Kurşun
Kimyasal simgesi Li olan element hangisidir?|Lityum|Mangan|Bakır|Çinko
Atom numarası 1 olan element hangisidir?|Hidrojen|Sodyum|Karbon|Neon
Atom numarası 2 olan element hangisidir?|Helyum|Hidrojen|Azot|Alüminyum
Atom numarası 6 olan element hangisidir?|Karbon|Helyum|Neon|Hidrojen
Atom numarası 8 olan element hangisidir?|Oksijen|Helyum|Gümüş|Azot
#bilim 3
Atom numarası 26 olan element hangisidir?|Demir|Bakır|Kalsiyum|Çinko
Kimyasal simgesi W olan element hangisidir?|Tungsten|Vanadyum|Titanyum|Zirkonyum
Aşağıdaki bazlardan hangisi RNA'da bulunur, DNA'da normalde bulunmaz?|Urasil|Adenin|Guanin|Sitozin
Mutlak sıfır kaç santigrat derecedir?|−273,15|−100|−212,55|−459,67
Evrende en bol bulunan element hangisidir?|Hidrojen|Oksijen|Karbon|Demir
Oda sıcaklığında sıvı olan metal hangisidir?|Cıva|Kurşun|Kalay|Çinko
Potasyumun kimyasal simgesi nedir?|K|P|Po|Pt
Elektromanyetik dalgaların varlığını deneyle kanıtlayan fizikçi kimdir?|Heinrich Hertz|Michael Faraday|Alessandro Volta|Georg Ohm
DNA'nın çift sarmal modelini 1953'te hangi ikili yayımladı?|Watson ve Crick|Curie ve Becquerel|Bohr ve Rutherford|Hubble ve Lemaître
Kimyasal simgesi Sn olan element hangisidir?|Kalay|Sodyum|Antimon|Silisyum
Bezelyelerle kalıtım yasalarını bulan bilim insanı kimdir?|Gregor Mendel|Charles Darwin|Louis Pasteur|Robert Hooke
Radyoaktivitenin birimi Becquerel neyi sayar?|Saniyedeki bozunmayı|Enerjiyi|Işık şiddetini|Kütleyi
Enerjinin SI birimi nedir?|Joule|Newton|Pascal|Kelvin
Gücün SI birimi nedir?|Watt|Joule|Volt|Tesla
Basıncın SI birimi nedir?|Pascal|Newton|Kelvin|Hertz
Frekansın SI birimi nedir?|Hertz|Desibel|Lümen|Ohm
Ses şiddeti düzeyi hangi birimle ifade edilir?|Desibel|Hertz|Lüks|Kalori
Güneş merkezli modeli 1543'te yayımlayan gök bilimci kimdir?|Kopernik|Batlamyus|Kepler|Tycho Brahe
Katıdan doğrudan gaza geçişe ne denir?|Süblimleşme|Yoğuşma|Erime|Buharlaşma
Periyodik tabloda neon hangi gruptadır?|Soy gazlar|Halojenler|Alkali metaller|Lantanitler
Kimyasal simgesi S olan element hangisidir?|Kükürt|Bizmut|Hidrojen|Karbon
Kimyasal simgesi P olan element hangisidir?|Fosfor|Kobalt|İyot|Cıva
Kimyasal simgesi I olan element hangisidir?|İyot|Kükürt|Neon|Fosfor
Kimyasal simgesi Mg olan element hangisidir?|Magnezyum|Oksijen|Klor|Neon
Kimyasal simgesi Pb olan element hangisidir?|Kurşun|Bakır|Flor|Klor
Kimyasal simgesi Hg olan element hangisidir?|Cıva|Kalsiyum|Neon|Nikel
Kimyasal simgesi Ni olan element hangisidir?|Nikel|İyot|Kobalt|Kalsiyum
Kimyasal simgesi Pt olan element hangisidir?|Platin|Kükürt|Neon|Kurşun
Kimyasal simgesi Cr olan element hangisidir?|Krom|Kadmiyum|Antimon|Hidrojen
Kimyasal simgesi Co olan element hangisidir?|Kobalt|Radon|Çinko|Bakır
Kimyasal simgesi F olan element hangisidir?|Flor|Azot|Sodyum|Radon
Kimyasal simgesi B olan element hangisidir?|Bor|Flor|Karbon|Azot
Atom numarası 7 olan element hangisidir?|Azot|Altın|Helyum|Neon
Atom numarası 10 olan element hangisidir?|Neon|Helyum|Oksijen|Uranyum
Atom numarası 11 olan element hangisidir?|Sodyum|Kalsiyum|Hidrojen|Neon
Atom numarası 20 olan element hangisidir?|Kalsiyum|Gümüş|Karbon|Hidrojen
#bilim 4
Avogadro sayısı yaklaşık kaçtır?|6,02 × 10²³|3,14 × 10²³|9,81 × 10²³|1,60 × 10¹⁹
Hangi parçacığın elektrik yükü yoktur?|Nötron|Proton|Elektron|Pozitron
Maddenin en düşük sıcaklıklarda aldığı Bose-Einstein yoğunlaşması ilk kez hangi yıl elde edildi?|1995|1925|1969|2012
Atom numarası 118 olan element hangisidir?|Oganesson|Tennessin|Moskovyum|Flerovyum
Schrödinger'in ünlü düşünce deneyinde hangi hayvan vardır?|Kedi|Köpek|Fare|Tavşan
Belirsizlik ilkesiyle tanınan fizikçi kimdir?|Werner Heisenberg|Niels Bohr|Paul Dirac|Enrico Fermi
Kuarkların bir arada tutulmasını sağlayan parçacık hangisidir?|Gluon|Foton|Nötrino|Elektron
Higgs bozonunun varlığı 2012'de hangi kurumda duyuruldu?|CERN|NASA|Fermilab|MIT
Aziz Sancar'ın Nobel aldığı konu hangisidir?|DNA onarımı|Kuantum noktaları|Aşı üretimi|Karadelikler
Kimyasal simgesi Sb olan element hangisidir?|Antimon|Flor|Alüminyum|Bizmut
Kimyasal simgesi Bi olan element hangisidir?|Bizmut|Fosfor|Ksenon|Kadmiyum
Kimyasal simgesi Xe olan element hangisidir?|Ksenon|Lityum|Antimon|Mangan
Kimyasal simgesi Rn olan element hangisidir?|Radon|Azot|Kükürt|Alüminyum
Kimyasal simgesi Cd olan element hangisidir?|Kadmiyum|Cıva|Radon|Kurşun
Kimyasal simgesi Mn olan element hangisidir?|Mangan|Nikel|Magnezyum|Krom
Atom numarası 13 olan element hangisidir?|Alüminyum|Bakır|Sodyum|Oksijen
Atom numarası 29 olan element hangisidir?|Bakır|Kalsiyum|Azot|Helyum
Atom numarası 47 olan element hangisidir?|Gümüş|Karbon|Oksijen|Hidrojen
Atom numarası 79 olan element hangisidir?|Altın|Karbon|Azot|Oksijen
Atom numarası 92 olan element hangisidir?|Uranyum|Gümüş|Oksijen|Kalsiyum
#bulus 1
Telefonun patentini 1876'da kim aldı?|Alexander Graham Bell|Thomas Edison|Nikola Tesla|Samuel Morse
İlk motorlu uçağı uçuran kardeşler kimlerdir?|Wright Kardeşler|Lumière Kardeşler|Grimm Kardeşler|Montgolfier Kardeşler
Pusula ne işe yarar?|Yön bulmaya|Ağırlık ölçmeye|Zaman ölçmeye|Ateş yakmaya
Ampulle özdeşleşen mucit kimdir?|Thomas Edison|Alexander Graham Bell|James Watt|Guglielmo Marconi
Hangisi uçmak için icat edilmiştir?|Planör|Telsiz|Matkap|Buzdolabı
Paraşüt ne işe yarar?|Güvenli iniş sağlar|Suyu ısıtır|Ses kaydeder|Yön gösterir
Buzdolabı ne işe yarar?|Yiyecekleri soğuk tutar|Suyu kaynatır|Havayı ısıtır|Çamaşır yıkar
#bulus 2
Penisilini 1928'de kim keşfetti?|Alexander Fleming|Louis Pasteur|Robert Koch|Edward Jenner
Dinamiti kim icat etti?|Alfred Nobel|Louis Pasteur|Robert Bosch|James Watt
Hareketli harfli matbaayı 15. yüzyılda Avrupa'da kim geliştirdi?|Johannes Gutenberg|Leonardo da Vinci|Martin Luther|Galileo Galilei
Körlerin okuduğu kabartma yazıyı kim geliştirdi?|Louis Braille|Samuel Morse|Louis Daguerre|René Laennec
Telsiz telgrafla ünlü İtalyan mucit kimdir?|Guglielmo Marconi|Alessandro Volta|Galileo Galilei|Luigi Galvani
Buhar makinesini geliştirerek Sanayi Devrimi'ni hızlandıran kimdir?|James Watt|George Stephenson|Robert Fulton|Henry Bessemer
Nokta ve çizgilerden oluşan alfabeyi geliştiren kimdir?|Samuel Morse|Louis Braille|Graham Bell|Heinrich Hertz
Kuduz aşısını geliştiren bilim insanı kimdir?|Louis Pasteur|Edward Jenner|Alexander Fleming|Robert Koch
Alternatif akım çalışmalarıyla tanınan Sırp asıllı mucit kimdir?|Nikola Tesla|Thomas Edison|Michael Faraday|Werner von Siemens
Galata Kulesi'nden uçtuğu anlatılan Osmanlı bilgini kimdir?|Hezârfen Ahmed Çelebi|Lagari Hasan Çelebi|Takiyüddin|Ali Kuşçu
#bulus 3
X ışınlarını kim keşfetti?|Wilhelm Röntgen|Marie Curie|Ernest Rutherford|Henri Becquerel
Lumière Kardeşler hangi alandaki buluşlarıyla tanınır?|Sinema|Havacılık|Telgraf|Matbaa
Çiçek hastalığına karşı ilk aşıyı kim geliştirdi?|Edward Jenner|Louis Pasteur|Robert Koch|Jonas Salk
Barutla çalışan roketle uçtuğu anlatılan Osmanlı kimdir?|Lagari Hasan Çelebi|Hezârfen Ahmed Çelebi|Matrakçı Nasuh|Piri Reis
Otomatik makineleriyle tanınan Cizreli bilgin kimdir?|El-Cezerî|İbn Sina|Harezmî|Uluğ Bey
Çocuk felcine karşı ilk etkili aşıyı geliştiren kimdir?|Jonas Salk|Edward Jenner|Louis Pasteur|Alexander Fleming
Paratoneri icat eden Amerikalı kimdir?|Benjamin Franklin|Thomas Jefferson|Thomas Edison|Eli Whitney
Kâğıt ilk kez hangi ülkede üretilmiştir?|Çin|Mısır|Hindistan|Yunanistan
Barut ilk kez hangi ülkede bulunmuştur?|Çin|İran|Arabistan|İtalya
Post-it notlarını hangi şirket üretti?|3M|Bic|Xerox|Kodak
#bulus 4
Stetoskopu kim icat etti?|René Laennec|Joseph Lister|William Harvey|Edward Jenner
Alessandro Volta 1800'de neyi tanıttı?|Pili|Ampulü|Telgrafı|Transistörü
Transistör 1947'de hangi kurumda geliştirildi?|Bell Laboratuvarları|IBM|Xerox PARC|MIT
Çırçır makinesiyle tanınan mucit kimdir?|Eli Whitney|Isaac Singer|Cyrus McCormick|Robert Fulton
Dokuma tezgâhında delikli kart kullanan mucit kimdir?|Joseph Marie Jacquard|James Hargreaves|Richard Arkwright|Edmund Cartwright
Fark makinesini tasarlayan İngiliz matematikçi kimdir?|Charles Babbage|George Boole|Alan Turing|John Napier
Cırt cırtı (velcro) icat eden mühendis neyden esinlendi?|Dulavrat otu dikenlerinden|Örümcek ağından|Kertenkele ayağından|Deniz kabuğundan
Mikrodalga fırının keşfine yol açan olayda ne erimişti?|Cepteki çikolata|Tereyağı|Mum|Dondurma
Logaritmayı bulan İskoç matematikçi kimdir?|John Napier|Isaac Newton|Leonhard Euler|Blaise Pascal
#cografya 1
Dünyanın en büyük okyanusu hangisidir?|Büyük Okyanus|Atlas Okyanusu|Hint Okyanusu|Arktik Okyanusu
Deniz seviyesine göre dünyanın en yüksek dağı hangisidir?|Everest|K2|Kilimanjaro|Mont Blanc
Kenya hangi kıtadadır?|Afrika|Asya|Güney Amerika|Avrupa
Dünya'nın şekli neye benzer?|Küreye|Küpe|Silindire|Koniye
Güneş hangi yönden doğar?|Doğu|Batı|Kuzey|Güney
Dünya'da kaç kıta olduğu Türkiye'de yaygın olarak öğretilir?|7|5|6|9
Haritalarda deniz genellikle hangi renkle gösterilir?|Mavi|Kırmızı|Kahverengi|Mor
Dünyayı kuzey ve güney diye ikiye ayıran hayalî çizgi hangisidir?|Ekvator|Yengeç Dönencesi|Greenwich|Kutup Dairesi
Mısır'dan geçen ünlü nehir hangisidir?|Nil|Amazon|Tuna|Ganj
Amazon Nehri hangi kıtadadır?|Güney Amerika|Afrika|Asya|Avrupa
#cografya 2
Dünyanın en büyük sıcak çölü hangisidir?|Sahra|Gobi|Kalahari|Atacama
Dünyanın en derin gölü hangisidir?|Baykal|Victoria|Tanganika|Superior
Tuna Nehri hangi denize dökülür?|Karadeniz|Akdeniz|Baltık Denizi|Adriyatik Denizi
Fırat ve Dicle birleşerek nereye dökülür?|Basra Körfezi|Kızıldeniz|Akdeniz|Hazar Denizi
Dünyanın en büyük adası hangisidir?|Grönland|Madagaskar|Borneo|Yeni Gine
Dünyanın en soğuk kıtası hangisidir?|Antarktika|Avrupa|Asya|Kuzey Amerika
Yüzölçümü en büyük kıta hangisidir?|Asya|Afrika|Kuzey Amerika|Avrupa
Yüzölçümü en küçük kıta hangisidir?|Avustralya|Avrupa|Antarktika|Güney Amerika
Venedik'te ulaşım en çok neyle yapılır?|Teknelerle|Develerle|Teleferikle|Tramvayla
Alpler'in en yüksek dağı hangisidir?|Mont Blanc|Matterhorn|Zugspitze|Elbruz
Niagara Şelalesi hangi iki ülke arasındadır?|ABD ve Kanada|Brezilya ve Arjantin|ABD ve Meksika|Peru ve Şili
Süveyş Kanalı hangi iki denizi birleştirir?|Akdeniz ve Kızıldeniz|Karadeniz ve Ege|Akdeniz ve Atlas|Kızıldeniz ve Hazar
Panama Kanalı hangi okyanusları birleştirir?|Atlas ve Büyük Okyanus|Hint ve Atlas|Arktik ve Atlas|Hint ve Büyük Okyanus
Londra'dan geçen nehir hangisidir?|Thames|Sen|Tuna|Ren
Paris'ten geçen nehir hangisidir?|Sen|Thames|Loire|Ebro
#cografya 3
Dünyanın en derin okyanus çukuru hangisidir?|Mariana Çukuru|Porto Riko Çukuru|Tonga Çukuru|Java Çukuru
Afrika'nın en yüksek dağı hangisidir?|Kilimanjaro|Kenya Dağı|Toubkal|Ras Daşen
Güney Amerika'nın en yüksek dağı hangisidir?|Aconcagua|Chimborazo|Cotopaxi|Huascarán
Avrupa ile Asya arasında sınır kabul edilen sıradağ hangisidir?|Ural Dağları|Alpler|Karpatlar|Altay Dağları
Dünyanın en alçak kara noktası hangi gölün kıyısındadır?|Lut Gölü|Hazar Denizi|Tuz Gölü|Baykal Gölü
Manş Denizi hangi iki ülkeyi ayırır?|İngiltere ve Fransa|İspanya ve Fas|İtalya ve Hırvatistan|Danimarka ve İsveç
Dört başkentten geçen Avrupa nehri hangisidir?|Tuna|Ren|Volga|Elbe
Volga Nehri nereye dökülür?|Hazar Denizi|Karadeniz|Baltık Denizi|Aral Gölü
Patagonya hangi kıtadadır?|Güney Amerika|Afrika|Okyanusya|Avrupa
Atacama Çölü hangi ülkededir?|Şili|Namibya|Moğolistan|Mısır
Kalahari Çölü hangi kıtadadır?|Afrika|Asya|Avustralya|Güney Amerika
Table (Masa) Dağı hangi şehrin simgesidir?|Cape Town|Rio de Janeiro|Sidney|Lima
Okyanusların en küçüğü hangisidir?|Arktik|Hint|Atlas|Güney
#cografya 4
Hangi iki ülke Titicaca Gölü'nü paylaşır?|Peru ve Bolivya|Şili ve Arjantin|Ekvador ve Peru|Brezilya ve Bolivya
Hem kendisinin hem de bütün komşularının açık denize kıyısı olmayan ülke hangisidir?|Özbekistan|Moğolistan|Bolivya|Çad
Bağımsız ülkeler arasında en kuzeydeki başkent hangisidir?|Reykjavik|Oslo|Helsinki|Stockholm
Bering Boğazı hangi iki kıtayı ayırır?|Asya ve Kuzey Amerika|Avrupa ve Asya|Afrika ve Avrupa|Asya ve Avustralya
#dizi 1
"Avrupa Yakası" dizisinde Burhan Altıntop'u kim canlandırdı?|Engin Günaydın|Ata Demirer|Peker Açıkalın|Tolga Çevik
"Game of Thrones" dizisinde Demir Taht hangi kıtadadır?|Westeros|Essos|Narnia|Orta Dünya
"Leyla ile Mecnun" dizisinde Mecnun'u kim canlandırdı?|Ali Atay|Serkan Keskin|Osman Sonant|Cengiz Bozkurt
"Çocuklar Duymasın" dizisinde Haluk'un eşinin adı nedir?|Meltem|Gönül|Emine|Şükran
"Ekmek Teknesi" dizisinde olayların merkezindeki dükkân nedir?|Fırın|Berber|Manav|Eczane
"Kurtlar Vadisi"nin baş karakteri kimdir?|Polat Alemdar|Memati Baş|Süleyman Çakır|Ezel Bayraktar
"Muhteşem Yüzyıl" hangi padişahı anlatır?|Kanuni Sultan Süleyman|Fatih Sultan Mehmet|II. Abdülhamit|IV. Murat
"Diriliş" adlı dizinin kahramanı Ertuğrul Gazi kimin babasıdır?|Osman Bey|Orhan Bey|Alaeddin Bey|Süleyman Şah
"Simpsonlar" ailesinin ten rengi nasıldır?|Sarı|Mavi|Yeşil|Mor
#dizi 2
"Breaking Bad" dizisinde Walter White başta hangi dersin öğretmenidir?|Kimya|Fizik|Biyoloji|Matematik
"Friends" dizisi hangi şehirde geçer?|New York|Los Angeles|Chicago|Boston
"Ezel" dizisinde Ramiz Dayı'yı kim canlandırdı?|Tuncel Kurtiz|Haluk Bilginer|Çetin Tekindor|Şener Şen
"Bizimkiler" dizisindeki kapıcının adı nedir?|Cafer|Rıfat|Ökkeş|Şaban
"İkinci Bahar" dizisinin başrolü kimdir?|Şener Şen|Kemal Sunal|Tarık Akan|Haluk Bilginer
"Sherlock" dizisinde Sherlock Holmes'u kim canlandırır?|Benedict Cumberbatch|Martin Freeman|Hugh Laurie|Tom Hiddleston
"Dr. House" dizisinin başrolü kimdir?|Hugh Laurie|George Clooney|Patrick Dempsey|Noah Wyle
"Stranger Things" hangi kasabada geçer?|Hawkins|Winden|Riverdale|Sunnydale
"Prison Break"te kaçış planı nereye çizilmiştir?|Dövmesine|Duvara|Gömleğine|Kitaba
#dizi 3
"La Casa de Papel" dizisi hangi ülke yapımıdır?|İspanya|Meksika|Arjantin|Portekiz
"The Office" dizisinin ABD uyarlamasında patron Michael Scott'ı kim oynar?|Steve Carell|Ricky Gervais|John Krasinski|Rainn Wilson
Haluk Bilginer hangi diziyle Uluslararası Emmy kazandı?|Şahsiyet|Masum|Ezel|Bir Başkadır
"Behzat Ç." dizisi hangi şehirde geçer?|Ankara|İstanbul|İzmir|Adana
"Peaky Blinders" hangi şehirde geçer?|Birmingham|Londra|Liverpool|Manchester
"Lost" dizisinde kazazedelerin uçağı hangi havayoluna aittir?|Oceanic|Pan Am|Atlantic|Pacific Blue
"The Crown" hangi ülkenin kraliyet ailesini anlatır?|Birleşik Krallık|İspanya|İsveç|Danimarka
"Squid Game" hangi ülkenin dizisidir?|Güney Kore|Japonya|Çin|Tayland
#dizi 4
"The Wire" dizisi hangi şehirde geçer?|Baltimore|Detroit|Philadelphia|Newark
"Twin Peaks" dizisini Mark Frost ile birlikte kim yarattı?|David Lynch|Chris Carter|David Chase|Vince Gilligan
"Dark" dizisinin geçtiği kurgusal kasaba hangisidir?|Winden|Hawkins|Derry|Riverdale
"Seinfeld" dizisini Jerry Seinfeld ile yaratan kimdir?|Larry David|Chuck Lorre|Matt Groening|David Crane
"Simpsonlar"ın yaratıcısı kimdir?|Matt Groening|Seth MacFarlane|Trey Parker|Mike Judge
"Mad Men" hangi sektörü anlatır?|Reklamcılık|Tıp|Avukatlık|Gazetecilik
#doga 1
Bitkiler fotosentezde havadan hangi gazı alır?|Karbondioksit|Oksijen|Azot|Helyum
Sonbaharda yapraklarını döken ağaç hangisidir?|Kavak|Çam|Ladin|Sedir
Hangisi yenilenebilir enerji kaynağıdır?|Rüzgâr|Kömür|Petrol|Doğal gaz
Yağmurdan sonra güneş çıkınca gökyüzünde ne görülebilir?|Gökkuşağı|Kuyruklu yıldız|Hortum|Kutup ışığı
Hangi mevsimde hava genellikle en sıcaktır?|Yaz|Kış|İlkbahar|Sonbahar
Kar tanesi neyden oluşur?|Buz kristali|Tuz|Köpük|Toz
Şimşekten sonra duyulan sese ne denir?|Gök gürültüsü|Yankı|Uğultu|Rüzgâr
Rüzgârın yönünü gösteren alet hangisidir?|Rüzgârgülü|Termometre|Kronometre|Terazi
Hangisi bir çiçektir?|Papatya|Ispanak|Buğday|Meşe
Kozalak hangi ağaçta bulunur?|Çam|Kavak|Ceviz|Erik
Meşe ağacının meyvesine ne denir?|Palamut|Kozalak|Kestane|Fındık
Çölde su bulunan yeşil alana ne denir?|Vaha|Delta|Fiyort|Lagün
Denizin kara içine sokulduğu yere ne denir?|Körfez|Burun|Yarımada|Boğaz
Üç yanı suyla çevrili kara parçasına ne denir?|Yarımada|Ada|Kıta|Vadi
Dört yanı suyla çevrili kara parçasına ne denir?|Ada|Yarımada|Burun|Ova
Sabahları otların üzerinde oluşan su damlalarına ne denir?|Çiy|Dolu|Sis|Kar
#doga 2
Dünya atmosferinde en çok bulunan gaz hangisidir?|Azot|Oksijen|Karbondioksit|Argon
Yerin altındaki erimiş kayaca ne denir?|Magma|Mermer|Granit|Kum taşı
Depremlerin büyüklüğü için en çok bilinen ölçek hangisidir?|Richter|Beaufort|Celsius|Mohs
Bitkilere yeşil rengini veren madde hangisidir?|Klorofil|Karoten|Melanin|Hemoglobin
Birbirine yakın adalar topluluğuna ne denir?|Takımada|Kıstak|Haliç|Atol
Akarsuyun denize döküldüğü yerde biriktirdiği ova hangisidir?|Delta|Plato|Kanyon|Krater
Volkanın ağız kısmına ne denir?|Krater|Fay|Sirk|Kaldera duvarı
Yüzeye çıkan magmaya ne denir?|Lav|Kül|Tüf|Bazalt
Deniz altı depremlerinin oluşturduğu dev dalgalara ne denir?|Tsunami|Girdap|Gelgit|Hortum
Gelgit olayının başlıca nedeni nedir?|Ay'ın çekimi|Rüzgâr|Balıklar|Dünya'nın manyetizması
Kuzey Yarım Küre'de en uzun gündüz ne zamandır?|21 Haziran|21 Aralık|21 Mart|23 Eylül
Kuzey Yarım Küre'de en uzun gece ne zamandır?|21 Aralık|21 Haziran|23 Eylül|21 Mart
Gece ile gündüzün eşit olduğu güne ne denir?|Ekinoks|Gündönümü|Tutulma|Artık gün
Sarkıt mağaranın neresinde oluşur?|Tavanında|Tabanında|Girişinde|Duvarında yatay
Dikit mağaranın neresinde oluşur?|Tabanında|Tavanında|Dışında|Çatlağında
Mercanlar nedir?|Hayvan|Bitki|Taş|Mantar
Ağacın yaşı neyi sayılarak bulunabilir?|Gövde halkaları|Yaprakları|Dalları|Kökleri
Mantarlar hangi âlemdedir?|Mantarlar âlemi|Bitkiler|Hayvanlar|Bakteriler
Asit yağmurunun başlıca nedeni nedir?|Hava kirliliği|Deniz suyu|Orman|Rüzgâr hızı
#doga 3
Mohs ölçeğinde en sert mineral hangisidir?|Elmas|Kuvars|Topaz|Korindon
Dünya'nın en dış katmanının adı nedir?|Yer kabuğu|Manto|Dış çekirdek|İç çekirdek
Beaufort ölçeği neyi sınıflandırır?|Rüzgâr kuvvetini|Deprem şiddetini|Yağış miktarını|Dalga boyunu
Hangi gaz sera etkisine yol açan başlıca gazlardandır?|Karbondioksit|Azot|Helyum|Neon
Kasırganın sakin merkez bölümüne ne denir?|Göz|Kalp|Kuyu|Taç
Rüzgâr hızını ölçen alet hangisidir?|Anemometre|Barometre|Higrometre|Altimetre
Havadaki nemi ölçen alet hangisidir?|Higrometre|Anemometre|Sismograf|Manometre
Depremleri kaydeden alet hangisidir?|Sismograf|Barograf|Kardiyograf|Telgraf
İki kara parçasını birleştiren dar kara şeridine ne denir?|Kıstak|Haliç|Fiyort|Atol
Buzulların oyduğu derin deniz girintilerine ne denir?|Fiyort|Lagün|Delta|Obruk
Yer altı boşluğunun çökmesiyle oluşan dev çukura ne denir?|Obruk|Krater|Vadi|Menderes
Dünyanın en uzun ağaç türü hangisidir?|Kıyı sekoyası|Baobap|Okaliptüs|Sedir
Pamuk bitkinin neresinden elde edilir?|Kozasından|Kökünden|Yaprağından|Kabuğundan
Kehribar neyin fosilleşmesiyle oluşur?|Ağaç reçinesi|Kemik|Mercan|Kömür tozu
İnci hangi canlının içinde oluşur?|İstiridye|Yengeç|Denizanası|Ahtapot
Kuzey ışıklarının bilimsel adı nedir?|Aurora borealis|Aurora australis|Corona|Nova
#doga 4
Sarkıt ve dikitler genellikle hangi kayacın mağaralarında oluşur?|Kireç taşı|Granit|Bazalt|Obsidyen
Volkanik camsı kayaç hangisidir?|Obsidyen|Mermer|Gnays|Kireç taşı
Atmosferde ozon tabakasının büyük kısmı hangi katmandadır?|Stratosfer|Troposfer|Mezosfer|Termosfer
Dinozorların yok olduğu dönem sonu hangisidir?|Kretase|Jura|Triyas|Permiyen
Pangea neydi?|Dev bir ana kıta|Bir dinozor|Bir okyanus akıntısı|Bir buzul çağı
Kıtaların kayması kuramını 1912'de kim ortaya attı?|Alfred Wegener|Charles Lyell|James Hutton|Alexander von Humboldt
Moho süreksizliği hangi iki katman arasındadır?|Kabuk ve manto|Manto ve dış çekirdek|Dış ve iç çekirdek|Hava ve su
Bulutların en yüksekte oluşan ince türü hangisidir?|Sirrus|Stratus|Kümülüs|Nimbostratus
Fırtına bulutunun adı nedir?|Kümülonimbus|Sirrus|Altostratus|Sirrostratus
Everest Dağı'nın Nepal'deki adı nedir?|Sagarmatha|Annapurna|Lhotse|Kailash
Dünya yüzeyinin yaklaşık yüzde kaçı suyla kaplıdır?|71|51|61|91
Dünyadaki suyun yaklaşık yüzde kaçı tatlıdır?|3|10|25|40
#dunya 1
Fransa'nın başkenti neresidir?|Paris|Lyon|Marsilya|Brüksel
Japonya'nın başkenti neresidir?|Tokyo|Osaka|Pekin|Seul
İtalya'nın başkenti neresidir?|Roma|Milano|Venedik|Napoli
Eyfel Kulesi hangi şehirdedir?|Paris|Londra|Roma|Berlin
Özgürlük Heykeli hangi şehirdedir?|New York|Washington|Boston|Chicago
Piza Kulesi hangi ülkededir?|İtalya|İspanya|Fransa|Yunanistan
İngiltere'nin başkenti neresidir?|Londra|Manchester|Dublin|Edinburgh
Almanya'nın başkenti neresidir?|Berlin|Münih|Hamburg|Frankfurt
İspanya'nın başkenti neresidir?|Madrid|Barselona|Sevilla|Valensiya
Rusya'nın başkenti neresidir?|Moskova|St. Petersburg|Kazan|Soçi
Yunanistan'ın başkenti neresidir?|Atina|Selanik|Patras|Girit
Azerbaycan'ın başkenti neresidir?|Bakü|Gence|Tiflis|Erivan
Big Ben hangi şehirdedir?|Londra|New York|Dublin|Paris
Kolezyum hangi şehirdedir?|Roma|Atina|Napoli|Floransa
Kremlin hangi şehirdedir?|Moskova|Kiev|Varşova|Minsk
Başkenti Sofya olan ülke hangisidir?|Bulgaristan|Portekiz|Çekya|Letonya
Başkenti Kiev olan ülke hangisidir?|Ukrayna|Bulgaristan|Slovenya|Kuzey Makedonya
Başkenti Tahran olan ülke hangisidir?|İran|Afganistan|Lübnan|Özbekistan
Başkenti Bağdat olan ülke hangisidir?|Irak|Bangladeş|Ermenistan|İran
Başkenti Şam olan ülke hangisidir?|Suriye|Tacikistan|Afganistan|Türkmenistan
Başkenti Yeni Delhi olan ülke hangisidir?|Hindistan|Suudi Arabistan|Pakistan|Tacikistan
Başkenti Pekin olan ülke hangisidir?|Çin|Vietnam|Güney Kore|Kamboçya
Başkenti Seul olan ülke hangisidir?|Güney Kore|Tayland|Kamboçya|Laos
Başkenti Kahire olan ülke hangisidir?|Mısır|Sudan|Kenya|Gana
Başkenti Washington olan ülke hangisidir?|ABD|Arjantin|Paraguay|Meksika
Başkenti Meksiko olan ülke hangisidir?|Meksika|Şili|Paraguay|Kolombiya
Rusya hangi para birimini kullanır?|Ruble|Grivna|Tugrik|Ley
Azerbaycan hangi para birimini kullanır?|Manat|Şekel|Lari|Yuan
#dunya 2
Avustralya'nın başkenti neresidir?|Canberra|Sidney|Melbourne|Perth
Kanada'nın başkenti neresidir?|Ottawa|Toronto|Montreal|Vancouver
Brezilya'nın başkenti neresidir?|Brasília|Rio de Janeiro|São Paulo|Salvador
Yüzölçümü en büyük ülke hangisidir?|Rusya|Kanada|Çin|ABD
Yüzölçümü en küçük ülke hangisidir?|Vatikan|Monako|San Marino|Malta
Fas'ın başkenti neresidir?|Rabat|Kazablanka|Marakeş|Fes
Machu Picchu hangi ülkededir?|Peru|Meksika|Bolivya|Şili
Norveç'in başkenti neresidir?|Oslo|Stockholm|Helsinki|Kopenhag
Federal hükümetin bulunduğu İsviçre şehri hangisidir?|Bern|Zürih|Cenevre|Basel
Japonya'nın para birimi nedir?|Yen|Yuan|Won|Ringgit
Birleşik Krallık'ın para birimi nedir?|Sterlin|Euro|Kron|Dolar
Brezilya'nın resmî dili hangisidir?|Portekizce|İspanyolca|Fransızca|İngilizce
Tac Mahal hangi ülkededir?|Hindistan|Pakistan|İran|Bangladeş
Petra Antik Kenti hangi ülkededir?|Ürdün|Lübnan|Mısır|Suriye
Kurtarıcı İsa Heykeli hangi şehirdedir?|Rio de Janeiro|Lizbon|Buenos Aires|Lima
Angkor Wat hangi ülkededir?|Kamboçya|Tayland|Vietnam|Laos
Sidney Opera Binası hangi ülkededir?|Avustralya|Kanada|Yeni Zelanda|ABD
Lale bahçeleri ve yel değirmenleriyle ünlü ülke hangisidir?|Hollanda|Danimarka|Avusturya|Finlandiya
Kanada bayrağındaki yaprak hangi ağacındır?|Akçaağaç|Meşe|Çınar|Kestane
Lübnan bayrağındaki ağaç hangisidir?|Sedir|Zeytin|Hurma|Çam
ABD bayrağında kaç yıldız vardır?|50|13|48|52
ABD bayrağında kaç şerit vardır?|13|50|12|7
Avrupa Birliği bayrağında kaç yıldız vardır?|12|15|27|28
Arjantin'in resmî dili hangisidir?|İspanyolca|Portekizce|İtalyanca|Fransızca
Avusturya'nın resmî dili hangisidir?|Almanca|Macarca|İngilizce|Çekçe
Burj Khalifa hangi şehirdedir?|Dubai|Doha|Riyad|Abu Dabi
Başkenti Viyana olan ülke hangisidir?|Avusturya|Sırbistan|Finlandiya|Arnavutluk
Başkenti Lizbon olan ülke hangisidir?|Portekiz|Malta|İrlanda|Danimarka
Başkenti Dublin olan ülke hangisidir?|İrlanda|Letonya|İsveç|Hırvatistan
Başkenti Kopenhag olan ülke hangisidir?|Danimarka|Estonya|Portekiz|Litvanya
Başkenti Stockholm olan ülke hangisidir?|İsveç|Çekya|Portekiz|İrlanda
Başkenti Helsinki olan ülke hangisidir?|Finlandiya|Kuzey Makedonya|İrlanda|Macaristan
Başkenti Varşova olan ülke hangisidir?|Polonya|İrlanda|Letonya|Kuzey Makedonya
Başkenti Prag olan ülke hangisidir?|Çekya|Portekiz|Estonya|Danimarka
Başkenti Budapeşte olan ülke hangisidir?|Macaristan|Çekya|Malta|Estonya
Başkenti Bükreş olan ülke hangisidir?|Romanya|Portekiz|Estonya|Arnavutluk
Başkenti Belgrad olan ülke hangisidir?|Sırbistan|İsveç|Romanya|Kuzey Makedonya
Başkenti Saraybosna olan ülke hangisidir?|Bosna-Hersek|Estonya|Malta|Polonya
Başkenti Tiflis olan ülke hangisidir?|Gürcistan|Yemen|Irak|Suriye
Başkenti Erivan olan ülke hangisidir?|Ermenistan|Kırgızistan|Bangladeş|Ürdün
Başkenti Beyrut olan ülke hangisidir?|Lübnan|Pakistan|Özbekistan|Nepal
Başkenti Amman olan ülke hangisidir?|Ürdün|İran|Türkmenistan|Umman
Başkenti Riyad olan ülke hangisidir?|Suudi Arabistan|Özbekistan|İran|Ermenistan
Başkenti Doha olan ülke hangisidir?|Katar|Yemen|Nepal|Türkmenistan
Başkenti Kabil olan ülke hangisidir?|Afganistan|Irak|Özbekistan|Ermenistan
Başkenti İslamabad olan ülke hangisidir?|Pakistan|Ürdün|Umman|Suriye
Başkenti Taşkent olan ülke hangisidir?|Özbekistan|Suriye|Hindistan|Katar
Başkenti Bangkok olan ülke hangisidir?|Tayland|Filipinler|Malezya|Laos
Başkenti Kuala Lumpur olan ülke hangisidir?|Malezya|Çin|Tayland|Filipinler
Başkenti Manila olan ülke hangisidir?|Filipinler|Laos|Tayland|Kamboçya
Başkenti Trablus olan ülke hangisidir?|Libya|Etiyopya|Sudan|Uganda
Başkenti Mogadişu olan ülke hangisidir?|Somali|Zimbabve|Mısır|Libya
Başkenti Havana olan ülke hangisidir?|Küba|Arjantin|Paraguay|ABD
Başkenti Buenos Aires olan ülke hangisidir?|Arjantin|Paraguay|Peru|Meksika
Çin hangi para birimini kullanır?|Yuan|Peso|Dong|Taka
Meksika hangi para birimini kullanır?|Peso|Tugrik|Lek|Birr
Brezilya hangi para birimini kullanır?|Real|Tugrik|Ringgit|Som
Gürcistan hangi para birimini kullanır?|Lari|Dram|Tenge|Ruble
#dunya 3
Kazakistan'ın başkenti neresidir?|Astana|Almatı|Bişkek|Taşkent
Yeni Zelanda'nın başkenti neresidir?|Wellington|Auckland|Christchurch|Hamilton
Moğolistan'ın başkenti neresidir?|Ulan Batur|Astana|Bişkek|Duşanbe
Nijerya'nın başkenti neresidir?|Abuja|Lagos|Kano|Akra
Myanmar'ın başkenti neresidir?|Nepido|Yangon|Mandalay|Vientiane
Dünyanın en yüksek şelalesi Angel hangi ülkededir?|Venezuela|Brezilya|Kolombiya|Arjantin
Butan'ın başkenti neresidir?|Thimphu|Katmandu|Dakka|Kolombo
Dünyanın en büyük tuz düzlüğü Salar de Uyuni hangi ülkededir?|Bolivya|Şili|Peru|Arjantin
Ekvador'un başkenti neresidir?|Quito|Guayaquil|Lima|Bogotá
Güney Kore'nin para birimi nedir?|Won|Yen|Yuan|Dong
Tayland'ın para birimi nedir?|Baht|Rupi|Ringgit|Dong
Bayrağı dört kenarlı olmayan tek ülke hangisidir?|Nepal|Butan|İsviçre|Katar
"Yükselen güneşin ülkesi" olarak anılan ülke hangisidir?|Japonya|Çin|Güney Kore|Filipinler
Şerpalar hangi ülkenin dağlık bölgesinde yaşar?|Nepal|Peru|İsviçre|Kırgızistan
Maoriler hangi ülkenin yerli halkıdır?|Yeni Zelanda|Avustralya|Fiji|Endonezya
Aborjinler hangi ülkenin yerli halkıdır?|Avustralya|Yeni Zelanda|Kanada|Güney Afrika
İnkaların başkenti hangi şehirdi?|Cusco|Lima|Quito|La Paz
Aşağıdakilerden hangisi monarşiyle yönetilir?|İsveç|Finlandiya|İzlanda|Fransa
İsviçre'nin dört resmî dilinden biri hangisidir?|Romanşça|İngilizce|Hollandaca|İspanyolca
Eski adı Siyam olan ülke hangisidir?|Tayland|Myanmar|İran|Etiyopya
Eski adı Habeşistan olan ülke hangisidir?|Etiyopya|Sudan|Kenya|Somali
Başkenti Zagreb olan ülke hangisidir?|Hırvatistan|İsveç|Letonya|Danimarka
Başkenti Tiran olan ülke hangisidir?|Arnavutluk|Estonya|Romanya|Letonya
Başkenti Üsküp olan ülke hangisidir?|Kuzey Makedonya|Slovakya|Finlandiya|Danimarka
Başkenti Kişinev olan ülke hangisidir?|Moldova|Sırbistan|Danimarka|Letonya
Başkenti Reykjavik olan ülke hangisidir?|İzlanda|Arnavutluk|Belarus|Bulgaristan
Başkenti Bratislava olan ülke hangisidir?|Slovakya|Romanya|Çekya|Ukrayna
Başkenti Minsk olan ülke hangisidir?|Belarus|Romanya|Moldova|Bosna-Hersek
Başkenti Maskat olan ülke hangisidir?|Umman|Hindistan|Pakistan|Gürcistan
Başkenti Sana olan ülke hangisidir?|Yemen|Nepal|Pakistan|Lübnan
Başkenti Dakka olan ülke hangisidir?|Bangladeş|Özbekistan|İran|Lübnan
Başkenti Katmandu olan ülke hangisidir?|Nepal|Bangladeş|Pakistan|Katar
Başkenti Bişkek olan ülke hangisidir?|Kırgızistan|Hindistan|Afganistan|Pakistan
Başkenti Duşanbe olan ülke hangisidir?|Tacikistan|Suudi Arabistan|Suriye|İran
Başkenti Aşkabat olan ülke hangisidir?|Türkmenistan|Lübnan|Suriye|Suudi Arabistan
Başkenti Pyongyang olan ülke hangisidir?|Kuzey Kore|Çin|Güney Kore|Vietnam
Başkenti Hanoi olan ülke hangisidir?|Vietnam|Filipinler|Güney Kore|Kamboçya
Başkenti Hartum olan ülke hangisidir?|Sudan|Zimbabve|Mısır|Libya
Başkenti Addis Ababa olan ülke hangisidir?|Etiyopya|Mısır|Zimbabve|Sudan
Başkenti Nairobi olan ülke hangisidir?|Kenya|Kongo Demokratik Cumhuriyeti|Libya|Uganda
Başkenti Dakar olan ülke hangisidir?|Senegal|Uganda|Sudan|Zambiya
Başkenti Santiago olan ülke hangisidir?|Şili|Peru|Paraguay|Kolombiya
Başkenti Lima olan ülke hangisidir?|Peru|Küba|Kolombiya|Arjantin
Başkenti Bogotá olan ülke hangisidir?|Kolombiya|Paraguay|Jamaika|Kosta Rika
Başkenti Karakas olan ülke hangisidir?|Venezuela|Peru|Arjantin|Kosta Rika
Başkenti Montevideo olan ülke hangisidir?|Uruguay|Arjantin|Kolombiya|Jamaika
Polonya hangi para birimini kullanır?|Zloti|Şekel|Ruble|Yuan
Macaristan hangi para birimini kullanır?|Forint|Yuan|Grivna|Som
Romanya hangi para birimini kullanır?|Ley|Real|Taka|Zloti
İsrail hangi para birimini kullanır?|Şekel|Dram|Grivna|Dong
Vietnam hangi para birimini kullanır?|Dong|Ley|Peso|Tenge
Kazakistan hangi para birimini kullanır?|Tenge|Ley|Lek|Forint
Ermenistan hangi para birimini kullanır?|Dram|Forint|Yuan|Manat
Ukrayna hangi para birimini kullanır?|Grivna|Tugrik|Şekel|Sol
Özbekistan hangi para birimini kullanır?|Som|Peso|Şekel|Ruble
Güney Afrika hangi para birimini kullanır?|Rand|Birr|Koruna|Real
#dunya 4
Dünyanın en küçük ada ülkesi hangisidir?|Nauru|Tuvalu|Malta|Maldivler
Burkina Faso'nun başkenti neresidir?|Ouagadougou|Bamako|Niamey|Lomé
Tamamı tek bir ülkeyle çevrili olan ülke hangisidir?|Lesotho|Paraguay|Andorra|Lüksemburg
Sri Lanka'nın eski adı nedir?|Seylan|Siyam|Burma|Habeşistan
Başkenti Vilnius olan ülke hangisidir?|Litvanya|Slovenya|İrlanda|Estonya
Başkenti Riga olan ülke hangisidir?|Letonya|Portekiz|İzlanda|Polonya
Başkenti Tallinn olan ülke hangisidir?|Estonya|Bosna-Hersek|Slovakya|Litvanya
Başkenti Valletta olan ülke hangisidir?|Malta|Kuzey Makedonya|Letonya|Sırbistan
Başkenti Ljubljana olan ülke hangisidir?|Slovenya|Finlandiya|Slovakya|Belarus
Başkenti Podgorica olan ülke hangisidir?|Karadağ|Çekya|İrlanda|Letonya
Başkenti Vientiane olan ülke hangisidir?|Laos|Filipinler|Çin|Tayland
Başkenti Phnom Penh olan ülke hangisidir?|Kamboçya|Filipinler|Çin|Güney Kore
Başkenti Kampala olan ülke hangisidir?|Uganda|Madagaskar|Etiyopya|Zimbabve
Başkenti Akra olan ülke hangisidir?|Gana|Kenya|Somali|Zimbabve
Başkenti Kinşasa olan ülke hangisidir?|Kongo Demokratik Cumhuriyeti|Somali|Senegal|Libya
Başkenti Harare olan ülke hangisidir?|Zimbabve|Libya|Senegal|Angola
Başkenti Lusaka olan ülke hangisidir?|Zambiya|Senegal|Madagaskar|Kenya
Başkenti Maputo olan ülke hangisidir?|Mozambik|Libya|Sudan|Madagaskar
Başkenti Luanda olan ülke hangisidir?|Angola|Zambiya|Somali|Madagaskar
Başkenti Antananarivo olan ülke hangisidir?|Madagaskar|Kenya|Senegal|Zambiya
Başkenti Asunción olan ülke hangisidir?|Paraguay|Arjantin|Uruguay|Venezuela
Başkenti San José olan ülke hangisidir?|Kosta Rika|Peru|ABD|Paraguay
Başkenti Kingston olan ülke hangisidir?|Jamaika|Şili|Venezuela|Kosta Rika
Çekya hangi para birimini kullanır?|Koruna|Peso|Grivna|Ringgit
Etiyopya hangi para birimini kullanır?|Birr|Lek|Real|Dram
Bangladeş hangi para birimini kullanır?|Taka|Koruna|Ruble|Manat
Malezya hangi para birimini kullanır?|Ringgit|Tugrik|Lari|Grivna
Peru hangi para birimini kullanır?|Sol|Birr|Yuan|Real
Arnavutluk hangi para birimini kullanır?|Lek|Tenge|Dong|Grivna
Moğolistan hangi para birimini kullanır?|Tugrik|Dong|Peso|Ruble
#edebiyat 1
İstiklal Marşı'nın şairi kimdir?|Mehmet Akif Ersoy|Namık Kemal|Ziya Gökalp|Yahya Kemal Beyatlı
"Romeo ve Juliet" oyununu kim yazdı?|William Shakespeare|Molière|Anton Çehov|Henrik Ibsen
Masalda yalan söyleyince Pinokyo'nun neresi uzar?|Burnu|Kulağı|Kolu|Saçı
"Sefiller" romanının yazarı kimdir?|Victor Hugo|Émile Zola|Honoré de Balzac|Jules Verne
2006 Nobel Edebiyat Ödülü'nü kazanan Türk yazar kimdir?|Orhan Pamuk|Yaşar Kemal|Elif Şafak|Aziz Nesin
La Fontaine'in masalında ağustos böceği kimden yiyecek ister?|Karınca|Tilki|Karga|Kaplumbağa
"Küçük Prens" kitabının yazarı kimdir?|Antoine de Saint-Exupéry|Jules Verne|Roald Dahl|Lewis Carroll
"Kırmızı Başlıklı Kız" masalında büyükanneyi kim yer?|Kurt|Ayı|Tilki|Aslan
"Pamuk Prenses" kaç cüceyle yaşar?|7|5|6|12
"Külkedisi"nin saraya giderken bindiği araba neye dönüşür?|Balkabağına|Karpuza|Elmaya|Kabuğa
"Denizler Altında 20.000 Fersah"ın yazarı kimdir?|Jules Verne|Mark Twain|H. G. Wells|Daniel Defoe
Sherlock Holmes'un arkadaşı kimdir?|Dr. Watson|Lestrade|Moriarty|Poirot
Issız adada yaşayan ünlü roman kahramanı kimdir?|Robinson Crusoe|Oliver Twist|Tom Sawyer|David Copperfield
#edebiyat 2
"İnce Memed" romanının yazarı kimdir?|Yaşar Kemal|Kemal Tahir|Orhan Kemal|Fakir Baykurt
"Suç ve Ceza" romanının yazarı kimdir?|Fyodor Dostoyevski|Lev Tolstoy|İvan Turgenyev|Nikolay Gogol
"Savaş ve Barış" romanının yazarı kimdir?|Lev Tolstoy|Fyodor Dostoyevski|Maksim Gorki|Anton Çehov
"Don Kişot" romanının yazarı kimdir?|Miguel de Cervantes|Lope de Vega|Dante Alighieri|Federico García Lorca
"Kürk Mantolu Madonna"nın yazarı kimdir?|Sabahattin Ali|Peyami Safa|Refik Halit Karay|Sait Faik Abasıyanık
"Çalıkuşu" romanının yazarı kimdir?|Reşat Nuri Güntekin|Halide Edib Adıvar|Yakup Kadri Karaosmanoğlu|Ömer Seyfettin
Gregor Samsa'nın böceğe dönüştüğü "Dönüşüm" kimin eseridir?|Franz Kafka|Albert Camus|Hermann Hesse|Stefan Zweig
"Safahat" adlı şiir kitabı kime aittir?|Mehmet Akif Ersoy|Tevfik Fikret|Ahmet Haşim|Cenap Şahabettin
"Aşk-ı Memnu" romanının yazarı kimdir?|Halit Ziya Uşaklıgil|Mehmet Rauf|Namık Kemal|Ahmet Mithat Efendi
"Otuz Beş Yaş" şiirinin şairi kimdir?|Cahit Sıtkı Tarancı|Orhan Veli Kanık|Attilâ İlhan|Necip Fazıl Kısakürek
"Tom Sawyer'ın Maceraları"nın yazarı kimdir?|Mark Twain|Jack London|Charles Dickens|Herman Melville
"Oliver Twist"in yazarı kimdir?|Charles Dickens|Oscar Wilde|Thomas Hardy|Jane Austen
"Beyaz Diş" romanının yazarı kimdir?|Jack London|Ernest Hemingway|Mark Twain|John Steinbeck
"1984" romanının yazarı kimdir?|George Orwell|Aldous Huxley|Ray Bradbury|H. G. Wells
"Simyacı" romanının yazarı kimdir?|Paulo Coelho|Gabriel García Márquez|Isabel Allende|José Saramago
"Yaprak Dökümü" romanının yazarı kimdir?|Reşat Nuri Güntekin|Halit Ziya Uşaklıgil|Peyami Safa|Hüseyin Rahmi Gürpınar
"Sinekli Bakkal" romanının yazarı kimdir?|Halide Edib Adıvar|Reşat Nuri Güntekin|Yakup Kadri Karaosmanoğlu|Refik Halit Karay
"Yaban" romanının yazarı kimdir?|Yakup Kadri Karaosmanoğlu|Halide Edib Adıvar|Orhan Kemal|Yaşar Kemal
"Hercule Poirot" karakterinin yaratıcısı kimdir?|Agatha Christie|Arthur Conan Doyle|Georges Simenon|Edgar Allan Poe
#edebiyat 3
"Tutunamayanlar" romanının yazarı kimdir?|Oğuz Atay|Yusuf Atılgan|Bilge Karasu|Ferit Edgü
"Saatleri Ayarlama Enstitüsü" kimin romanıdır?|Ahmet Hamdi Tanpınar|Peyami Safa|Kemal Tahir|Tarık Buğra
"Dîvânu Lugâti't-Türk"ü kim yazdı?|Kaşgarlı Mahmud|Yusuf Has Hacib|Edip Ahmet Yükneki|Ali Şîr Nevaî
"Kutadgu Bilig" kimin eseridir?|Yusuf Has Hacib|Kaşgarlı Mahmud|Ahmed Yesevî|Yunus Emre
En tanınmış Türkçe "Leylâ ile Mecnun" mesnevisinin şairi kimdir?|Fuzûlî|Bâkî|Nedîm|Nef'î
"Yüzyıllık Yalnızlık" romanının yazarı kimdir?|Gabriel García Márquez|Jorge Luis Borges|Pablo Neruda|Julio Cortázar
"Memleketimden İnsan Manzaraları" kimin eseridir?|Nâzım Hikmet|Orhan Veli|Attilâ İlhan|Cemal Süreya
"İstanbul'u Dinliyorum" şiiri kime aittir?|Orhan Veli Kanık|Yahya Kemal Beyatlı|Nâzım Hikmet|Özdemir Asaf
"Sessiz Gemi" şiiri kime aittir?|Yahya Kemal Beyatlı|Ahmet Haşim|Cahit Sıtkı Tarancı|Faruk Nafiz Çamlıbel
"Han Duvarları" şiiri kime aittir?|Faruk Nafiz Çamlıbel|Necip Fazıl Kısakürek|Yahya Kemal Beyatlı|Ahmet Kutsi Tecer
"Eylül" adlı ilk psikolojik roman kimindir?|Mehmet Rauf|Halit Ziya Uşaklıgil|Peyami Safa|Nabizade Nâzım
"Mesnevi"nin yazarı kimdir?|Mevlânâ|Yunus Emre|Hacı Bektaş Veli|Ahmed Yesevî
"Seyahatname"nin yazarı kimdir?|Evliya Çelebi|Kâtip Çelebi|Naima|Piri Reis
"Yaşlı Adam ve Deniz"in yazarı kimdir?|Ernest Hemingway|John Steinbeck|William Faulkner|F. Scott Fitzgerald
"Moby Dick"in yazarı kimdir?|Herman Melville|Jack London|Joseph Conrad|Mark Twain
#edebiyat 4
"Ulysses" romanının yazarı kimdir?|James Joyce|Virginia Woolf|Samuel Beckett|T. S. Eliot
Türk edebiyatında ilk yerli roman sayılan "Taaşşuk-ı Talat ve Fitnat" kimindir?|Şemsettin Sami|Namık Kemal|Ahmet Mithat Efendi|Recaizade Mahmut Ekrem
"Garip" akımının kurucularından biri kimdir?|Melih Cevdet Anday|Cemal Süreya|Turgut Uyar|Edip Cansever
"İlahi Komedya" kimin eseridir?|Dante Alighieri|Francesco Petrarca|Giovanni Boccaccio|Torquato Tasso
"Kayıp Zamanın İzinde" kimin eseridir?|Marcel Proust|Gustave Flaubert|Stendhal|André Gide
"Kırmızı ve Siyah" romanının yazarı kimdir?|Stendhal|Balzac|Flaubert|Zola
"Decameron"un yazarı kimdir?|Giovanni Boccaccio|Dante|Petrarca|Machiavelli
Şiirde 5-7-5 heceli Japon türünün adı nedir?|Haiku|Tanka|Sone|Rubai
"Araba Sevdası" romanının yazarı kimdir?|Recaizade Mahmut Ekrem|Namık Kemal|Samipaşazade Sezai|Ahmet Mithat Efendi
#futbol 1
Futbolda bir takım sahaya kaç oyuncuyla başlar?|11|9|10|12
Futbolda oyundan atılan oyuncuya hangi kart gösterilir?|Kırmızı|Yeşil|Mavi|Beyaz
Galatasaray'ın renkleri hangileridir?|Sarı-kırmızı|Sarı-lacivert|Siyah-beyaz|Bordo-mavi
Fenerbahçe'nin renkleri hangileridir?|Sarı-lacivert|Sarı-kırmızı|Yeşil-beyaz|Bordo-mavi
Beşiktaş'ın renkleri hangileridir?|Siyah-beyaz|Kırmızı-beyaz|Sarı-siyah|Yeşil-beyaz
Trabzonspor'un renkleri hangileridir?|Bordo-mavi|Sarı-lacivert|Kırmızı-siyah|Turuncu-yeşil
Bir futbol maçının normal süresi kaç dakikadır?|90|80|100|120
Futbolda gol kralı neyi en çok yapar?|Gol|Asist|Faul|Kurtarış
Futbolda kaleyi koruyan oyuncuya ne denir?|Kaleci|Forvet|Libero|Kanat
Futbolda ilk uyarı kartı hangi renktir?|Sarı|Kırmızı|Yeşil|Turuncu
Futbol maçını yöneten kişiye ne denir?|Hakem|Antrenör|Menajer|Kaptan
"Messi" hangi ülkenin millî takımında oynamıştır?|Arjantin|Brezilya|İspanya|Portekiz
"Ronaldo" (Cristiano) hangi ülkenin millî takımında oynamıştır?|Portekiz|Brezilya|İspanya|İtalya
#futbol 2
2000 yılında UEFA Kupası'nı kazanan Türk takımı hangisidir?|Galatasaray|Fenerbahçe|Beşiktaş|Trabzonspor
2000 UEFA Kupası finalinde Galatasaray'ın rakibi kimdi?|Arsenal|Leeds United|Real Madrid|Milan
Türkiye 2002 FIFA Dünya Kupası'nı kaçıncı bitirdi?|Üçüncü|İkinci|Dördüncü|Beşinci
1930'daki ilk FIFA Dünya Kupası'na hangi ülke ev sahipliği yaptı?|Uruguay|Brezilya|İtalya|Arjantin
2022 Dünya Kupası'nı hangi ülke kazandı?|Arjantin|Fransa|Hırvatistan|Brezilya
Camp Nou hangi kulübün stadıdır?|Barcelona|Real Madrid|Valencia|Sevilla
Penaltı noktası kale çizgisine kaç metredir?|11|9,15|10|16,5
VAR sisteminin açılımı nedir?|Video yardımcı hakem|Vücut alan raporu|Verimli atak rotası|Vuruş açı radarı
Bir oyuncunun tek maçta üç gol atmasına ne denir?|Hat-trick|Duble|Asist|Rövanş
Galatasaray'ın stadı hangi semttedir?|Seyrantepe|Kadıköy|Beşiktaş|Ataşehir
Fenerbahçe'nin stadının adı hangi başkandan gelir?|Şükrü Saracoğlu|Süleyman Seba|Ali Sami Yen|Faruk Süren
Real Madrid'in stadının adı nedir?|Santiago Bernabéu|Camp Nou|San Siro|Mestalla
"Kırmızı Şeytanlar" lakaplı İngiliz kulübü hangisidir?|Manchester United|Liverpool|Arsenal|Chelsea
Kaleden dönen topun oyuna sokulduğu köşe vuruşunun adı nedir?|Korner|Taç|Aut|Penaltı
"Kara Kartallar" lakaplı Türk kulübü hangisidir?|Beşiktaş|Eskişehirspor|Altay|Samsunspor
#futbol 3
Türkiye 2002 Dünya Kupası üçüncülük maçında kimi yendi?|Güney Kore|Senegal|Japonya|Brezilya
2005'te İstanbul'daki Şampiyonlar Ligi finalini kim kazandı?|Liverpool|Milan|Barcelona|Porto
2006 Dünya Kupası'nı hangi ülke kazandı?|İtalya|Fransa|Almanya|Brezilya
2014 Dünya Kupası finalinin tek golünü kim attı?|Mario Götze|Thomas Müller|Lionel Messi|Toni Kroos
2010 Dünya Kupası hangi ülkede yapıldı?|Güney Afrika|Almanya|Brezilya|Katar
Süper Lig'de 2009-10 sezonunun şampiyonu kimdir?|Bursaspor|Fenerbahçe|Trabzonspor|Galatasaray
"Tanrı'nın Eli" golünü atan futbolcu kimdir?|Diego Maradona|Pelé|Zico|Romário
Borussia Dortmund hangi ülkenin takımıdır?|Almanya|Avusturya|Belçika|İsviçre
Juventus hangi şehrin takımıdır?|Torino|Milano|Roma|Napoli
Ajax hangi şehrin takımıdır?|Amsterdam|Rotterdam|Eindhoven|Lahey
Celtic ve Rangers hangi şehrin takımlarıdır?|Glasgow|Edinburgh|Dublin|Belfast
2008 Avrupa Şampiyonası'nda Türkiye hangi tura kadar yükseldi?|Yarı final|Final|Çeyrek final|Son 16
Boca Juniors hangi şehrin takımıdır?|Buenos Aires|Montevideo|Santiago|São Paulo
#futbol 4
FIFA Dünya Kupası finalinde ilk "hat-trick" yapan futbolcu kimdir?|Geoff Hurst|Pelé|Gerd Müller|Just Fontaine
Tek bir Dünya Kupası'nda 13 golle rekor kıran oyuncu kimdir?|Just Fontaine|Gerd Müller|Eusébio|Sándor Kocsis
1954 Dünya Kupası'nı hangi ülke kazandı?|Batı Almanya|Macaristan|Brezilya|Uruguay
İlk Avrupa Futbol Şampiyonası'nı (1960) hangi ülke kazandı?|Sovyetler Birliği|İspanya|Yugoslavya|İtalya
Ballon d'Or ödülünü ilk kazanan (1956) futbolcu kimdir?|Stanley Matthews|Alfredo Di Stéfano|Raymond Kopa|Lev Yaşin
Ballon d'Or kazanan tek kaleci kimdir?|Lev Yaşin|Gianluigi Buffon|Dino Zoff|Oliver Kahn
Süper Lig (Millî Lig) ilk hangi yıl oynandı?|1959|1923|1949|1965
"Metin-Ali-Feyyaz" üçlüsü hangi takımda oynadı?|Beşiktaş|Galatasaray|Fenerbahçe|Trabzonspor
#genel 1
Geleneksel anlatımda gökkuşağı kaç renklidir?|7|5|6|9
Bir düzine kaç adettir?|12|10|6|24
Türk alfabesinde kaç harf vardır?|29|26|28|31
Türkiye'de acil çağrı numarası kaçtır?|112|118|182|444
Pusulanın renkli ucu hangi yönü gösterir?|Kuzey|Güney|Doğu|Batı
Bir kilometre kaç metredir?|1.000|100|500|10.000
Artık yıl kaç gündür?|366|364|365|367
Türk alfabesinde kaç ünlü harf vardır?|8|5|6|10
Trafik ışığında kırmızı ne anlama gelir?|Dur|Geç|Hızlan|Park et
Yarım asır kaç yıldır?|50|25|100|10
Bir yüzyıl kaç yıldır?|100|10|50|1.000
Yılın en kısa ayı hangisidir?|Şubat|Nisan|Haziran|Kasım
Kırmızı ile beyaz karışınca hangi renk oluşur?|Pembe|Mor|Turuncu|Yeşil
Mavi ile kırmızı karışınca hangi renk oluşur?|Mor|Yeşil|Turuncu|Pembe
Saatin en hızlı dönen kolu hangisidir?|Saniye|Dakika|Saat|Alarm
Hangisi bir haftanın günü değildir?|Eylül|Salı|Cuma|Pazar
Bir yılda kaç mevsim vardır?|4|2|3|12
Hangisi yazı gereci değildir?|Tornavida|Kurşun kalem|Tebeşir|Dolma kalem
Terzi en çok hangisini kullanır?|İğne|Çekiç|Rende|Pense
Marangozun temel malzemesi nedir?|Ahşap|Cam|Kumaş|Deri
Kuyumcu en çok hangisini satar?|Altın|Kumaş|Ekmek|Kitap
Hangisi mutfakta kullanılan bir araçtır?|Kevgir|Mala|Tırpan|Törpü
Doğum günü pastasında geleneksel olarak ne üflenir?|Mum|Balon|Düdük|Kibrit
Hangisi bir ayakkabı türüdür?|Çizme|Yelek|Bere|Kemer
Kütüphaneden ne ödünç alınır?|Kitap|Ekmek|İlaç|Bilet
Postaneden zarf üzerine geleneksel olarak ne yapıştırılır?|Pul|Etiket|Mühür mumu|Barkod
Hangisi kış giysisidir?|Atkı|Şort|Mayo|Sandalet
Türkiye'de itfaiye için eskiden hangi numara aranırdı?|110|155|156|112
Hangisi bir ulaşım aracı değildir?|Vinç|Tramvay|Vapur|Metro
Satrançta kaç farklı renk taş vardır?|2|3|4|1
Okulda dersin bittiğini genellikle ne haber verir?|Zil|Siren|Davul|Düdük
Bir insanın annesinin kız kardeşi neyidir?|Teyzesi|Halası|Yengesi|Kuzeni
Bir insanın babasının kız kardeşi neyidir?|Halası|Teyzesi|Yengesi|Görümcesi
Bir insanın babasının erkek kardeşi neyidir?|Amcası|Dayısı|Eniştesi|Kayınbiraderi
Bir insanın annesinin erkek kardeşi neyidir?|Dayısı|Amcası|Eniştesi|Bacanağı
Taş, kâğıt, makas oyununda taş neyi yener?|Makası|Kâğıdı|Taşı|Hiçbirini
Taş, kâğıt, makas oyununda kâğıt neyi yener?|Taşı|Makası|Kâğıdı|Hiçbirini
Hangisi üç tekerlekli olabilir?|Çocuk bisikleti|Tren vagonu|Kızak|Kayık
Limonun tadı nasıldır?|Ekşi|Tatlı|Tuzlu|Acı
Dalgıç nerede çalışır?|Su altında|Madende|Gökdelende|Uçakta
Pilotun görev yaptığı yer neresidir?|Kokpit|Köprü üstü|Makine dairesi|Ambar
Kaptan gemiyi nereden yönetir?|Köprü üstünden|Ambardan|Güverte altından|Çapadan
#genel 2
Satranç tahtasında kaç kare vardır?|64|32|49|81
Birleşmiş Milletler'in genel merkezi hangi şehirdedir?|New York|Cenevre|Washington|Brüksel
Klasik bir sudoku tablosu kaça kaçtır?|9 × 9|6 × 6|8 × 8|10 × 10
Mors alfabesinde S harfi nasıl gösterilir?|Üç nokta|Üç çizgi|Bir nokta bir çizgi|İki çizgi
Tavlada her oyuncunun kaç pulu vardır?|15|12|16|18
Jokersiz bir iskambil destesinde kaç kart vardır?|52|48|50|56
DUR trafik levhası kaç kenarlıdır?|8|4|6|10
Eşlerin kız kardeşleri olan iki erkek birbirinin nesidir?|Bacanağı|Kuzeni|Dayısı|Eniştesi
Kocanın kız kardeşi kadının nesidir?|Görümcesi|Baldızı|Eltisi|Yengesi
Karının kız kardeşi erkeğin nesidir?|Baldızı|Görümcesi|Eltisi|Halası
Kardeşlerle evli olan kadınlar birbirinin nesidir?|Eltisi|Görümcesi|Baldızı|Teyzesi
Kitapların arkasındaki 13 haneli uluslararası numara nedir?|ISBN|IBAN|IMEI|ISSN
Telefonların kimliğini belirten 15 haneli numara nedir?|IMEI|IBAN|ISBN|PIN
Trafikte ters üçgen levha ne anlatır?|Yol ver|Dur|Park yasak|Hız sınırı sonu
Trafikte kırmızı ve sarı ışık birlikte yanınca ne yapılır?|Harekete hazırlan|Hızlan|Geri dön|Park et
Damada takılan çiçeğin yeri neresidir?|Yaka|Bilek|Saç|Kemer
Türk Kızılay'ının amblemindeki şekil nedir?|Hilal|Haç|Yıldız|Güneş
Tapu hangi konuda verilen belgedir?|Taşınmaz mülkiyeti|Araç sigortası|Evlilik|Askerlik
Türkiye'de soy ağacı hangi devlet sitesinden sorgulanabilir?|e-Devlet|MERNİS Kart|UYAP Avukat|e-Okul
Evlenme törenini resmî olarak yapan görevli kimdir?|Nikâh memuru|Noter kâtibi|Muhtar azası|Tapu müdürü
Poker elinde "full house" nasıl oluşur?|Üçlü ve ikili|Dört aynı kart|Beş ardışık kart|İki çift
Bir iskambil destesinde kaç "papaz" vardır?|4|2|8|13
Tavlada zarların ikisi de altı gelince ne denir?|Düşeş|Dubara|Hepyek|Dörtcihar
Tavlada zarların ikisi de bir gelince ne denir?|Hepyek|Düşeş|Dubara|Dübeş
Tavlada zarların ikisi de beş gelince ne denir?|Dübeş|Düşeş|Dörtcihar|Dubara
Okey oyununda her renkte sayılar kaça kadar gider?|13|10|12|15
Gemicilikte "iskele" hangi yandır?|Sol|Sağ|Ön|Arka
Gemicilikte "sancak" hangi yandır?|Sağ|Sol|Ön|Arka
Geminin ön tarafına ne denir?|Pruva|Pupa|Kıç|Omurga
Bir deniz mili yaklaşık kaç metredir?|1.852|1.609|1.000|2.200
Bir kara mili yaklaşık kaç metredir?|1.609|1.852|1.000|1.500
Bir inç kaç santimetredir?|2,54|1,54|3,14|5,08
Bir ayak (foot) yaklaşık kaç santimetredir?|30,5|25,4|91,4|45,7
Televizyon ekranı boyutu neresinden ölçülür?|Köşegeninden|Eninden|Boyundan|Çevresinden
"SMS"in Türkçe karşılığı nedir?|Kısa mesaj hizmeti|Sesli mesaj sistemi|Sürekli mobil sinyal|Son mesaj servisi
QR koddaki "QR" ne anlama gelir?|Hızlı yanıt|Kalite raporu|Kare resim|Gizli kayıt
"ATM" ne işe yarar?|Bankacılık işlemi|Hava tahmini|Bilet kontrolü|Araç muayenesi
Bir gros kaç düzinedir?|12|10|6|24
Bir deste kaç adettir?|10|12|20|5
Akü hangi enerjiyi depolar?|Kimyasal|Nükleer|Rüzgâr|Ses
Evliliğin 50. yılı hangi adla anılır?|Altın yıl|Gümüş yıl|Elmas yıl|Kâğıt yıl
Evliliğin 25. yılı hangi adla anılır?|Gümüş yıl|Altın yıl|Elmas yıl|Bakır yıl
#genel 3
Nobel Barış Ödülü hangi şehirde verilir?|Oslo|Stockholm|Cenevre|Lahey
Esperanto dilini kim oluşturdu?|L. L. Zamenhof|J. R. R. Tolkien|Noam Chomsky|Ferdinand de Saussure
Nümizmatik neyle ilgilenir?|Madeni paralar|Pullar|Bayraklar|Haritalar
Interpol'ün genel merkezi hangi şehirdedir?|Lyon|Paris|Viyana|Lahey
Uluslararası Adalet Divanı hangi şehirdedir?|Lahey|Strazburg|New York|Brüksel
Diplomaside "persona non grata" ne demektir?|İstenmeyen kişi|Onur konuğu|Geçici elçi|Gizli tanık
Hukukta "müvekkil" kimdir?|Avukatın temsil ettiği kişi|Hâkim|Bilirkişi|Savcı
"CV" kısaltmasının açılımı nedir?|Curriculum vitae|Career value|Central vita|Corpus verbum
"Vis-à-vis" ne demektir?|Yüz yüze|Yan yana|Adım adım|Bir kez daha
"Alma mater" ne için kullanılır?|Mezun olunan okul|Ana dil|Doğum yeri|İlk iş
"Carpe diem" ne demektir?|Günü yakala|Sanat uzundur|Geldim, gördüm|Barış istiyorsan savaşa hazırlan
"Ad hoc" ne demektir?|Belirli bir amaç için|Sonsuza dek|Gizlice|Yeniden
"De facto" ne demektir?|Fiilen|Yasaca|Geçici|Tersine
"Status quo" ne demektir?|Mevcut durum|Yeni düzen|Son karar|Ortak görüş
"Déjà vu" ne duygusudur?|Daha önce yaşamış olma|Yüksekten düşme|Aşırı sevinç|Yalnızlık
Bir şişe 750 ml şarabın iki katı büyüklükteki şişeye ne ad verilir?|Magnum|Jeroboam|Demi|Balthazar
Halk arasında "yalancı altın" diye bilinen mineral hangisidir?|Pirit|Bakır|Kuvars|Galen
24 ayar altın ne kadar saftır?|Yaklaşık yüzde 100|Yüzde 75|Yüzde 58|Yüzde 91
18 ayar altının saflığı yüzde kaçtır?|75|58,5|91,6|99,9
Hangisi bir düğüm türüdür?|Kazık bağı|Zincir baklası|Kopça|Perçin
Kumaşta "ipek" hangi canlıdan elde edilir?|Tırtıl|Örümcek|Koyun|Midye
Kaşmir hangi hayvandan elde edilir?|Keçi|Deve|Tavşan|Lama
Keten kumaş neyden yapılır?|Bitki lifinden|Hayvan kılından|Petrolden|Ağaç kabuğundan
Dünyada yılbaşına ilk giren ülkelerden biri hangisidir?|Kiribati|İzlanda|Portekiz|Şili
Greenwich hangi kavramla ünlüdür?|Başlangıç meridyeni|Ekvator|Yengeç Dönencesi|Tarih değişim çizgisi
Çin takviminde hangisi burç hayvanı değildir?|Kedi|Fare|Ejderha|Horoz
Zodyakta ilk burç hangisidir?|Koç|Oğlak|Balık|Terazi
Simgesi terazi olan burç hangi elementtendir?|Hava|Su|Ateş|Toprak
#genel 4
El yazısından kişiliği yorumlama uğraşına ne denir?|Grafoloji|Kaligrafi|Etimoloji|Filateli
Pul koleksiyonculuğuna ne ad verilir?|Filateli|Nümizmatik|Kartofili|Heraldik
Bayrakları inceleyen alana ne ad verilir?|Veksilloloji|Heraldik|Toponimi|Sigillografi
Nobel ödülleri ilk kez hangi yıl verildi?|1901|1895|1910|1920
"Quid pro quo" ne demektir?|Karşılığında bir şey|Daha iyisi yok|Kendi kendine|İlk bakışta
"Habeas corpus" ilkesi neyle ilgilidir?|Keyfî tutuklamaya karşı güvence|Miras paylaşımı|Deniz ticareti|Yazar hakları
Michelin yıldızı ilk kez hangi alanda verilmeye başlandı?|Lokanta|Otomobil lastiği|Otel yatağı|Benzin istasyonu
"Heraldik" neyi inceler?|Armaları|Mühürleri|Paraları|Yazıtları
"Horoloji" neyi inceler?|Zaman ölçümü ve saatleri|Falı|Korkuyu|Atları
"Önoloji" neyi inceler?|Şarabı|Rüyaları|Böcekleri|Mağaraları
"Speleoloji" neyi inceler?|Mağaraları|Heceleri|Gölleri|Baharatları
"Kampanoloji" neyi inceler?|Çanları|Kampları|Kampanyaları|Şampanyayı
Triskaidekafobi neyin korkusudur?|13 sayısının|Kapalı alanın|Köpeklerin|Suyun
Agorafobi en çok neyden kaçınmayla bilinir?|Kalabalık ve açık alanlardan|Yılanlardan|Karanlıktan|Kandan
Nomofobi neyin korkusudur?|Telefonsuz kalmanın|Adların|Yasaların|Göçün
Kinofobi neyin korkusudur?|Köpeklerin|Sinemanın|Çinin|Hareketin
"Filantrop" kime denir?|Hayırsever|Pul toplayan|Dilbilimci|Yalnızlığı seven
Duyduğu sesin notasını yardım almadan bilme yetisine ne denir?|Mutlak kulak|Sinestezi|Vibrato|Falsetto
Harfleri veya sayıları renkli algılama durumuna ne denir?|Sinestezi|Disleksi|Afazi|Amnezi
#hayvan 1
Örümceklerin kaç bacağı vardır?|8|6|10|12
Dünyanın en büyük hayvanı hangisidir?|Mavi balina|Afrika fili|Zürafa|Balina köpekbalığı
Kurbağa yavrusuna ne ad verilir?|İribaş|Tırtıl|Palaz|Pupa
Karada en hızlı koşan hayvan hangisidir?|Çita|Aslan|At|Kurt
Aşağıdaki kuşlardan hangisi uçamaz?|Penguen|Serçe|Kartal|Leylek
Bal peteğinin gözleri hangi şekildedir?|Altıgen|Kare|Üçgen|Beşgen
Kanguru yavrusunu nerede taşır?|Kesesinde|Sırtında|Ağzında|Kuyruğunda
En uzun boylu kara hayvanı hangisidir?|Zürafa|Fil|Deve|Gergedan
Hangisi bir memelidir?|Yunus|Köpekbalığı|Penguen|Timsah
Kedinin yavrusuna ne denir?|Enik|Buzağı|Kuzu|Civciv
İneğin yavrusuna ne denir?|Buzağı|Oğlak|Tay|Kuzu
Atın yavrusuna ne denir?|Tay|Sıpa|Buzağı|Malak
Eşeğin yavrusuna ne denir?|Sıpa|Tay|Enik|Oğlak
Keçinin yavrusuna ne denir?|Oğlak|Kuzu|Buzağı|Sıpa
Tavuğun yavrusuna ne denir?|Civciv|Palaz|Enik|Yavruağzı
Arılar nerede yaşar?|Kovanda|Ahırda|Kümeste|Ağılda
Tavuklar nerede barınır?|Kümeste|Ahırda|Kovanda|İnde
Hangisi gece avlanan bir kuştur?|Baykuş|Serçe|Güvercin|Leylek
Evini sırtında taşıyan hayvan hangisidir?|Salyangoz|Solucan|Kurbağa|Çekirge
Hortumu olan hayvan hangisidir?|Fil|Zebra|Ayı|Geyik
Siyah beyaz çizgili hayvan hangisidir?|Zebra|Çakal|Tilki|Vaşak
Rengini değiştirmesiyle ünlü sürüngen hangisidir?|Bukalemun|Kaplumbağa|Engerek|Timsah
Kuşların vücudunu ne kaplar?|Tüy|Pul|Kabuk|Kıl
Balıklar suda ne ile solunum yapar?|Solungaç|Akciğer|Deri|Hortum
Hangisi kümes hayvanıdır?|Hindi|Kartal|Karga|Martı
Kışı uyuyarak geçirmesiyle bilinen hayvan hangisidir?|Ayı|At|Koyun|Aslan
#hayvan 2
Ahtapotun kaç kolu vardır?|8|6|10|12
Uçabilen tek memeli grubu hangisidir?|Yarasalar|Sincaplar|Kirpiler|Lemurlar
Dev pandanın başlıca besini nedir?|Bambu|Okaliptüs|Balık|Akasya
Dişi atın adı nedir?|Kısrak|Aygır|İğdiş|Tay
Damızlık erkek ata ne denir?|Aygır|Kısrak|Sıpa|Teke
Erkek keçiye ne denir?|Teke|Koç|Boğa|Aygır
Erkek koyuna ne denir?|Koç|Teke|Boğa|Manda
At ile eşeğin melezine ne denir?|Katır|Zebroid|Lama|Midilli
Mandanın yavrusuna ne denir?|Malak|Dana|Oğlak|Enik
Tek hörgüçlü deveye ne denir?|Hecin|Baktriyan|Lama|Alpaka
Arı kolonisinde yumurtlayan kimdir?|Kraliçe arı|İşçi arı|Erkek arı|Bekçi arı
Penguenler doğal olarak hangi yarım kürede yoğunlaşır?|Güney|Kuzey|Doğu|Batı
Kutup ayıları doğal olarak nerede yaşar?|Arktik|Antarktika|Alpler|Patagonya
Koala en çok neyin yaprağını yer?|Okaliptüs|Bambu|Meşe|Akasya
En ağır kara hayvanı hangisidir?|Afrika fili|Gergedan|Su aygırı|Zürafa
Boğa güreşinde boğayı asıl kızdıran nedir?|Pelerinin hareketi|Pelerinin rengi|Seyircinin sesi|Kumun kokusu
Sivrisineklerde insanı ısıran hangisidir?|Dişiler|Erkekler|Yalnız yavrular|Hepsi eşit
Yarasalar karanlıkta yönünü en çok nasıl bulur?|Yankıyla|Kokuyla|Işıkla|Dokunarak
Ateş böceği nasıl ışık üretir?|Kimyasal tepkimeyle|Elektrikle|Yansımayla|Sürtünmeyle
Van kedisinin en bilinen özelliği nedir?|Farklı renk gözleri|Kuyruksuz olması|Tüysüz olması|Çizgili olması
Kangal köpeği adını hangi ildeki ilçeden alır?|Sivas|Kars|Bolu|Muğla
Bir grup kurda ne ad verilir?|Sürü|Kovan|Katar|Oğul
Leylekler hangi bacaklarıyla ünlü biçimde dinlenir?|Tek ayak üstünde|Yan yatarak|Baş aşağı|Yüzerek
Örümcekler hangi sınıftandır?|Araknitler|Böcekler|Kabuklular|Sürüngenler
#hayvan 3
Araknofobi neyin korkusudur?|Örümcek|Yılan|Yükseklik|Karanlık
Entomoloji neyi inceler?|Böcekleri|Kuşları|Balıkları|Mantarları
Ornitoloji neyi inceler?|Kuşları|Balıkları|Sürüngenleri|Kayaçları
Ahtapotun kaç kalbi vardır?|3|1|2|4
Hangi memeli yumurtlar?|Ornitorenk|Koala|Armadillo|Tembel hayvan
Yaşayan en büyük kuş türü hangisidir?|Deve kuşu|Emu|Albatros|And kondoru
Denizatlarında yavruları karnında taşıyan hangisidir?|Erkek|Dişi|İkisi birden|Hiçbiri
Mavi kanı olan hayvan hangisidir?|Ahtapot|Köpek balığı|Yunus|Kaplumbağa
Parmak izi insanınkine çok benzeyen hayvan hangisidir?|Koala|Kedi|Ayı|Tavşan
Zürafanın dilinin rengi genellikle nasıldır?|Morumsu siyah|Parlak kırmızı|Beyaz|Sarı
Küp biçimli dışkısıyla bilinen hayvan hangisidir?|Vombat|Kirpi|Porsuk|Kanguru
Flamingoların pembe rengi nereden gelir?|Yedikleri besinden|Güneşten|Kandan|Yaştan
Dünyanın en hızlı dalan kuşu hangisidir?|Gökdoğan|Kartal|Akbaba|Albatros
Kanat açıklığı en geniş kuş hangisidir?|Gezgin albatros|Altın kartal|Leylek|Pelikan
Baykuş başını yaklaşık kaç derece çevirebilir?|270|90|180|360
Bir ineğin midesi kaç bölümlüdür?|4|1|2|3
Karıncayiyenin hangi organı belirgin biçimde yoktur?|Dişi|Dili|Kuyruğu|Pençesi
Balinalar nasıl solunum yapar?|Akciğerle|Solungaçla|Deriyle|Yüzgeçle
Hangi balık kendini şişirerek korunur?|Kirpi balığı|Levrek|Vatoz|Yılan balığı
Elektrik üretebilen balık hangisidir?|Elektrikli yılan balığı|Alabalık|Mürekkep balığı|Palamut
Yengeçler hangi yöne yürümesiyle bilinir?|Yana|Geriye|Yalnız ileri|Daire çizerek
Dünyanın en büyük balığı hangisidir?|Balina köpek balığı|Büyük beyaz köpek balığı|Mavi balina|Orkinos
#hayvan 4
Geriye doğru uçabilen kuş hangisidir?|Sinek kuşu|Kırlangıç|Ebabil|Yalıçapkını
Aksolotl hangi ülkeye özgüdür?|Meksika|Brezilya|Avustralya|Madagaskar
Yaşayan en büyük kertenkele türü hangisidir?|Komodo ejderi|Nil varanı|Yeşil iguana|Gila canavarı
Orka hangi hayvan ailesindendir?|Yunusgiller|Köpek balıkları|Foklar|Mors ailesi
Tardigradlar halk arasında hangi adla bilinir?|Su ayısı|Deniz ineği|Kum faresi|Buz arısı
Latince adı "Canis lupus" olan hayvan hangisidir?|Kurt|Tilki|Çakal|Vaşak
Latince adı "Felis catus" olan hayvan hangisidir?|Ev kedisi|Aslan|Puma|Karakulak
Latince adı "Apis mellifera" olan canlı hangisidir?|Bal arısı|Karınca|Ateş böceği|Kelebek
Dodo kuşu hangi adada yaşamıştı?|Mauritius|Madagaskar|Tazmanya|Galápagos
Bilinen en zehirli kurbağalar hangi kıtanın yağmur ormanlarında yaşar?|Güney Amerika|Avrupa|Afrika|Asya
Tuatara hangi ülkeye özgüdür?|Yeni Zelanda|Avustralya|Endonezya|Şili
Kelaynak kuşlarıyla ünlü ilçemiz hangisidir?|Birecik|Ürgüp|Datça|Pazar
#matematik 1
Bir üçgenin iç açıları toplamı kaç derecedir?|180|90|270|360
Bir karenin kaç köşesi vardır?|4|3|5|6
12 × 12 kaç eder?|144|124|132|154
100'ün yüzde 25'i kaçtır?|25|20|40|75
Bir düzine ile yarım düzinenin toplamı kaçtır?|18|16|20|24
7 × 8 kaç eder?|56|54|63|48
9 × 9 kaç eder?|81|72|90|99
Dairenin çevresinin çapına oranı hangi sayıdır?|Pi|e|Altın oran|Karekök 2
Beş köşesi olan şekil hangisidir?|Beşgen|Altıgen|Yamuk|Üçgen
Yarım kaça karşılık gelir?|0,5|0,2|0,25|0,75
#matematik 2
Roma rakamıyla L kaçtır?|50|5|100|500
Roma rakamıyla D kaçtır?|500|50|100|1.000
En küçük asal sayı hangisidir?|2|0|1|3
Pi sayısının virgülden sonraki ilk iki basamağı nedir?|14|12|41|16
Dik üçgende en uzun kenara ne denir?|Hipotenüs|Dik kenar|Kenarortay|Açıortay
√169 kaçtır?|13|11|12|17
1'den 10'a kadar olan tam sayıların toplamı kaçtır?|55|45|50|60
Bir saatte kaç saniye vardır?|3.600|360|6.000|1.440
Bir günde kaç dakika vardır?|1.440|3.600|1.240|2.400
Bir küpün kaç yüzü vardır?|6|4|8|12
Bir küpün kaç ayrıtı vardır?|12|6|8|10
Bir dik açı kaç derecedir?|90|45|180|60
1'den 100'e kadar sayıların toplamı kaçtır?|5.050|5.000|10.100|4.950
2, 4, 8, 16 dizisinde sıradaki sayı kaçtır?|32|24|20|64
Bir sayının sıfırıncı kuvveti (sayı sıfır değilse) kaçtır?|1|0|Kendisi|10
Roma rakamıyla XC kaçtır?|90|110|60|40
Roma rakamıyla C kaçtır?|100|50|500|1.000
#matematik 3
2'nin 10. kuvveti kaçtır?|1.024|512|1.000|2.048
1, 1, 2, 3, 5, 8, 13 dizisinde sıradaki sayı kaçtır?|21|18|20|26
Bir altıgenin iç açıları toplamı kaç derecedir?|720|540|900|1.080
5! (beş faktöriyel) kaçtır?|120|25|60|125
log₁₀ 1.000 kaçtır?|3|2|4|10
Pisagor teoremi hangi üçgenle ilgilidir?|Dik üçgen|Eşkenar üçgen|Geniş açılı üçgen|İkizkenar üçgen
Hangisi asal sayıdır?|97|91|87|51
17'den sonraki ilk asal sayı kaçtır?|19|18|21|23
Bir sekizgenin iç açıları toplamı kaç derecedir?|1.080|900|1.260|720
İkili sistemde 1010 onluk sistemde kaçtır?|10|8|12|5
Altın oran yaklaşık kaçtır?|1,618|1,414|2,236|1,732
Geometrinin babası olarak anılan matematikçi kimdir?|Öklid|Gauss|Pascal|Fermat
Cebir sözcüğü hangi bilginin kitabından gelir?|Harezmî|İbn Sina|Birûnî|Farabî
#matematik 4
Kendisi dışındaki pozitif bölenlerinin toplamı kendisine eşit olan sayı hangisidir?|28|24|30|36
Euler sayısı e'nin yaklaşık değeri kaçtır?|2,718|1,618|3,142|1,414
Kaç tane düzgün dışbükey çok yüzlü (Platonik cisim) vardır?|5|4|6|7
İki zar atıldığında toplamın 7 gelme olasılığı kaçtır?|1/6|1/12|1/9|1/8
Möbius şeridinin kaç yüzü vardır?|1|2|3|0
Karesi −1 olan sanal birim hangi harfle gösterilir?|i|e|x|n
10 üzeri 100 sayısının adı nedir?|Googol|Trilyon|Katrilyon|Giga
Bir futbol topundaki klasik desende kaç beşgen vardır?|12|20|32|10
İki kişiden en az birinin aynı gün doğma olasılığının yüzde 50'yi geçmesi için bir odada en az kaç kişi gerekir?|23|50|183|100
#mitoloji 1
Yunan mitolojisinde tanrıların kralı kimdir?|Zeus|Hades|Ares|Hermes
Yunan mitolojisinde denizlerin tanrısı kimdir?|Poseidon|Apollon|Zeus|Dionysos
Saçları yılan olan ve bakanı taşa çeviren kimdir?|Medusa|Athena|Hera|Pandora
Yunan mitolojisinde aşk tanrıçası kimdir?|Afrodit|Athena|Hera|Artemis
Yunan mitolojisinde yer altı dünyasının tanrısı kimdir?|Hades|Zeus|Hermes|Apollon
Tek boynuzlu masal atının adı nedir?|Unicorn|Pegasus|Sentor|Grifon
Yunan tanrıları hangi dağda yaşar?|Olimpos|Etna|Ararat|Vezüv
#mitoloji 2
İskandinav mitolojisinde çekiciyle bilinen tanrı kimdir?|Thor|Loki|Odin|Balder
Yunan mitolojisinde kutuyu (küpü) açıp kötülükleri salan kimdir?|Pandora|Helen|Kirke|Persephone
Yarı insan yarı at yaratığa ne denir?|Sentor|Minotor|Satir|Grifon
Kanatlı atın adı nedir?|Pegasus|Kerberos|Hydra|Kimera
Alnında tek gözü olan devlere ne denir?|Kiklop|Titan|Satir|Siren
Topuğundan vurularak ölen kahraman kimdir?|Akhilleus|Herakles|Hektor|Odysseus
Küllerinden yeniden doğan kuş hangisidir?|Anka|Karga|Kartal|Grifon
Dünyayı (gök kubbeyi) omuzlarında taşıyan titan kimdir?|Atlas|Prometheus|Kronos|Okeanos
Yunan mitolojisinde Aşk tanrısı Eros'un Roma'daki adı nedir?|Cupid|Mars|Bacchus|Mercurius
Labirentte yaşayan boğa başlı yaratık hangisidir?|Minotor|Sentor|Sfenks|Medusa
Herakles kaç görevi yerine getirdi?|12|7|10|9
#mitoloji 3
Yunan mitolojisinde ateşi insanlara veren titan kimdir?|Prometheus|Atlas|Kronos|Epimetheus
Mısır mitolojisinde çakal başlı tanrı kimdir?|Anubis|Horus|Thoth|Ra
Roma mitolojisinde savaş tanrısı kimdir?|Mars|Jüpiter|Neptün|Vulcanus
Balmumu kanatlarıyla Güneş'e fazla yaklaşan kimdir?|İkaros|Daidalos|Theseus|Perseus
Zeus'un Roma mitolojisindeki adı nedir?|Jüpiter|Mars|Neptün|Satürn
Sudaki yansımasına âşık olan kimdir?|Narkissos|Adonis|Orfeus|Paris
Ergenekon Destanı'nda Türklere yol gösteren hayvan hangisidir?|Bozkurt|Kartal|At|Geyik
Şahmeran'ın alt gövdesi nasıldır?|Yılan|Balık|At|Aslan
Truva Savaşı'na yol açtığı anlatılan güzel kimdir?|Helen|Penelope|Kassandra|Andromakhe
İskandinav mitolojisinde kıyamet savaşının adı nedir?|Ragnarök|Valhalla|Asgard|Bifröst
#mitoloji 4
Türk mitolojisinde yer altı dünyasının hükümdarı kimdir?|Erlik|Ülgen|Umay|Kayra
İskandinav mitolojisinde Odin'in sekiz ayaklı atı hangisidir?|Sleipnir|Fenrir|Huginn|Jörmungandr
Yunan mitolojisinde ölüleri yer altı nehrinden geçiren kayıkçı kimdir?|Kharon|Kerberos|Thanatos|Hypnos
Türk mitolojisinde çocukları ve anneleri koruyan tanrıça kimdir?|Umay|Erlik|Ülgen|Şahmeran
Mezopotamya destanında ölümsüzlüğü arayan kral kimdir?|Gılgamış|Enkidu|Marduk|Sargon
Hint mitolojisinde fil başlı tanrı kimdir?|Ganeşa|Vişnu|Şiva|Hanuman
Aztek mitolojisinde "Tüylü Yılan" tanrı kimdir?|Quetzalcoatl|Huitzilopochtli|Tlaloc|Viracocha
#muzik 1
Davul hangi çalgı grubundandır?|Vurmalı|Telli|Üflemeli|Yaylı
Bağlama hangi çalgı grubundandır?|Telli|Üflemeli|Vurmalı|Tuşlu
Gitar hangi çalgı grubundandır?|Telli|Vurmalı|Üflemeli|Tuşlu
"Dağlar Dağlar" şarkısıyla tanınan sanatçı kimdir?|Barış Manço|Cem Karaca|Erkin Koray|Tarkan
"Thriller" albümü hangi sanatçıya aittir?|Michael Jackson|Prince|Madonna|Elvis Presley
Piyanoda tuşların iki rengi hangileridir?|Siyah ve beyaz|Kırmızı ve siyah|Mavi ve beyaz|Sarı ve siyah
Orkestrayı kim yönetir?|Şef|Solist|Suflör|Koreograf
Hangisi bir nota adıdır?|Sol|Sağ|Üst|Alt
"Domates Biber Patlıcan" şarkısı kime aittir?|Barış Manço|Cem Karaca|Kayahan|İlhan İrem
Keman neyle çalınır?|Yay|Mızrap|Tokmak|Baget
Ney hangi tür çalgıdır?|Üflemeli|Telli|Vurmalı|Tuşlu
"Şımarık" şarkısıyla dünyada tanınan şarkıcı kimdir?|Tarkan|Mustafa Sandal|Kenan Doğulu|Serdar Ortaç
#muzik 2
"Neşeye Övgü"nün yer aldığı 9. Senfoni kime aittir?|Beethoven|Mozart|Bach|Schubert
Standart bir piyanoda kaç tuş vardır?|88|76|80|96
"Türk Marşı" diye bilinen piyano bölümü hangi bestecinindir?|Mozart|Chopin|Liszt|Haydn
"Minik Serçe" lakaplı sanatçı kimdir?|Sezen Aksu|Ajda Pekkan|Nilüfer|Sibel Can
"Süperstar" lakaplı sanatçı kimdir?|Ajda Pekkan|Sezen Aksu|Hadise|Gülşen
"Sanat Güneşi" lakaplı sanatçı kimdir?|Zeki Müren|Müzeyyen Senar|Münir Nurettin Selçuk|İbrahim Tatlıses
"Uzun ince bir yoldayım" türküsünün ozanı kimdir?|Âşık Veysel|Neşet Ertaş|Mahzuni Şerif|Karacaoğlan
"Bozkırın Tezenesi" lakaplı sanatçı kimdir?|Neşet Ertaş|Âşık Veysel|Musa Eroğlu|Arif Sağ
"Resimdeki Gözyaşları" şarkısının sanatçısı kimdir?|Cem Karaca|Barış Manço|Erkin Koray|Fikret Kızılok
ABBA hangi ülkenin grubudur?|İsveç|Norveç|Danimarka|İngiltere
"Kral" (The King) lakaplı Amerikalı şarkıcı kimdir?|Elvis Presley|Frank Sinatra|Chuck Berry|Johnny Cash
Standart bir gitarda kaç tel vardır?|6|4|8|10
Kemanda kaç tel vardır?|4|6|5|3
Reggae'nin en ünlü ismi kimdir?|Bob Marley|Jimi Hendrix|Ray Charles|Otis Redding
#muzik 3
"Dört Mevsim" konçertolarının bestecisi kimdir?|Antonio Vivaldi|Johann Sebastian Bach|Georg Friedrich Händel|Joseph Haydn
"Kuğu Gölü" balesinin bestecisi kimdir?|Pyotr İlyiç Çaykovski|İgor Stravinski|Sergey Prokofyev|Sergey Rahmaninov
"Figaro'nun Düğünü" operasının bestecisi kimdir?|Mozart|Rossini|Verdi|Puccini
"Carmen" operasının bestecisi kimdir?|Georges Bizet|Giuseppe Verdi|Charles Gounod|Giacomo Puccini
Queen grubunun solisti kimdi?|Freddie Mercury|David Bowie|Mick Jagger|Robert Plant
2003 Eurovision Şarkı Yarışması'nı Türkiye adına kim kazandı?|Sertab Erener|Şebnem Paralı|Athena|Hadise
The Beatles hangi şehirde kuruldu?|Liverpool|Londra|Manchester|Birmingham
İstiklal Marşı'nın bugünkü bestesi kime aittir?|Osman Zeki Üngör|Ali Rıfat Çağatay|Ahmed Adnan Saygun|Cemal Reşit Rey
Beethoven yaşamının ilerleyen yıllarında hangi duyusunu yitirdi?|İşitme|Görme|Koku|Tat
"Für Elise" kimin eseridir?|Beethoven|Mozart|Chopin|Bach
Pavarotti hangi alanda ünlüdür?|Opera|Bale|Caz piyanosu|Orkestra şefliği
Fado hangi ülkenin müziğidir?|Portekiz|İspanya|İtalya|Brezilya
Tango hangi ülkeyle özdeşleşmiştir?|Arjantin|Küba|İspanya|Meksika
Flamenko hangi ülkeyle özdeşleşmiştir?|İspanya|Portekiz|Arjantin|İtalya
Nirvana grubunun solisti kimdi?|Kurt Cobain|Eddie Vedder|Dave Grohl|Chris Cornell
#muzik 4
"The Dark Side of the Moon" albümü hangi gruba aittir?|Pink Floyd|Led Zeppelin|Deep Purple|Genesis
"Bahar Ayini" balesinin bestecisi kimdir?|İgor Stravinski|Pyotr İlyiç Çaykovski|Maurice Ravel|Claude Debussy
Türk Beşleri'nden biri olan ve "Yunus Emre Oratoryosu"nu besteleyen kimdir?|Ahmed Adnan Saygun|Ulvi Cemal Erkin|Cemal Reşit Rey|Necil Kâzım Akses
Notada bir birlik kaç dörtlüğe eşittir?|4|2|8|16
"Bolero"nun bestecisi kimdir?|Maurice Ravel|Claude Debussy|Erik Satie|Georges Bizet
"Peer Gynt" süitlerinin bestecisi kimdir?|Edvard Grieg|Jean Sibelius|Antonín Dvořák|Franz Liszt
"Lüküs Hayat" operetinin bestecisi kimdir?|Cemal Reşit Rey|Muhlis Sabahattin|Nevit Kodallı|Osman Zeki Üngör
Müzikte "piano" terimi ne anlama gelir?|Hafif sesle|Kuvvetli|Hızlı|Neşeli
Müzikte "allegro" ne anlama gelir?|Hızlı ve neşeli|Çok yavaş|Kısık|Tekrar
#otomobil 1
Logosunda şaha kalkmış at bulunan İtalyan marka hangisidir?|Ferrari|Fiat|Maserati|Alfa Romeo
Logosunda dört halka bulunan marka hangisidir?|Audi|BMW|Toyota|Opel
Türkiye'nin elektrikli otomobil markası hangisidir?|Togg|Dacia|Seat|Škoda
Otomobilde hızı gösteren gösterge hangisidir?|Kilometre saati|Yakıt göstergesi|Hararet|Saat
Otomobili durduran pedal hangisidir?|Fren|Gaz|Debriyaj|Marş
Yağmurda ön camı ne temizler?|Silecek|Klima|Korna|Ayna
Logosunda üç kollu yıldız bulunan marka hangisidir?|Mercedes-Benz|Audi|Volvo|Renault
Otomobilde yedek lastiğin halk arasındaki adı nedir?|Stepne|Jant|Balata|Şanzıman
#otomobil 2
Toyota hangi ülkenin markasıdır?|Japonya|Güney Kore|Almanya|ABD
BMW'nin merkezi hangi şehirdedir?|Münih|Stuttgart|Berlin|Wolfsburg
1961'de Eskişehir'de üretilen Türk otomobili hangisidir?|Devrim|Anadol|Murat 124|Tofaş Şahin
Renault hangi ülkenin markasıdır?|Fransa|İtalya|İspanya|Belçika
Hyundai hangi ülkenin markasıdır?|Güney Kore|Japonya|Çin|Tayvan
Škoda hangi ülkenin markasıdır?|Çekya|Slovakya|Polonya|Avusturya
Lamborghini'nin logosundaki hayvan hangisidir?|Boğa|At|Aslan|Kobra
Peugeot'nun logosundaki hayvan hangisidir?|Aslan|Boğa|Kartal|Jaguar
Porsche'nin merkezi hangi şehirdedir?|Stuttgart|Münih|Berlin|Köln
Dizel motoru geliştiren mühendis kimdir?|Rudolf Diesel|Karl Benz|Nikolaus Otto|Henry Ford
Türkiye'de uzun yıllar üretilen "Doğan, Şahin, Kartal" hangi fabrikanındı?|Tofaş|Otosan|Oyak-Renault|Karsan
#otomobil 3
Volvo hangi ülkede kurulmuştur?|İsveç|Norveç|Almanya|Hollanda
1886'da patentli ilk otomobili yapan kimdir?|Karl Benz|Henry Ford|Rudolf Diesel|Ferdinand Porsche
ABS ne işe yarar?|Frende tekerleğin kilitlenmesini önler|Yakıtı süzer|Motoru soğutur|Vitesi değiştirir
Ferrari'nin kurucusunun ön adı nedir?|Enzo|Ferruccio|Giovanni|Luigi
Lamborghini firması önceden en çok ne üretiyordu?|Traktör|Uçak|Bisiklet|Gemi
"Beetle" ya da halk arasındaki adıyla "Vosvos" hangi markanındır?|Volkswagen|Opel|Fiat|Citroën
1966'da üretimine başlanan ilk seri Türk otomobili hangisidir?|Anadol|Devrim|Murat 124|Togg
Formula 1'de yedi kez şampiyon olan Alman pilot kimdir?|Michael Schumacher|Sebastian Vettel|Nico Rosberg|Mika Häkkinen
#otomobil 4
Üç noktalı emniyet kemerini geliştiren mühendis Nils Bohlin hangi markada çalışıyordu?|Volvo|Saab|Mercedes-Benz|Ford
Wankel motorunun belirgin özelliği nedir?|Döner pistonlu olması|Pistonsuz elektrikli olması|Buharla çalışması|Hava yastıklı olması
Henry Ford'un hareketli bantla seri ürettiği ünlü model hangisidir?|Model T|Mustang|Thunderbird|Edsel
Dört zamanlı motorda zamanların doğru sırası hangisidir?|Emme, sıkıştırma, yanma, egzoz|Yanma, emme, egzoz, sıkıştırma|Egzoz, sıkıştırma, emme, yanma|Sıkıştırma, emme, yanma, egzoz
Diferansiyel ne işe yarar?|Virajda tekerlekleri farklı hızda döndürür|Yakıtı ateşler|Direksiyonu hafifletir|Aküyü şarj eder
24 saatlik ünlü dayanıklılık yarışı hangi şehirde yapılır?|Le Mans|Monza|Monako|Spa
Katalitik konvertör ne yapar?|Egzoz gazlarını temizler|Yağı soğutur|Vitesi değiştirir|Havayı ısıtır
#oyun 1
Süper Mario'nun mesleği genellikle nasıl anlatılır?|Tesisatçı|Aşçı|Polis|Pilot
Blok kırıp inşa yapılan ünlü oyun hangisidir?|Minecraft|FIFA|Need for Speed|Tekken
Pac-Man labirentte kimlerden kaçar?|Hayaletlerden|Robotlardan|Zombilerden|Ejderhalardan
Süper Mario'nun kardeşinin adı nedir?|Luigi|Wario|Yoshi|Toad
Pokémon serisinin sarı renkli ünlü karakteri kimdir?|Pikachu|Charmander|Bulbasaur|Squirtle
Mavi kirpi olan oyun kahramanı kimdir?|Sonic|Crash|Spyro|Rayman
"GTA" en çok nasıl bir oyundur?|Açık dünya aksiyon|Bulmaca|Çiftlik|Kart
Tetris'te ne yapılır?|Bloklar dizilir|Araba yarıştırılır|Çiftlik kurulur|Savaş yönetilir
#oyun 2
PlayStation'ı hangi şirket üretir?|Sony|Nintendo|Microsoft|Sega
"The Legend of Zelda" serisinin oynanan kahramanı kimdir?|Link|Zelda|Ganon|Epona
Tetris'i kim yarattı?|Aleksey Pajitnov|Shigeru Miyamoto|Hideo Kojima|John Romero
"Fortnite"ı hangi şirket geliştirdi?|Epic Games|Riot Games|Valve|Ubisoft
"League of Legends"ı hangi şirket geliştirdi?|Riot Games|Blizzard|Valve|Epic Games
Xbox'ı hangi şirket üretir?|Microsoft|Sony|Nintendo|Sega
"Minecraft"ı ilk geliştiren İsveçli kimdir?|Markus Persson|Gabe Newell|Hideo Kojima|John Carmack
"Among Us"ta gizli haine ne denir?|Impostor|Boss|Zerg|Ghost
Lara Croft hangi serinin kahramanıdır?|Tomb Raider|Resident Evil|Uncharted|Metroid
#oyun 3
"The Witcher 3" oyununun ana kahramanı kimdir?|Geralt|Ezio|Kratos|Dante
"Half-Life" serisini hangi stüdyo geliştirdi?|Valve|id Software|Blizzard|Epic Games
"Mount & Blade" serisini geliştiren Türk stüdyosu hangisidir?|TaleWorlds|Peak Games|Crytek|Gram Games
"God of War" serisinin kahramanı kimdir?|Kratos|Geralt|Nathan Drake|Joel
"Assassin's Creed" serisini hangi şirket yayımlar?|Ubisoft|EA|Activision|Capcom
"Street Fighter" serisini hangi şirket geliştirdi?|Capcom|Namco|Konami|SNK
"The Last of Us"ta Joel'in koruduğu kızın adı nedir?|Ellie|Sarah|Clementine|Tess
"Age of Empires" hangi türdedir?|Gerçek zamanlı strateji|Yarış|Platform|Dövüş
#oyun 4
"Metal Gear" serisinin yaratıcısı kimdir?|Hideo Kojima|Shinji Mikami|Yu Suzuki|Hironobu Sakaguchi
Mario karakteri ilk kez hangi oyunda göründü?|Donkey Kong|Super Mario Bros.|Mario Bros.|Wrecking Crew
"BioShock" oyununun geçtiği su altı kentinin adı nedir?|Rapture|Columbia|Atlantis|Dunwall
İlk ticari başarı kazanan atari oyunu 1972'de hangisiydi?|Pong|Pac-Man|Space Invaders|Asteroids
"Doom"u geliştiren stüdyo hangisidir?|id Software|Valve|Epic Games|3D Realms
"Civilization" serisinin yaratıcısı kimdir?|Sid Meier|Will Wright|Peter Molyneux|Richard Garriott
"The Sims" ve "SimCity"nin yaratıcısı kimdir?|Will Wright|Sid Meier|John Carmack|Shigeru Miyamoto
#sanat 1
Mona Lisa tablosunu kim yaptı?|Leonardo da Vinci|Pablo Picasso|Vincent van Gogh|Claude Monet
Eşeğine ters binmesiyle bilinen halk kahramanı kimdir?|Nasreddin Hoca|Keloğlan|Karagöz|Dede Korkut
Gölge oyununda Karagöz'ün arkadaşı kimdir?|Hacivat|Pişekâr|Kavuklu|İbiş
Selimiye Camii'nin mimarı kimdir?|Mimar Sinan|Mimar Kemaleddin|Sedefkâr Mehmed Ağa|Vedat Tek
Sarı ile mavi boya karışınca hangi renk oluşur?|Yeşil|Mor|Turuncu|Kahverengi
Ebru sanatında boyalar önce neyin üzerine serpilir?|Yoğunlaştırılmış su|Islak kil|Cam|Ahşap
Origami hangi malzemeyi katlama sanatıdır?|Kâğıt|Kumaş|Metal|Deri
Tiyatroda oyuncuların oynadığı yere ne denir?|Sahne|Fuaye|Kulis|Gişe
Ressamın boyalarını karıştırdığı gereç hangisidir?|Palet|Şövale|Tuval|Fırça
Resim yapılırken tuvalin konduğu ayaklık hangisidir?|Şövale|Palet|Spatula|Çerçeve
Heykeltıraş ne yapar?|Heykel|Resim|Beste|Roman
Balerin hangi sanatla ilgilenir?|Bale|Ebru|Çini|Hat
#sanat 2
"Kaplumbağa Terbiyecisi" tablosu kime aittir?|Osman Hamdi Bey|Şeker Ahmed Paşa|İbrahim Çallı|Hoca Ali Rıza
"Yıldızlı Gece" tablosunu kim yaptı?|Vincent van Gogh|Claude Monet|Paul Cézanne|Paul Gauguin
"Guernica" tablosunu kim yaptı?|Pablo Picasso|Salvador Dalí|Joan Miró|Henri Matisse
Floransa'daki beş metreyi aşan mermer Davut heykeli kimin eseridir?|Michelangelo|Donatello|Bernini|Auguste Rodin
Topkapı Sarayı hangi şehirdedir?|İstanbul|Edirne|Bursa|Manisa
İznik en çok hangi el sanatıyla ünlüdür?|Çinicilik|Bakırcılık|Halıcılık|Telkâri
Louvre Müzesi hangi şehirdedir?|Paris|Londra|Madrid|Viyana
Güzel yazı yazma sanatı olan hüsnühat hangi alfabeyledir?|Arap|Latin|Kiril|Yunan
Süleymaniye Camii'nin mimarı kimdir?|Mimar Sinan|Mimar Kemaleddin|Balyan ailesi|Sedefkâr Mehmed Ağa
Sultanahmet Camii'nin mimarı kimdir?|Sedefkâr Mehmed Ağa|Mimar Sinan|Mimar Hayreddin|Davud Ağa
Sistina Şapeli'nin tavanını kim boyadı?|Michelangelo|Raffaello|Leonardo da Vinci|Caravaggio
"Son Akşam Yemeği" duvar resmi kime aittir?|Leonardo da Vinci|Michelangelo|Raffaello|Tiziano
"Ayçiçekleri" serisinin ressamı kimdir?|Vincent van Gogh|Claude Monet|Paul Gauguin|Henri Matisse
Kendi kulağını kestiği anlatılan ressam kimdir?|Vincent van Gogh|Pablo Picasso|Edvard Munch|Salvador Dalí
Osmanlı'da kitapları süsleyen küçük resim sanatına ne denir?|Minyatür|Tezhip|Ebru|Hat
#sanat 3
"Çığlık" tablosunu kim yaptı?|Edvard Munch|Egon Schiele|Gustav Klimt|Wassily Kandinsky
"İnci Küpeli Kız" tablosunu kim yaptı?|Johannes Vermeer|Rembrandt|Jan van Eyck|Frans Hals
Eriyen saatlerin olduğu "Belleğin Azmi" kimin tablosudur?|Salvador Dalí|René Magritte|Max Ernst|Joan Miró
Altın varaklı "Öpücük" tablosu kime aittir?|Gustav Klimt|Alphonse Mucha|Egon Schiele|Marc Chagall
Barselona'daki Sagrada Família'nın ünlü mimarı kimdir?|Antoni Gaudí|Le Corbusier|Santiago Calatrava|Frank Gehry
Vatikan'daki "Atina Okulu" freskini kim yaptı?|Raffaello|Michelangelo|Botticelli|Caravaggio
"Nilüferler" serisinin ressamı kimdir?|Claude Monet|Édouard Manet|Edgar Degas|Paul Cézanne
Kaş hatları ve otoportreleriyle ünlü Meksikalı ressam kimdir?|Frida Kahlo|Diego Rivera|Georgia O'Keeffe|Tamara de Lempicka
Kübizmin öncülerinden biri kimdir?|Georges Braque|Claude Monet|Gustav Klimt|Edvard Munch
Pop art'ın Campbell çorba kutularıyla ünlü ismi kimdir?|Andy Warhol|Roy Lichtenstein|Jackson Pollock|Keith Haring
Balerin resimleriyle ünlü Fransız sanatçı kimdir?|Edgar Degas|Auguste Renoir|Paul Cézanne|Henri Rousseau
Louvre'un önündeki piramidin malzemesi ağırlıkla nedir?|Cam|Mermer|Ahşap|Tunç
Prado Müzesi hangi şehirdedir?|Madrid|Barselona|Lizbon|Roma
Ermitaj Müzesi hangi şehirdedir?|St. Petersburg|Moskova|Kiev|Varşova
#sanat 4
"Las Meninas" tablosunu kim yaptı?|Diego Velázquez|Francisco Goya|El Greco|Bartolomé Murillo
"Gece Devriyesi" tablosunu kim yaptı?|Rembrandt|Johannes Vermeer|Peter Paul Rubens|Frans Hals
Noktacılık (puantilizm) tekniğinin öncüsü kimdir?|Georges Seurat|Edgar Degas|Henri Matisse|Édouard Manet
"Düşünen Adam" heykeli kime aittir?|Auguste Rodin|Donatello|Antonio Canova|Constantin Brâncuși
Damlatma tekniğiyle tanınan Amerikalı ressam kimdir?|Jackson Pollock|Mark Rothko|Andy Warhol|Edward Hopper
"Venüs'ün Doğuşu" tablosu kime aittir?|Sandro Botticelli|Tiziano|Raffaello|Giorgione
Işık-gölge karşıtlığına resimde ne ad verilir?|Chiaroscuro|Fresk|Sfumato|Kolaj
"Bu bir pipo değildir" yazılı tablo kime aittir?|René Magritte|Salvador Dalí|Marcel Duchamp|Max Ernst
#sinema 1
"Titanic" (1997) filminde Jack'i kim canlandırır?|Leonardo DiCaprio|Brad Pitt|Tom Cruise|Johnny Depp
Harry Potter hangi büyücülük okulunda okur?|Hogwarts|Durmstrang|Beauxbatons|Ilvermorny
"Hababam Sınıfı"nda Mahmut Hoca'yı kim canlandırdı?|Münir Özkul|Kemal Sunal|Şener Şen|Adile Naşit
"Aslan Kral" filmindeki yavru aslanın adı nedir?|Simba|Mufasa|Scar|Pumba
"Kayıp Balık Nemo"da Nemo nasıl bir balıktır?|Palyaço balığı|Köpek balığı|Balon balığı|Japon balığı
Hababam Sınıfı'nda İnek Şaban'ı kim canlandırdı?|Kemal Sunal|Şener Şen|İlyas Salman|Halit Akçatepe
Süper kahraman Örümcek Adam'ın gerçek adı nedir?|Peter Parker|Clark Kent|Bruce Wayne|Tony Stark
Batman'in gerçek adı nedir?|Bruce Wayne|Clark Kent|Peter Parker|Steve Rogers
"Buz Devri"ndeki Manny nasıl bir hayvandır?|Mamut|Tembel hayvan|Sincap|Kaplan
Sinema ödülü Oscar'ın ödülü neye benzer?|Altın renkli insan heykeli|Gümüş ayı|Kristal küre|Altın palmiye dalı
#sinema 2
"Jurassic Park" (1993) filminin yönetmeni kimdir?|Steven Spielberg|George Lucas|James Cameron|Ridley Scott
"Baba" (1972) filminin yönetmeni kimdir?|Francis Ford Coppola|Martin Scorsese|Brian De Palma|Sergio Leone
"Matrix" filminde Neo'yu kim canlandırır?|Keanu Reeves|Will Smith|Laurence Fishburne|Hugo Weaving
"G.O.R.A." filminin başrol oyuncusu kimdir?|Cem Yılmaz|Şahan Gökbakar|Ata Demirer|Yılmaz Erdoğan
"Vizontele" filminin yazarı ve başrol oyuncusu kimdir?|Yılmaz Erdoğan|Cem Yılmaz|Çağan Irmak|Haluk Bilginer
"Babam ve Oğlum" filminin yönetmeni kimdir?|Çağan Irmak|Nuri Bilge Ceylan|Yavuz Turgul|Ferzan Özpetek
"Eşkıya" filminde Baran'ı kim canlandırdı?|Şener Şen|Uğur Yücel|Kadir İnanır|Tarık Akan
"Selvi Boylum Al Yazmalım"ın başrol çiftinden biri Türkan Şoray, diğeri kimdir?|Kadir İnanır|Tarık Akan|Cüneyt Arkın|Ediz Hun
"Yıldız Savaşları"nda Luke'un babası kimdir?|Darth Vader|Obi-Wan Kenobi|Han Solo|Yoda
"Karayip Korsanları"nda Jack Sparrow'u kim oynar?|Johnny Depp|Orlando Bloom|Geoffrey Rush|Brad Pitt
"Rocky" filmlerinin başrolü kimdir?|Sylvester Stallone|Arnold Schwarzenegger|Bruce Willis|Mel Gibson
Cannes Film Festivali'nin büyük ödülünün adı nedir?|Altın Palmiye|Altın Ayı|Altın Aslan|Altın Portakal
Antalya Film Festivali'nin ödülünün adı nedir?|Altın Portakal|Altın Koza|Altın Palmiye|Altın Ayı
#sinema 3
"Bir Zamanlar Anadolu'da" filminin yönetmeni kimdir?|Nuri Bilge Ceylan|Zeki Demirkubuz|Semih Kaplanoğlu|Fatih Akın
"Sapık" (Psycho, 1960) filminin yönetmeni kimdir?|Alfred Hitchcock|Orson Welles|Billy Wilder|Stanley Kubrick
2020'de En İyi Film Oscar'ını kazanan "Parazit" hangi ülke yapımıdır?|Güney Kore|Japonya|Çin|Tayland
Adana Film Festivali'nin ödülünün adı nedir?|Altın Koza|Altın Portakal|Altın Kelebek|Altın Lale
Berlin Film Festivali'nin büyük ödülü hangisidir?|Altın Ayı|Altın Aslan|Altın Palmiye|Altın Küre
Venedik Film Festivali'nin büyük ödülü hangisidir?|Altın Aslan|Altın Ayı|Altın Palmiye|Altın Leopar
"Kış Uykusu" ile Altın Palmiye kazanan yönetmen kimdir?|Nuri Bilge Ceylan|Yılmaz Güney|Zeki Demirkubuz|Reha Erdem
"Ucuz Roman" filminin yönetmeni kimdir?|Quentin Tarantino|Martin Scorsese|David Fincher|Guy Ritchie
"Yıldızlararası" filminin yönetmeni kimdir?|Christopher Nolan|Ridley Scott|James Cameron|Denis Villeneuve
"Kuzuların Sessizliği"nde Hannibal Lecter'ı kim oynar?|Anthony Hopkins|Jack Nicholson|Al Pacino|Robert De Niro
Charlie Chaplin'in ünlü karakterinin adı nedir?|Şarlo|Lorel|Hardi|Keaton
#sinema 4
1982'de Altın Palmiye'yi paylaşan "Yol" filminin senaristi kimdir?|Yılmaz Güney|Atıf Yılmaz|Metin Erksan|Ömer Lütfi Akad
"Yedi Samuray" filminin yönetmeni kimdir?|Akira Kurosawa|Yasujirō Ozu|Kenji Mizoguchi|Hayao Miyazaki
"Metropolis" (1927) filminin yönetmeni kimdir?|Fritz Lang|F. W. Murnau|Robert Wiene|Sergey Ayzenştayn
İlk Akademi Ödülleri'nde En İyi Film seçilen yapım hangisidir?|Wings|Sunrise|Metropolis|Ben-Hur
"Yurttaş Kane" filminin yönetmeni ve başrolü kimdir?|Orson Welles|Alfred Hitchcock|John Ford|Charlie Chaplin
"Susuz Yaz" filmiyle 1964'te Altın Ayı kazanan yönetmen kimdir?|Metin Erksan|Lütfi Akad|Halit Refiğ|Yılmaz Güney
"Yedinci Mühür" filminin yönetmeni kimdir?|Ingmar Bergman|Federico Fellini|Andrey Tarkovski|Akira Kurosawa
"Ayna" ve "Stalker" filmlerinin yönetmeni kimdir?|Andrey Tarkovski|Sergey Bondarçuk|Ingmar Bergman|Krzysztof Kieślowski
#spor 1
Basketbolda bir takım sahada kaç oyuncuyla oynar?|5|6|7|4
Salon voleybolunda bir takım sahada kaç oyuncuyla oynar?|6|5|7|8
Olimpiyat bayrağında kaç halka vardır?|5|4|6|7
Kırkpınar Yağlı Güreşleri hangi ilde yapılır?|Edirne|Balıkesir|Antalya|Tekirdağ
Naim Süleymanoğlu hangi sporda olimpiyat şampiyonu oldu?|Halter|Güreş|Boks|Judo
Wimbledon hangi sporun turnuvasıdır?|Tenis|Golf|Kriket|Badminton
Satrançta mat edilmeye çalışılan taş hangisidir?|Şah|Vezir|Kale|Fil
Boks maçları hangi alanda yapılır?|Ring|Kort|Pist|Parke
Basketbolda isabetli bir serbest atış kaç puandır?|1|2|3|4
Yaz Olimpiyatları normalde kaç yılda bir düzenlenir?|4|2|3|5
Basketbolda topu sürerek ilerlemeye ne denir?|Dripling|Blok|Ribaunt|Smaç
Voleybolda oyuna topu sokan vuruşa ne denir?|Servis|Pas|Blok|Manşet
Teniste topa neyle vurulur?|Raket|Sopa|Istaka|Pala
Bilardoda topa neyle vurulur?|Istaka|Raket|Golf sopası|Kürek
Kayak hangi yüzeyde yapılır?|Kar|Kum|Çim|Asfalt
Güreş hangi zeminde yapılır?|Minder|Buz|Parke|Kort
#spor 2
Maratonun resmî uzunluğu kaç kilometredir?|42,195|40|41,5|45,195
Dekatlon kaç branştan oluşur?|10|5|7|12
Usain Bolt'un 2009'da kırdığı 100 metre dünya rekoru kaç saniyedir?|9,58|9,69|9,72|9,81
Sumo hangi ülkenin geleneksel sporudur?|Japonya|Çin|Güney Kore|Tayland
Tekvando hangi ülke kökenlidir?|Kore|Japonya|Çin|Vietnam
Fransa Bisiklet Turu'nda genel klasman lideri hangi renk mayo giyer?|Sarı|Yeşil|Kırmızı|Beyaz
Golfte bir çukuru par'ın bir vuruş altında tamamlamaya ne denir?|Birdie|Bogey|Eagle|Albatros
Muhammed Ali hangi sporun efsanesidir?|Boks|Basketbol|Atletizm|Güreş
Basketbolda pota çemberi yerden kaç metre yüksektedir?|3,05|2,75|2,90|3,50
Triatlonda aşağıdakilerden hangisi yoktur?|Kürek|Yüzme|Bisiklet|Koşu
"Filenin Sultanları" hangi milli takımın lakabıdır?|Kadın voleybol|Kadın basketbol|Kadın futbol|Kadın hentbol
Olimpik yüzme havuzunun uzunluğu kaç metredir?|50|25|75|100
"12 Dev Adam" hangi milli takımın lakabıdır?|Erkek basketbol|Erkek voleybol|Erkek futbol|Erkek hentbol
Judoda birinci dan derecesini hangi renk kuşak gösterir?|Siyah|Sarı|Mavi|Beyaz
Basketbolda uzak çizginin gerisinden atılan basket kaç sayıdır?|3|2|4|1
Voleybolda bir set (beşinci hariç) kaç sayıda biter?|25|15|21|30
Teniste "15, 30" sonrası hangi sayı gelir?|40|45|50|60
Formula 1'de yarış bitiminde hangi bayrak sallanır?|Damalı|Kırmızı|Sarı|Mavi
Boksta maçı bitiren yere serilme durumunun kısaltması nedir?|KO|VAR|MVP|DNF
Olimpiyat meşalesi geleneksel olarak nerede yakılır?|Olympia|Atina Akropolü|Roma|Lozan
Yüzmede sırtüstü dışında hangisi bir stildir?|Kelebek|Kartal|Yılan|Ok
Curling hangi zeminde oynanır?|Buz|Çim|Kum|Parke
Kulplu beygir hangi sporun aletidir?|Cimnastik|Okçuluk|Bisiklet|Satranç
#spor 3
1896'daki ilk modern Olimpiyat Oyunları hangi şehirde yapıldı?|Atina|Paris|Londra|Roma
Türkiye'nin ilk olimpiyat şampiyonu kimdir?|Yaşar Erkan|Yaşar Doğu|Celal Atik|Hamza Yerlikaya
1992 Yaz Olimpiyatları hangi şehirde yapıldı?|Barselona|Atlanta|Seul|Sidney
2008 Yaz Olimpiyatları hangi şehirde yapıldı?|Pekin|Atina|Londra|Tokyo
Mete Gazoz Tokyo 2020'de hangi dalda altın madalya kazandı?|Okçuluk|Atıcılık|Eskrim|Cimnastik
Heptatlon kaç branştan oluşur?|7|5|8|10
Beyzbolda savunma yapan takım sahada kaç oyuncuyla oynar?|9|8|10|11
Buz hokeyinde bir takım kaleci dahil buzda kaç oyuncuyla başlar?|6|5|7|8
15'li ragbide "try" (sayı) kaç puandır?|5|3|6|7
Snooker'da siyah top kaç puandır?|7|5|6|8
Olimpiyatlarda cimnastikte ilk "tam 10" puanı kim aldı?|Nadia Comăneci|Olga Korbut|Larisa Latinina|Simone Biles
Davis Kupası hangi sporda düzenlenir?|Tenis|Golf|Yelken|Badminton
1985'te Karpov'u yenerek dünya satranç şampiyonu olan kimdir?|Garri Kasparov|Bobby Fischer|Viswanathan Anand|Mihail Tal
Dick Fosbury'nin adını taşıyan teknik hangi dalda kullanılır?|Yüksek atlama|Uzun atlama|Gülle atma|Sırıkla atlama
Michael Phelps hangi sporun efsanesidir?|Yüzme|Atletizm|Tenis|Kürek
"Hava" lakaplı basketbol efsanesi kimdir?|Michael Jordan|Magic Johnson|Larry Bird|LeBron James
Halil Mutlu hangi sporda olimpiyat şampiyonu oldu?|Halter|Güreş|Boks|Tekvando
NBA'de forma giyen Türk basketbolcu Hidayet Türkoğlu'nun lakabı nedir?|Hedo|Memo|Ersan|Cedi
Roland Garros hangi zeminde oynanır?|Toprak|Çim|Sert zemin|Halı
Wimbledon hangi zeminde oynanır?|Çim|Toprak|Sert zemin|Parke
Biatlon hangi iki sporu birleştirir?|Kayaklı koşu ve atıcılık|Yüzme ve koşu|Bisiklet ve koşu|Kürek ve okçuluk
Golfte topun tek vuruşta deliğe girmesine ne denir?|Hole-in-one|Bogey|Par|Putt
#spor 4
Teniste bir yılda dört Grand Slam'i ve olimpiyat altınını kazanan ilk oyuncu kimdir?|Steffi Graf|Serena Williams|Martina Navratilova|Margaret Court
NBA'de bir maçta 100 sayı atan ilk oyuncu kimdir?|Wilt Chamberlain|Michael Jordan|Kobe Bryant|Bill Russell
1936 Berlin Olimpiyatları'nda dört altın madalya kazanan atlet kimdir?|Jesse Owens|Carl Lewis|Paavo Nurmi|Bob Hayes
Modern pentatlonun 2024'e kadarki geleneksel programında hangisi yoktu?|Bisiklet|Eskrim|Yüzme|Binicilik
İlk Kış Olimpiyatları 1924'te nerede yapıldı?|Chamonix|St. Moritz|Lake Placid|Oslo
Modern Olimpiyat Oyunları'nın kurucusu sayılan kişi kimdir?|Pierre de Coubertin|Juan Antonio Samaranch|Jules Rimet|Avery Brundage
Eskrimde hangisi yarışma silahı değildir?|Pala|Epe|Flöre|Kılıç
Satrançta yalnız bir hamlede iki taşın oynandığı hareket hangisidir?|Rok|Piyon terfisi|Geçerken alma|Şah çekme
#tarih 1
Türkiye Cumhuriyeti hangi tarihte ilan edildi?|29 Ekim 1923|23 Nisan 1920|30 Ağustos 1922|19 Mayıs 1919
Türkiye Büyük Millet Meclisi hangi tarihte açıldı?|23 Nisan 1920|29 Ekim 1923|19 Mayıs 1919|24 Temmuz 1923
İstanbul'u fetheden Osmanlı padişahı kimdir?|II. Mehmet|I. Selim|I. Süleyman|II. Murat
İstanbul hangi yıl fethedildi?|1453|1071|1299|1517
Mustafa Kemal Atatürk hangi şehirde doğdu?|Selanik|İstanbul|Manastır|Ankara
Mustafa Kemal Atatürk hangi yıl vefat etti?|1938|1923|1934|1950
Mısır piramitleri kimler için mezar olarak yapıldı?|Firavunlar|Sultanlar|Çarlar|Şövalyeler
Mustafa Kemal 19 Mayıs 1919'da hangi şehre çıktı?|Samsun|Trabzon|Sinop|İzmir
Osmanlı Devleti'nin kurucusu kimdir?|Osman Bey|Orhan Bey|Ertuğrul Gazi|I. Murat
Türkiye'nin ilk cumhurbaşkanı kimdir?|Mustafa Kemal Atatürk|İsmet İnönü|Celâl Bayar|Fevzi Çakmak
Truva Savaşı efsanesinde askerler hangi hayvan biçimindeki ahşap yapıya saklandı?|At|Boğa|Aslan|Fil
18 Mart 1915 Deniz Zaferi hangi boğazda kazanıldı?|Çanakkale Boğazı|İstanbul Boğazı|Cebelitarık Boğazı|Hürmüz Boğazı
Malazgirt Meydan Muharebesi hangi yıl yapıldı?|1071|1176|1243|1453
II. Dünya Savaşı hangi yıl sona erdi?|1945|1918|1939|1950
I. Dünya Savaşı hangi yıl başladı?|1914|1905|1918|1939
Göbeklitepe hangi ilimizdedir?|Şanlıurfa|Konya|Mardin|Çorum
1492'de Amerika kıtasına ulaşan denizci kimdir?|Kristof Kolomb|Vasco da Gama|Ferdinand Macellan|James Cook
Cumhuriyet Bayramı hangi gün kutlanır?|29 Ekim|30 Ağustos|23 Nisan|19 Mayıs
Zafer Bayramı hangi gün kutlanır?|30 Ağustos|29 Ekim|1 Mayıs|15 Temmuz
23 Nisan hangi bayramdır?|Ulusal Egemenlik ve Çocuk Bayramı|Zafer Bayramı|Gençlik ve Spor Bayramı|Cumhuriyet Bayramı
Atatürk'ün annesinin adı nedir?|Zübeyde Hanım|Makbule Hanım|Latife Hanım|Halide Hanım
Atatürk'ün babasının adı nedir?|Ali Rıza Efendi|Hüseyin Ağa|Salih Bey|Nuri Efendi
Atatürk'ün kız kardeşinin adı nedir?|Makbule|Zübeyde|Afet|Sabiha
Osmanlı Devleti'nin son başkenti hangi şehirdi?|İstanbul|Edirne|Bursa|Ankara
Osmanlı padişahlarının uzun süre yaşadığı saray hangisidir?|Topkapı Sarayı|Çankaya Köşkü|Versay Sarayı|İshak Paşa Sarayı
Çin Seddi hangi amaçla yapılmıştır?|Savunma|Sulama|Taşımacılık|Tapınma
Gladyatörler hangi uygarlıkla özdeşleşmiştir?|Roma|Mısır|Maya|Hitit
#tarih 2
Malazgirt'te Selçuklu ordusuna kim komuta etti?|Alp Arslan|Tuğrul Bey|Melikşah|I. Kılıç Arslan
Fransız İhtilali hangi yıl başladı?|1789|1689|1815|1848
Türkiye'de yeni Türk harfleri hangi yıl kabul edildi?|1928|1923|1934|1938
Saltanat hangi yıl kaldırıldı?|1922|1920|1924|1928
Halifelik hangi yıl kaldırıldı?|1924|1922|1926|1930
Soyadı Kanunu hangi yıl kabul edildi?|1934|1925|1928|1938
Osmanlı'da ilk Türkçe kitapları basan matbaayı kim kurdu?|İbrahim Müteferrika|Kâtip Çelebi|Evliya Çelebi|Şinasi
Kanuni Sultan Süleyman'ın babası kimdir?|Yavuz Sultan Selim|Fatih Sultan Mehmet|II. Bayezid|III. Murat
Hititlerin başkenti neresiydi?|Hattuşa|Gordion|Sardes|Efes
Lozan Barış Antlaşması hangi yıl imzalandı?|1923|1920|1921|1936
Berlin Duvarı hangi yıl yıkıldı?|1989|1979|1961|1995
Osmanlı ordusu 1526 Mohaç Savaşı'nda kimi yendi?|Macaristan Krallığı|Venedik Cumhuriyeti|Safevi Devleti|Memlük Devleti
Lidyalılar tarihte en çok neyi ilk kullanmalarıyla bilinir?|Madeni para|Barut|Kâğıt|Pusula
MÖ 44'te Roma'da suikastla öldürülen devlet adamı kimdir?|Jül Sezar|Augustus|Neron|Marcus Aurelius
İstanbul'un fethinden hemen önce Osmanlı başkenti hangi şehirdi?|Edirne|Bursa|İznik|Söğüt
Türkiye'de kadınlar milletvekili seçme ve seçilme hakkını hangi yıl kazandı?|1934|1923|1946|1950
Osmanlı'da padişahın annesine ne denirdi?|Valide sultan|Hanım ağa|Kalfa|Cariye
Osmanlı'da padişahtan sonra gelen en yetkili devlet adamı kimdi?|Sadrazam|Kadı|Defterdar|Kaptanıderya
Osmanlı donanmasının başındaki kişiye ne denirdi?|Kaptanıderya|Yeniçeri ağası|Beylerbeyi|Nişancı
Osmanlı'da devşirme çocuklardan kurulan piyade ordusu hangisidir?|Yeniçeri Ocağı|Akıncılar|Tımarlı Sipahiler|Leventler
Yeniçeri Ocağı'nı kaldıran padişah kimdir?|II. Mahmut|III. Selim|Abdülmecit|IV. Murat
Preveze Deniz Zaferi'nin komutanı kimdir?|Barbaros Hayreddin Paşa|Piri Reis|Turgut Reis|Seydi Ali Reis
1513 tarihli ünlü dünya haritasını çizen Osmanlı denizcisi kimdir?|Piri Reis|Kâtip Çelebi|Barbaros|Matrakçı Nasuh
Bağdat seferiyle ve içki yasağıyla anılan padişah kimdir?|IV. Murat|I. Ahmet|III. Osman|II. Selim
Osmanlı'nın son padişahı kimdir?|VI. Mehmet Vahdettin|II. Abdülhamit|V. Mehmet Reşat|Abdülaziz
Dolmabahçe Sarayı'nı yaptıran padişah kimdir?|Abdülmecit|II. Mahmut|III. Ahmet|Abdülaziz
Türkiye'nin ikinci cumhurbaşkanı kimdir?|İsmet İnönü|Celâl Bayar|Cemal Gürsel|Fethi Okyar
Dünyanın ilk kadın savaş pilotu olarak bilinen Türk kimdir?|Sabiha Gökçen|Halide Edib Adıvar|Afet İnan|Bedriye Tahir Gökmen
Sakarya Meydan Muharebesi hangi yıl yapıldı?|1921|1919|1922|1915
Yazıyı bulan uygarlık olarak kabul edilen hangisidir?|Sümerler|Lidyalılar|Romalılar|Fenikeliler
Hammurabi hangi uygarlığın kralıydı?|Babil|Mısır|Hitit|Pers
Frigyalıların dokunduğunu altına çevirdiği söylenen kralı kimdir?|Midas|Krezüs|Gordias|Priamos
#tarih 3
Yıldırım Bayezid 1402 Ankara Savaşı'nda kime yenildi?|Timur|Şah İsmail|Cengiz Han|Uzun Hasan
Karlofça Antlaşması hangi yıl imzalandı?|1699|1606|1718|1774
Kadeş Antlaşması Hititler ile kimler arasında yapıldı?|Mısırlılar|Persler|Asurlular|Urartular
Tanzimat Fermanı hangi yıl ilan edildi?|1839|1808|1856|1876
Miryokefalon Savaşı hangi yıl yapıldı?|1176|1071|1204|1243
Magna Carta hangi yıl kabul edildi?|1215|1066|1492|1689
Osmanlı'nın ilk anayasası Kanun-i Esasi hangi yıl ilan edildi?|1876|1839|1856|1908
Büyük Taarruz hangi tarihte başladı?|26 Ağustos 1922|23 Ağustos 1921|9 Eylül 1922|10 Ocak 1921
1648 Vestfalya Barışı hangi savaşı bitirdi?|Otuz Yıl Savaşları|Yüz Yıl Savaşları|Yedi Yıl Savaşları|Kırım Savaşı
Bugünkü Ayasofya'yı hangi Bizans imparatoru yaptırdı?|I. Justinianus|I. Constantinus|II. Theodosius|Herakleios
Selçuklular 1040 Dandanakan Savaşı'nda kimi yendi?|Gazneliler|Karahanlılar|Bizanslılar|Moğollar
Urartuların başkenti neresiydi?|Tuşpa|Hattuşa|Ninova|Sardes
Osmanlı 1774 Küçük Kaynarca Antlaşması'nı hangi devletle imzaladı?|Rusya|Avusturya|Fransa|Venedik
Sivas Kongresi 1919'un hangi ayında toplandı?|Eylül|Mayıs|Temmuz|Aralık
Anadolu Selçukluları 1243 Kösedağ Savaşı'nda kime yenildi?|Moğollar|Haçlılar|Memlükler|Bizanslılar
Orhun Yazıtları bugün hangi ülkenin sınırları içindedir?|Moğolistan|Kazakistan|Özbekistan|Kırgızistan
Lidya'nın zenginliğiyle ünlü kralı kimdir?|Krezüs|Midas|Mausolos|Dareios
Büyük İskender'in öğretmeni olan filozof kimdir?|Aristoteles|Sokrates|Platon|Diyojen
"Gölge etme başka ihsan istemem" sözü kime atfedilir?|Diyojen|Sokrates|Aristoteles|Epikür
Roma'yı fillerle Alpleri aşarak tehdit eden Kartacalı komutan kimdir?|Hannibal|Scipio|Pirus|Spartaküs
Jeanne d'Arc hangi savaşta öne çıkmıştır?|Yüz Yıl Savaşları|Otuz Yıl Savaşları|Güller Savaşı|Kırım Savaşı
Napolyon son büyük yenilgisini nerede aldı?|Waterloo|Austerlitz|Trafalgar|Borodino
Amerikan Bağımsızlık Bildirgesi hangi yıl kabul edildi?|1776|1789|1812|1865
Kırım Savaşı'nda hemşireliğiyle ünlenen kimdir?|Florence Nightingale|Marie Curie|Clara Barton|Rahibe Teresa
Titanik hangi yıl battı?|1912|1905|1920|1898
Balkan Savaşları hangi yıl başladı?|1912|1908|1914|1905
Edison'un doğduğu yüzyıl hangisidir?|19. yüzyıl|17. yüzyıl|18. yüzyıl|20. yüzyıl
Osmanlı'nın Kırım'ı kaybetmesine yol açan antlaşma hangisidir?|Küçük Kaynarca|Karlofça|Pasarofça|Edirne
#tarih 4
Osmanlı'da Lale Devri hangi antlaşmadan sonra başladı?|Pasarofça|Karlofça|Zitvatorok|Belgrad
Roma İmparatorluğu'nun ilk imparatoru kimdir?|Augustus|Jül Sezar|Tiberius|Neron
Rosetta Taşı'nı kullanarak Mısır hiyerogliflerini çözen bilim insanı kimdir?|Jean-François Champollion|Howard Carter|Heinrich Schliemann|Arthur Evans
1204'te Konstantinopolis'i ele geçiren sefer hangisidir?|Dördüncü Haçlı Seferi|Birinci Haçlı Seferi|İkinci Haçlı Seferi|Üçüncü Haçlı Seferi
Selçuklu veziri Nizamülmülk'ün eserinin adı nedir?|Siyasetname|Kabusname|Seyahatname|Garipname
Avrupa'da "Kara Ölüm" diye anılan salgın hangisidir?|Veba|Kolera|Çiçek|Tifo
1896'da biten İngiltere-Zanzibar Savaşı neyle ünlüdür?|Tarihin en kısa savaşı olmasıyla|Yüz yıl sürmesiyle|Denizaltı kullanılmasıyla|Kazananı olmamasıyla
Mısır'da tek tanrılı Aton inancını getiren firavun kimdir?|Akhenaton|II. Ramses|Tutankamon|Keops
Tutankamon'un mezarını 1922'de kim buldu?|Howard Carter|Heinrich Schliemann|Arthur Evans|Flinders Petrie
Truva'yı kazan Alman araştırmacı kimdir?|Heinrich Schliemann|Carl Humann|Manfred Osman|Theodor Mommsen
Bergama Sunağı bugün hangi şehirdedir?|Berlin|Londra|Paris|Viyana
Ekim Devrimi hangi yıl gerçekleşti?|1917|1905|1912|1922
#teknoloji 1
Bilgisayarda metin yazmaya yarayan donanım hangisidir?|Klavye|Hoparlör|Monitör|Yazıcı
iPhone'u hangi şirket üretir?|Apple|Samsung|Google|Xiaomi
Windows işletim sistemini hangi şirket geliştirir?|Microsoft|Apple|IBM|Oracle
Bilgisayarda imleci hareket ettiren aygıt hangisidir?|Fare|Yazıcı|Tarayıcı|Mikrofon
"@" işareti en çok nerede kullanılır?|E-posta adresinde|Telefon numarasında|Plakada|Posta kodunda
WhatsApp ne tür bir uygulamadır?|Mesajlaşma|Harita|Hava durumu|Hesap makinesi
Android'i geliştiren şirket hangisidir?|Google|Apple|Microsoft|Nokia
YouTube en çok ne için kullanılır?|Video izlemek|Uçak bileti almak|Banka işlemi|Kod derlemek
#teknoloji 2
Bilgisayarda 1 bayt kaç bittir?|8|4|10|16
CPU neyin kısaltmasıdır?|Merkezi işlem birimi|Grafik kartı|Kalıcı bellek|Güç kaynağı
"HTML" en çok ne için kullanılır?|Web sayfası oluşturmak|Resim düzenlemek|Virüs temizlemek|Video sıkıştırmak
Hangisi kapatılınca içindeki veriyi kaybeden bellektir?|RAM|SSD|Sabit disk|USB bellek
1 kilobayt geleneksel olarak kaç bayttır?|1.024|100|512|2.048
"Ctrl + C" kısayolu genellikle ne yapar?|Kopyalar|Yapıştırır|Keser|Kaydeder
"Ctrl + V" kısayolu genellikle ne yapar?|Yapıştırır|Kopyalar|Geri alır|Yazdırır
"Ctrl + Z" kısayolu genellikle ne yapar?|Geri alır|Kapatır|Kaydeder|Arar
Bluetooth adı neyden gelir?|Bir Viking kralından|Bir balıktan|Bir çiçekten|Bir şehirden
Facebook'un kurucularından en tanınmışı kimdir?|Mark Zuckerberg|Jeff Bezos|Elon Musk|Tim Cook
Amazon'un kurucusu kimdir?|Jeff Bezos|Bill Gates|Larry Ellison|Sergey Brin
Microsoft'u Paul Allen ile kuran kimdir?|Bill Gates|Steve Jobs|Michael Dell|Steve Ballmer
#teknoloji 3
Linux çekirdeğini ilk kim geliştirdi?|Linus Torvalds|Bill Gates|Steve Wozniak|Dennis Ritchie
World Wide Web'i kim icat etti?|Tim Berners-Lee|Vint Cerf|Alan Turing|Larry Page
Python programlama dilini kim yarattı?|Guido van Rossum|James Gosling|Bjarne Stroustrup|Brendan Eich
Güvenli web bağlantısı HTTPS varsayılan olarak hangi portu kullanır?|443|80|21|25
İlk iPhone hangi yıl satışa çıktı?|2007|2005|2009|2010
GPU en çok neyi işler?|Grafikleri|Sesi|Elektriği|Yazı tipini
"Phishing" nedir?|Oltalama saldırısı|Dosya sıkıştırma|Yedekleme|Ekran koruyucu
IP adresindeki "IP" neyin kısaltmasıdır?|İnternet protokolü|İç program|İşlem parçası|İkili parola
PDF biçimini hangi şirket geliştirdi?|Adobe|Microsoft|IBM|Xerox
JavaScript'i on günde yazan programcı kimdir?|Brendan Eich|James Gosling|Dennis Ritchie|Ken Thompson
C dilini geliştiren bilim insanı kimdir?|Dennis Ritchie|Bjarne Stroustrup|Alan Kay|John McCarthy
Logosu penguen olan işletim sistemi hangisidir?|Linux|Windows|macOS|Android
#teknoloji 4
İnternetin öncüsü sayılan ağın adı nedir?|ARPANET|Minitel|Telenet|Ethernet
Bilgisayar farenin ilk örneğini hangi mühendis geliştirdi?|Douglas Engelbart|Alan Kay|Ken Thompson|Claude Shannon
Git sürüm kontrol sistemini ilk kim yazdı?|Linus Torvalds|Richard Stallman|Guido van Rossum|Dennis Ritchie
İlk bilgisayar programcısı sayılan kadın kimdir?|Ada Lovelace|Grace Hopper|Hedy Lamarr|Katherine Johnson
"Yapay zekâ" terimini 1956 konferansıyla yaygınlaştıran kimdir?|John McCarthy|Alan Turing|Marvin Minsky|Claude Shannon
Enigma şifresinin çözümünde çalışan İngiliz matematikçi kimdir?|Alan Turing|Bertrand Russell|G. H. Hardy|Stephen Hawking
Tarihteki ilk e-postayı 1971'de kim gönderdi?|Ray Tomlinson|Tim Berners-Lee|Vint Cerf|Douglas Engelbart
Deep Blue 1997'de satrançta kimi yendi?|Garri Kasparov|Anatoli Karpov|Magnus Carlsen|Bobby Fischer
#turkce 1
Atasözünü tamamla: "Damlaya damlaya ... olur."|göl|sel|buz|kar
Atasözünü tamamla: "Ak akçe ... gün içindir."|kara|güzel|uzun|soğuk
Atasözünü tamamla: "Sakla samanı, gelir ..."|zamanı|yemi|hayvanı|harmanı
Atasözünü tamamla: "Bir elin nesi var, iki elin ... var."|sesi|gücü|işi|izi
Atasözünü tamamla: "Üzüm üzüme baka baka ..."|kararır|tatlanır|büyür|çürür
Atasözünü tamamla: "Ayağını ... göre uzat."|yorganına|yatağına|yoluna|boyuna
Atasözünü tamamla: "Dost kara günde ... olur."|belli|yakın|uzak|zengin
Atasözünü tamamla: "Taşıma suyla ... dönmez."|değirmen|dünya|devran|çark
Atasözünü tamamla: "Gülü seven ... katlanır."|dikenine|yaprağına|kokusuna|fiyatına
Atasözünü tamamla: "Bugünün işini ... bırakma."|yarına|akşama|bana|sona
Atasözünü tamamla: "Komşu komşunun ... muhtaçtır."|külüne|suyuna|ekmeğine|tuzuna
Atasözünü tamamla: "Tatlı dil ... deliğinden çıkarır."|yılanı|fareyi|tavşanı|tilkiyi
Atasözünü tamamla: "Mart kapıdan baktırır, ... yaktırır."|kazma kürek|odun kömür|soba ocak|çıra mum
Atasözünü tamamla: "Yuvarlanan taş ... tutmaz."|yosun|toprak|su|çamur
Atasözünü tamamla: "Acele işe ... karışır."|şeytan|komşu|kader|hata
Atasözünü tamamla: "Balık ... kokar."|baştan|kuyruktan|tuzdan|sudan
Atasözünü tamamla: "Kervan ... düzülür."|yolda|handa|gece|çölde
Atasözünü tamamla: "Minareyi çalan ... hazırlar."|kılıfını|yerini|merdivenini|ipini
Atasözünü tamamla: "Meyve veren ağaç ..."|taşlanır|kesilmez|sulanır|kurumaz
Atasözünü tamamla: "Görünen köy ... istemez."|kılavuz|harita|yol|misafir
"Etekleri zil çalmak" deyimi ne anlatır?|Çok sevinmek|Çok korkmak|Acele etmek|Üşümek
"Kulak misafiri olmak" ne demektir?|Konuşmayı istemeden duymak|Davetsiz gitmek|Müzik dinlemek|Söz dinlemek
"Ağzı kulaklarına varmak" ne anlatır?|Çok sevinmek|Çok konuşmak|Bağırmak|Acıkmak
"Göz boyamak" deyimi ne anlatır?|Aldatmak|Makyaj yapmak|Ağlamak|Uyumak
"Pabucu dama atılmak" ne demektir?|Eski önemini yitirmek|Evden kovulmak|Yarışı kazanmak|Ayakkabısını kaybetmek
"Etliye sütlüye karışmamak" ne demektir?|Hiçbir işe karışmamak|Diyet yapmak|Yemek seçmek|Cimrilik etmek
"Çam devirmek" deyimi ne anlatır?|Pot kırmak|Güçlü olmak|Odun kesmek|Çok yorulmak
"Burnundan kıl aldırmamak" kimin için söylenir?|Kibirli kişi|Hasta kişi|Cimri kişi|Neşeli kişi
"Siyah" sözcüğünün eş anlamlısı hangisidir?|Kara|Ak|Al|Boz
"Beyaz" sözcüğünün eş anlamlısı hangisidir?|Ak|Al|Gök|Kır
"Öğrenci" sözcüğünün eş anlamlısı hangisidir?|Talebe|Müderris|Muallim|Usta
"Cömert" sözcüğünün zıt anlamlısı hangisidir?|Cimri|Yoksul|Kaba|Tembel
#turkce 2
Doğru yazılmış sözcük hangisidir?|Herkes|Herkez|Herkeş|Her kes
Doğru yazılmış sözcük hangisidir?|Yanlış|Yalnış|Yannış|Yalınış
Doğru yazılmış sözcük hangisidir?|Yalnız|Yanlız|Yalınız|Yannız
Doğru yazılmış sözcük hangisidir?|Şoför|Şöför|Şöfor|Şofor
Doğru yazılmış sözcük hangisidir?|Kılavuz|Klavuz|Kılağuz|Klağuz
Doğru yazılmış sözcük hangisidir?|Sürpriz|Süpriz|Sürpiriz|Süpiriz
Doğru yazılmış sözcük hangisidir?|Orijinal|Orjinal|Oricinal|Orjinel
Doğru yazılmış sözcük hangisidir?|Egzoz|Egsoz|Eksoz|Egzos
Doğru yazılmış sözcük hangisidir?|Kirpik|Kiprik|Kibrik|Kirbik
Doğru yazılmış sözcük hangisidir?|Laboratuvar|Labaratuvar|Laboratuar|Labaratuar
Doğru yazılmış sözcük hangisidir?|Birçok|Bir çok|Birçog|Bir cok
Doğru yazılmış sözcük hangisidir?|Hiçbir|Hiç bir|Hiçbirr|Hiç-bir
Doğru yazılmış sözcük hangisidir?|Unvan|Ünvan|Ünwan|Unvân
Doğru yazılmış sözcük hangisidir?|Maalesef|Malesef|Maalesev|Malasef
Doğru yazılmış sözcük hangisidir?|Entelektüel|Entellektüel|Entelektuel|Entellektuel
"Müsrif" ne demektir?|Savurgan|Cimri|Yorgun|Zengin
"Mütevazı" ne demektir?|Alçak gönüllü|Kibirli|Şakacı|Meraklı
"Nadide" ne demektir?|Az bulunur|Çok eski|Kırılgan|Parlak
"Mahcup" ne demektir?|Utangaç|Öfkeli|Hapsedilmiş|Yalancı
"Vakur" kişi nasıldır?|Ağırbaşlı|Telaşlı|Korkak|Geveze
"Müşkülpesent" kime denir?|Zor beğenen|Yardımsever|Para biriktiren|Çok uyuyan
"İhtilaf" ne demektir?|Anlaşmazlık|Anlaşma|İhtiyaç|Kutlama
"Bertaraf etmek" ne demektir?|Ortadan kaldırmak|Taraf tutmak|İkiye bölmek|Ödünç vermek
"Aheste" ne demektir?|Yavaş|Hızlı|Kederli|Gürültülü
"Dirhem" eskiden neyin birimiydi?|Ağırlık|Uzunluk|Sıcaklık|Zaman
"Küplere binmek" deyimi ne anlatır?|Çok öfkelenmek|Yükselmek|Zengin olmak|Hayal kurmak
"İpe un sermek" ne demektir?|Bahane uydurup iş yapmamak|Çok titiz olmak|Boşa para harcamak|Hazırlık yapmak
"Devede kulak" ne anlatır?|Çok küçük bir bölüm|Büyük bir yük|İyi işiten kişi|İnatçılık
"Dananın kuyruğu kopmak" ne anlatır?|Beklenen önemli olayın gerçekleşmesi|Hayvanın kaçması|Bir işin bozulması|Küslüğün bitmesi
"Turnayı gözünden vurmak" ne anlatır?|Çok kârlı bir iş yakalamak|Haksızlık etmek|Hedefi kaçırmak|Yalan söylemek
"Çoğul eki" olan sözcük hangisidir?|Evler|Evli|Evci|Evsiz
Hangisi bir soru zamiridir?|Kim|Biz|Şu|Ve
#turkce 3
"Müstesna" ne demektir?|Ayrıcalıklı, benzersiz|Sıradan|Yasaklanmış|Geçici
"Tevazu" sözcüğünün karşıtı hangisidir?|Kibir|Sabır|Cesaret|Merhamet
"Sarih" ne demektir?|Açık, belirgin|Gizli|Kırmızı|Keskin
"Müphem" ne demektir?|Belirsiz|Önemli|Kesin|Kutsal
"Beyhude" ne demektir?|Boşuna|Gizlice|Aniden|Sürekli
"Kadim" ne demektir?|Çok eski|Yeni|Değerli|Uzak
"Mümbit" toprak nasıldır?|Verimli|Kurak|Taşlı|Tuzlu
"Hodbin" kime denir?|Bencil|Cesur|Bilgili|Uykucu
"Diğerkâm" kime denir?|Başkalarını düşünen|Kendini beğenen|Yalnız yaşayan|Çok konuşan
"Istırap" ne demektir?|Acı|Umut|Sevinç|Merak
"Muhteva" ne demektir?|İçerik|Kapak|Sonuç|Başlık
"Teferruat" ne demektir?|Ayrıntı|Özet|Gösteri|Yolculuk
"İstihza" ne demektir?|Alay|Övgü|Ricada bulunma|Hüzün
"Nüans" ne demektir?|İnce ayrım|Büyük hata|Uyum|Gürültü
"Paradoks" ne demektir?|Çelişki|Benzerlik|Kanıt|Tekrar
"Naçizane" ne demektir?|Haddimi aşmadan, değersizce|Kesinlikle|Kızgınlıkla|Zorunlu olarak
"Dut yemiş bülbüle dönmek" ne anlatır?|Konuşkanken susmak|Çok ötmek|Karnı doymak|Hastalanmak
"Kaşla göz arasında" ne anlatır?|Çok kısa sürede|Çok yakın yerde|Gizli bakışla|Uykudayken
"Hem nalına hem mıhına vurmak" ne anlatır?|İki karşıt tarafa da destek vermek|Çok çalışmak|At yetiştirmek|Kavga çıkarmak
"Kabak tadı vermek" ne anlatır?|Bıktırmak|Lezzetli olmak|Ucuzlamak|Şaşırtmak
"Ipıssız" sözcüğündeki pekiştirme hangi sözcükten yapılmıştır?|Issız|Sessiz|Islak|Ilık
Tersten okunuşu aynı olan sözcüklere ne denir?|Palindrom|Sinonim|Anagram|Akrostiş
Dizelerin ilk harfleri yukarıdan aşağı bir ad oluşturuyorsa bu şiire ne denir?|Akrostiş|Redif|Gazel|Hiciv
Yazılışı aynı, anlamı farklı sözcüklere ne denir?|Eş sesli|Eş anlamlı|Karşıt anlamlı|Türemiş
#turkce 4
"Lâedri" sözcüğü bir şiirin altında ne anlama gelir?|Söyleyeni bilinmiyor|Çeviridir|Yarım kalmıştır|Yasaklanmıştır
"Mütereddit" ne demektir?|Kararsız|Kararlı|Geri çevrilmiş|Yaşlı
"Münzevi" kime denir?|Toplumdan uzak yaşayan|Misafirperver olan|Çok gezen|Yöneten
"Mukavemet" ne demektir?|Direnç|Zayıflık|Sözleşme|Hız
"Tufeyli" ne demektir?|Asalak|Çocuk|Fırtına|Yolcu
"Şedit" ne demektir?|Sert, şiddetli|Tatlı|Şahit|Kısa
"Müteselsil" ne demektir?|Zincirleme|Teselli eden|Üzgün|Tek başına
"Hülâsa" ne demektir?|Özet|Hayal|Hulya|Giriş
"Mugalata" ne demektir?|Yanıltmaca|Gerçek|Dostluk|Ağırlık
"Zarafet"in kökeni hangi dildir?|Arapça|Fransızca|İtalyanca|Rumca
"Çarşamba" sözcüğü hangi dilden gelir?|Farsça|Arapça|Moğolca|Rusça
"Asansör" sözcüğü Türkçeye hangi dilden geçmiştir?|Fransızca|Almanca|İtalyanca|İspanyolca
"Banyo" sözcüğü Türkçeye hangi dilden geçmiştir?|İtalyanca|Macarca|Arapça|İngilizce
"Kravat" sözcüğü hangi halkın adından gelir?|Hırvatlar|Kürtler|Karaimler|Keltler
"Pijama" sözcüğünün kökeni hangi dildir?|Farsça|Japonca|Yunanca|Latince
Osmanlıca "şimendifer" neyin adıydı?|Tren|Vapur|Uçak|Tramvay durağı
#turkiye 1
Türkiye'nin başkenti neresidir?|Ankara|İstanbul|İzmir|Bursa
Türkiye'nin en kalabalık ili hangisidir?|İstanbul|Ankara|İzmir|Antalya
Türkiye'nin en yüksek dağı hangisidir?|Ağrı Dağı|Erciyes Dağı|Uludağ|Kaçkar Dağı
Türkiye'nin en büyük gölü hangisidir?|Van Gölü|Tuz Gölü|Beyşehir Gölü|Eğirdir Gölü
Pamukkale travertenleri hangi ilimizdedir?|Denizli|Aydın|Muğla|Afyonkarahisar
Göreme'deki peribacaları hangi ilimizdedir?|Nevşehir|Konya|Sivas|Isparta
Uludağ hangi ilimizdedir?|Bursa|Bolu|Kayseri|Erzurum
Sümela Manastırı hangi ilimizdedir?|Trabzon|Rize|Artvin|Giresun
Türkiye'de kaç il vardır?|81|67|77|85
Karadeniz ile Marmara Denizi'ni hangi boğaz birleştirir?|İstanbul Boğazı|Çanakkale Boğazı|Messina Boğazı|Kerç Boğazı
Efes Antik Kenti hangi ilimizdedir?|İzmir|Antalya|Çanakkale|Denizli
Türkiye'nin yüzölçümü en büyük ili hangisidir?|Konya|Ankara|Sivas|Erzurum
Türkiye kaç coğrafi bölgeye ayrılır?|7|5|6|8
Türkiye'nin plaka kodu 34 olan ili hangisidir?|İstanbul|Ankara|İzmir|Bursa
Türkiye'nin iki kıtaya yayılan en büyük şehri hangisidir?|İstanbul|İzmir|Ankara|Antalya
Galata Kulesi hangi şehirdedir?|İstanbul|İzmir|Bursa|Edirne
Kız Kulesi hangi şehirdedir?|İstanbul|Antalya|Çanakkale|Sinop
İzmir'in ünlü saat kulesi hangi meydandadır?|Konak|Kızılay|Taksim|Heykel
Türkiye'nin kuzeyindeki deniz hangisidir?|Karadeniz|Akdeniz|Ege Denizi|Kızıldeniz
Balıklıgöl hangi ildedir?|Şanlıurfa|Van|Bursa|Konya
Fındık üretiminde öne çıkan il hangisidir?|Ordu|Konya|Adana|Van
Peribacalarıyla ünlü bölgenin adı nedir?|Kapadokya|Trakya|Likya|Çukurova
Plaka kodu 01 olan il hangisidir?|Adana|Isparta|Ordu|Tekirdağ
Plaka kodu 07 olan il hangisidir?|Antalya|Ordu|Rize|Diyarbakır
Plaka kodu 16 olan il hangisidir?|Bursa|Isparta|Muğla|Mersin
Plaka kodu 35 olan il hangisidir?|İzmir|Isparta|Antalya|Kayseri
#turkiye 2
Tamamı Türkiye topraklarında akan en uzun nehir hangisidir?|Kızılırmak|Sakarya|Yeşilırmak|Büyük Menderes
Kral Antiochos'un dev heykelleriyle ünlü Nemrut Dağı hangi ilimizdedir?|Adıyaman|Bitlis|Malatya|Gaziantep
Türkiye'de taş kömürü madenciliğiyle öne çıkan il hangisidir?|Zonguldak|Eskişehir|Batman|Sinop
Anıtkabir hangi şehirdedir?|Ankara|İstanbul|Samsun|Selanik
Mevlânâ Müzesi hangi ildedir?|Konya|Kırşehir|Nevşehir|Karaman
Safranbolu evleriyle ünlü ilçe hangi ildedir?|Karabük|Kastamonu|Bartın|Bolu
Türkiye'nin plaka kodu 06 olan ili hangisidir?|Ankara|Amasya|Antalya|Aydın
Yüzölçümü en küçük ilimiz hangisidir?|Yalova|Kilis|Bartın|Düzce
Çatalhöyük hangi ildedir?|Konya|Aksaray|Niğde|Karaman
İshak Paşa Sarayı hangi ildedir?|Ağrı|Kars|Erzurum|Iğdır
Aspendos Antik Tiyatrosu hangi ildedir?|Antalya|İzmir|Muğla|Aydın
Bodrum hangi ile bağlıdır?|Muğla|Aydın|İzmir|Antalya
Kuşadası hangi ile bağlıdır?|Aydın|Muğla|İzmir|Denizli
Alanya hangi ile bağlıdır?|Antalya|Mersin|Muğla|Adana
Truva Antik Kenti hangi ildedir?|Çanakkale|Balıkesir|İzmir|Tekirdağ
Hasankeyf hangi ildedir?|Batman|Mardin|Siirt|Diyarbakır
Ayder Yaylası hangi ildedir?|Rize|Trabzon|Artvin|Ordu
Uzungöl hangi ildedir?|Trabzon|Rize|Giresun|Bolu
Abant Gölü hangi ildedir?|Bolu|Düzce|Sakarya|Karabük
Ihlara Vadisi hangi ildedir?|Aksaray|Nevşehir|Niğde|Kayseri
Ölüdeniz hangi ildedir?|Muğla|Antalya|Aydın|Mersin
Odunpazarı evleri hangi şehirdedir?|Eskişehir|Karabük|Kütahya|Bursa
Çinileriyle ünlü İznik hangi ile bağlıdır?|Bursa|Bilecik|Kocaeli|Yalova
Gül yetiştiriciliğiyle ünlü il hangisidir?|Isparta|Burdur|Edirne|Tokat
Plaka kodu 21 olan il hangisidir?|Diyarbakır|Isparta|Şanlıurfa|Hatay
Plaka kodu 27 olan il hangisidir?|Gaziantep|Ordu|Erzurum|Osmaniye
Plaka kodu 33 olan il hangisidir?|Mersin|Elazığ|Sivas|Hatay
Plaka kodu 38 olan il hangisidir?|Kayseri|İzmir|Manisa|Kars
Plaka kodu 41 olan il hangisidir?|Kocaeli|Karabük|Sinop|Elazığ
Plaka kodu 42 olan il hangisidir?|Konya|Bursa|Ordu|Trabzon
Plaka kodu 54 olan il hangisidir?|Sakarya|Edirne|Osmaniye|Bursa
Plaka kodu 55 olan il hangisidir?|Samsun|Malatya|Yalova|Osmaniye
Plaka kodu 61 olan il hangisidir?|Trabzon|Zonguldak|Sivas|Osmaniye
#turkiye 3
Türkiye'nin en uzun kara sınırı hangi ülkeyledir?|Suriye|İran|Irak|Gürcistan
Türkiye'nin en doğu noktası hangi ildedir?|Iğdır|Hakkâri|Van|Kars
Türkiye'nin en kuzey noktası hangi ildedir?|Sinop|Samsun|Kastamonu|Kırklareli
Zeugma Mozaik Müzesi hangi ildedir?|Gaziantep|Hatay|Şanlıurfa|Adana
Divriği Ulu Camii hangi ildedir?|Sivas|Malatya|Tokat|Erzincan
Ani Ören Yeri hangi ildedir?|Kars|Ağrı|Van|Ardahan
Atatürk Barajı hangi nehir üzerindedir?|Fırat|Dicle|Kızılırmak|Seyhan
Keban Barajı hangi ildedir?|Elazığ|Malatya|Tunceli|Adıyaman
Erciyes Dağı hangi ildedir?|Kayseri|Niğde|Sivas|Erzurum
Palandöken kayak merkezi hangi ildedir?|Erzurum|Kars|Bolu|Bursa
Kartalkaya kayak merkezi hangi ildedir?|Bolu|Bursa|Kayseri|Isparta
Türkiye'nin en büyük adası hangisidir?|Gökçeada|Bozcaada|Marmara Adası|Büyükada
Mardin'deki Deyrulzafaran nedir?|Manastır|Kervansaray|Köprü|Hamam
Malabadi Köprüsü hangi çayın üzerindedir?|Batman Çayı|Munzur Çayı|Porsuk Çayı|Zap Suyu
Porsuk Çayı hangi şehrin içinden geçer?|Eskişehir|Kütahya|Bilecik|Ankara
Hattuşa ören yeri hangi ildedir?|Çorum|Yozgat|Amasya|Kırşehir
Lületaşı hangi ille özdeşleşmiştir?|Eskişehir|Kütahya|Afyonkarahisar|Uşak
Oltu taşı hangi ille özdeşleşmiştir?|Erzurum|Kars|Bayburt|Artvin
Van Gölü'ndeki Akdamar neyin adıdır?|Ada|Köprü|Şelale|Dağ
Plaka kodu 10 olan il hangisidir?|Balıkesir|İzmir|Edirne|Şanlıurfa
Plaka kodu 17 olan il hangisidir?|Çanakkale|Şanlıurfa|Adana|Ordu
Plaka kodu 20 olan il hangisidir?|Denizli|Diyarbakır|Elazığ|Sakarya
Plaka kodu 22 olan il hangisidir?|Edirne|Sivas|Muğla|Denizli
Plaka kodu 23 olan il hangisidir?|Elazığ|Samsun|Trabzon|Denizli
Plaka kodu 25 olan il hangisidir?|Erzurum|Gaziantep|Elazığ|Antalya
Plaka kodu 26 olan il hangisidir?|Eskişehir|Erzurum|Trabzon|Şanlıurfa
Plaka kodu 31 olan il hangisidir?|Hatay|Osmaniye|Elazığ|Antalya
Plaka kodu 32 olan il hangisidir?|Isparta|Adana|Diyarbakır|Yalova
Plaka kodu 36 olan il hangisidir?|Kars|Isparta|Konya|Zonguldak
Plaka kodu 44 olan il hangisidir?|Malatya|Yalova|Sinop|Zonguldak
Plaka kodu 45 olan il hangisidir?|Manisa|Elazığ|Karabük|Erzurum
Plaka kodu 48 olan il hangisidir?|Muğla|Yalova|Zonguldak|Antalya
Plaka kodu 52 olan il hangisidir?|Ordu|Tekirdağ|Gaziantep|Adana
Plaka kodu 53 olan il hangisidir?|Rize|Erzurum|Gaziantep|Şanlıurfa
Plaka kodu 57 olan il hangisidir?|Sinop|Şanlıurfa|Diyarbakır|Osmaniye
Plaka kodu 58 olan il hangisidir?|Sivas|Bursa|İzmir|Hatay
Plaka kodu 59 olan il hangisidir?|Tekirdağ|Kayseri|Balıkesir|Diyarbakır
Plaka kodu 63 olan il hangisidir?|Şanlıurfa|Antalya|Çanakkale|Sivas
Plaka kodu 65 olan il hangisidir?|Van|Malatya|Zonguldak|Hatay
Plaka kodu 67 olan il hangisidir?|Zonguldak|Kayseri|Sivas|Van
Plaka kodu 77 olan il hangisidir?|Yalova|Karabük|Trabzon|Van
Plaka kodu 78 olan il hangisidir?|Karabük|İzmir|Zonguldak|Kars
Plaka kodu 80 olan il hangisidir?|Osmaniye|Karabük|Hatay|Sivas
Plaka kodu 81 olan il hangisidir?|Düzce|Elazığ|Samsun|Edirne
#turkiye 4
Türkiye'nin UNESCO Dünya Mirası Listesi'ne 1985'te giren alanlarından biri hangisidir?|Göreme|Efes|Çatalhöyük|Göbeklitepe
Karain Mağarası hangi ildedir?|Antalya|Isparta|Mersin|Burdur
Arslantepe Höyüğü hangi ildedir?|Malatya|Elazığ|Diyarbakır|Çorum
1. TBMM'nin toplandığı bina bugün hangi adla müzedir?|Kurtuluş Savaşı Müzesi|Cumhuriyet Müzesi|Etnografya Müzesi|Anadolu Medeniyetleri Müzesi
Likya Yolu hangi iki ucu birleştirir?|Fethiye ve Antalya|İzmir ve Aydın|Mersin ve Adana|Bodrum ve Datça
Karun Hazinesi hangi ildeki müzeyle anılır?|Uşak|Manisa|Denizli|Burdur
Sagalassos Antik Kenti hangi ildedir?|Burdur|Isparta|Antalya|Denizli
Aizanoi Antik Kenti hangi ildedir?|Kütahya|Uşak|Afyonkarahisar|Eskişehir
Gordion Antik Kenti hangi ildedir?|Ankara|Eskişehir|Çorum|Konya
Afrodisias Antik Kenti hangi ildedir?|Aydın|Denizli|Muğla|İzmir
Kaunos kaya mezarları hangi ilçenin karşısındadır?|Dalyan çevresi, Ortaca|Çeşme|Side|Kaş
Türkiye'nin ilk millî parkı hangisidir?|Yozgat Çamlığı|Uludağ|Munzur Vadisi|Köprülü Kanyon
#uzay 1
Uzaya giden ilk insan kimdir?|Yuri Gagarin|Neil Armstrong|John Glenn|Buzz Aldrin
Ay'a ilk ayak basan insan kimdir?|Neil Armstrong|Buzz Aldrin|Yuri Gagarin|Michael Collins
ABD'nin uzay ajansının adı nedir?|NASA|ESA|JAXA|FBI
Astronotlar uzayda neden süzülür?|Ağırlıksızlıktan|Rüzgârdan|Giysiden|Sıcaktan
Uzaya gönderilen araçları taşıyan ne ile fırlatılır?|Roketle|Balonla|Planörle|Mancınıkla
Ay'daki çukurlara ne denir?|Krater|Obruk|Vaha|Kanyon
Dünya'nın çevresinde dolanan yapay cisimlere ne denir?|Uydu|Kuyruklu yıldız|Gezegen|Asteroit
#uzay 2
İnsan Ay'a ilk kez hangi yıl ayak bastı?|1969|1957|1961|1975
Uzaya giden ilk Türk astronot kimdir?|Alper Gezeravcı|Tuva Cihangir Atasever|Umut Yıldız|Arif Karabeyoğlu
1957'de Sputnik 2 ile uzaya giden köpeğin adı nedir?|Layka|Belka|Strelka|Balto
Neil Armstrong'u Ay'a götüren görev hangisidir?|Apollo 11|Apollo 8|Apollo 13|Gemini 4
İnsanlı ilk uçuşun aracı Vostok 1 hangi ülkenindi?|Sovyetler Birliği|ABD|Çin|Fransa
Hubble nedir?|Uzay teleskobu|Uzay istasyonu|Ay modülü|Mars aracı
"Houston, bir sorunumuz var" sözüyle anılan görev hangisidir?|Apollo 13|Apollo 11|Challenger|Gemini 8
Uzay istasyonunda su çoğunlukla nasıl elde edilir?|Geri dönüştürülerek|Ay'dan taşınarak|Havadan yağmurla|Kardan eriterek
#uzay 3
1957'de uzaya gönderilen ilk yapay uydu hangisidir?|Sputnik 1|Explorer 1|Vostok 1|Luna 2
Uzaya giden ilk kadın kimdir?|Valentina Tereşkova|Sally Ride|Svetlana Savitskaya|Mae Jemison
Curiosity hangi gök cisminde çalışan bir araçtır?|Mars|Ay|Venüs|Titan
Uluslararası Uzay İstasyonu Dünya çevresinde bir turu yaklaşık ne kadar sürede tamamlar?|90 dakika|24 saat|12 saat|10 dakika
2021'de fırlatılan kızılötesi uzay teleskobu hangisidir?|James Webb|Hubble|Kepler|Spitzer
Dünya'dan en uzaktaki insan yapımı araç hangisidir?|Voyager 1|New Horizons|Pioneer 10|Voyager 2
Satürn'ü 13 yıl inceleyen araç hangisidir?|Cassini|Galileo|Magellan|Juno
Mars'ta uçan ilk helikopterin adı nedir?|Ingenuity|Perseverance|Opportunity|Spirit
#uzay 4
Tarihte uzay yürüyüşü yapan ilk insan kimdir?|Aleksey Leonov|Ed White|Yuri Gagarin|Bruce McCandless
2014'te bir kuyruklu yıldıza inen Philae'yi hangi araç taşıdı?|Rosetta|Hayabusa|Dawn|Cassini
2015'te Plüton'un yakınından geçen araç hangisidir?|New Horizons|Voyager 2|Pioneer 11|Juno
Ay'da en son insanlı iniş 20. yüzyılda hangi görevle yapıldı?|Apollo 17|Apollo 15|Apollo 16|Apollo 18
Ay'da golf topuna vuran astronot kimdir?|Alan Shepard|Buzz Aldrin|John Young|Gene Cernan
Çin'in Ay programının adı nedir?|Chang'e|Tiangong|Shenzhou|Tianwen
Baykonur Uzay Üssü hangi ülkededir?|Kazakistan|Rusya|Özbekistan|Ukrayna
İlk insanlı Ay inişinde yörüngede kalan astronot kimdir?|Michael Collins|Buzz Aldrin|Jim Lovell|Frank Borman
#vucut 1
Kanı vücuda pompalayan organ hangisidir?|Kalp|Karaciğer|Böbrek|Mide
Nefes aldığımızda hava hangi organa dolar?|Akciğer|Böbrek|Dalak|Pankreas
Görme duyumuzun organı hangisidir?|Göz|Kulak|Burun|Dil
Bir elde normalde kaç parmak vardır?|5|4|6|10
Kafatasının koruduğu organ hangisidir?|Beyin|Kalp|Mide|Karaciğer
Duyduğumuz sesleri hangi organ algılar?|Kulak|Göz|Dil|Burun
Kanın rengi nedir?|Kırmızı|Mavi|Yeşil|Sarı
Yiyecekleri çiğnemeye yarayan nedir?|Diş|Bademcik|Gırtlak|Dudak
Beş duyudan biri hangisidir?|Koklama|Yürüme|Uyuma|Düşünme
Kolumuzun ortasındaki eklem hangisidir?|Dirsek|Bilek|Diz|Omuz
Bacağımızın ortasındaki eklem hangisidir?|Diz|Dirsek|Kalça|Topuk
#vucut 2
Yetişkin bir insanda genellikle kaç kemik bulunur?|206|186|226|306
Uzun süreli C vitamini eksikliği hangi hastalığa yol açar?|İskorbüt|Raşitizm|Gece körlüğü|Beriberi
Alyuvarlarda oksijeni taşıyan protein hangisidir?|Hemoglobin|Keratin|Kolajen|İnsülin
İnsülin hormonunu hangi organ salgılar?|Pankreas|Karaciğer|Böbrek|Dalak
İnsan vücudunun en büyük organı hangisidir?|Deri|Karaciğer|Beyin|Akciğer
Yirmilikler dahil yetişkin ağzında kaç diş bulunur?|32|28|30|36
Vücudun en uzun kemiği hangisidir?|Uyluk kemiği|Kaval kemiği|Pazu kemiği|Kaburga
Besinler ağızdan sonra mideye hangi yolla gider?|Yemek borusu|Soluk borusu|Bronş|Bağırsak
Vücutta kanı süzüp idrar oluşturan organ hangisidir?|Böbrek|Mide|Dalak|Kalp
Safrayı üreten organ hangisidir?|Karaciğer|Pankreas|Böbrek|Mide
Yetişkin insan vücudunun yaklaşık yüzde kaçı sudur?|60|20|35|90
D vitamini en çok neyin yardımıyla üretilir?|Güneş ışığı|Uyku|Tuz|Soğuk
İnsanın normal vücut sıcaklığı yaklaşık kaç °C'dir?|36,5|34|39|42
Hangi kan grubu "genel verici" olarak bilinir?|0 Rh negatif|AB Rh pozitif|A Rh pozitif|B Rh negatif
#vucut 3
İnsan vücudundaki en küçük kemik hangisidir?|Üzengi|Örs|Çekiç|Köprücük
Sağlıklı bir insanın vücut hücrelerinde genellikle kaç kromozom vardır?|46|23|44|48
Kanın pıhtılaşmasında görev alan hücre parçaları hangileridir?|Trombositler|Alyuvarlar|Akyuvarlar|Nöronlar
İnsan kalbi kaç odacıklıdır?|4|2|3|5
Göze rengini veren bölüm hangisidir?|İris|Retina|Kornea|Mercek
Hangi kan grubu "genel alıcı" olarak bilinir?|AB Rh pozitif|0 Rh negatif|A Rh negatif|B Rh pozitif
Vücudun en sert dokusu hangisidir?|Diş minesi|Uyluk kemiği|Tırnak|Kıkırdak
Mikroplarla savaşan kan hücreleri hangileridir?|Akyuvarlar|Alyuvarlar|Trombositler|Yağ hücreleri
Kaburgalar yetişkinlerde genellikle kaç çifttir?|12|10|14|8
Göğüs ile karın boşluğunu ayıran kas hangisidir?|Diyafram|Pazu|Trapez|Baldır
Hıçkırık hangi kasın istemsiz kasılmasıdır?|Diyafram|Kalp|Dil|Mide
Saç ve deriye rengini veren madde hangisidir?|Melanin|Keratin|Hemoglobin|Kolajen
#vucut 4
Omurgada kaç boyun omuru vardır?|7|5|12|6
Langerhans adacıkları hangi organdadır?|Pankreas|Böbrek|Dalak|Tiroit
Beyinde denge ve hareket uyumundan başlıca sorumlu bölüm hangisidir?|Beyincik|Hipotalamus|Talamus|Hipofiz
En uzun hücre türü hangisidir?|Sinir hücresi|Alyuvar|Yumurta hücresi|Yağ hücresi
Uyku düzeninde rol oynayan hormon hangisidir?|Melatonin|İnsülin|Tiroksin|Östrojen
Adrenalin hangi bezden salgılanır?|Böbrek üstü bezleri|Tiroit|Epifiz|Pankreas
Aşil tendonu nerededir?|Topuğun arkasında|Dirsekte|Boyunda|El bileğinde
İnsan kulağındaki "çekiç, örs, üzengi" nedir?|Kemik|Kas|Sinir|Zar
#yemek 1
Cacığın ana malzemesi hangisidir?|Yoğurt|Süt|Krema|Lor
Humusun ana malzemesi hangisidir?|Nohut|Mercimek|Bezelye|Bakla
Pizza hangi ülkeyle özdeşleşmiştir?|İtalya|Fransa|İspanya|Yunanistan
Baklavanın katmanları neyden yapılır?|Yufka|Ekmek içi|Makarna|Pirinç kâğıdı
İskender kebap hangi şehirle özdeşleşmiştir?|Bursa|Adana|Şanlıurfa|Trabzon
Menemenin ana malzemelerinden biri hangisidir?|Yumurta|Pirinç|Balık|Mercimek
Ayran neyden yapılır?|Yoğurt|Süt tozu|Peynir|Limon
Sütlaçın içinde hangi tahıl vardır?|Pirinç|Bulgur|Arpa|Yulaf
Pekmez en yaygın olarak hangi meyveden yapılır?|Üzüm|Limon|Muz|Kivi
Tahin neyden yapılır?|Susam|Fındık|Ceviz|Ayçiçeği
Leblebi neyin kavrulmuşudur?|Nohut|Fasulye|Mısır|Bezelye
Patlamış mısır neyden yapılır?|Mısır tanesi|Pirinç|Buğday|Nohut
Türk kahvesi geleneksel olarak neyde pişirilir?|Cezve|Güğüm|Tencere|Demlik
Mercimek köftesinin iç malzemelerinden biri hangisidir?|Bulgur|Kıyma|Balık|Peynir
Simidin üzerine genellikle ne serpilir?|Susam|Haşhaş|Tarçın|Pul biber
Omlet neyden yapılır?|Yumurta|Un|Süt|Pirinç
Hangisi bir baharattır?|Kimyon|Bulgur|İrmik|Nişasta
Ketçabın ana malzemesi nedir?|Domates|Biber|Havuç|Pancar
Hangisi kabuklu yemiştir?|Fındık|Üzüm|İncir|Kayısı
Zeytinyağı neyden elde edilir?|Zeytin|Ayçiçeği|Mısır|Fındık
#yemek 2
Suşinin temel malzemesi hangisidir?|Sirkeli pirinç|Buğday eriştesi|Mısır unu|Patates
Safran baharatı hangi bitkinin çiçeğinden elde edilir?|Çiğdem|Lale|Zambak|Papatya
Guacamole'nin ana malzemesi nedir?|Avokado|Domates|Patlıcan|Kabak
Mantı hangi ilimizle özdeşleşmiştir?|Kayseri|Edirne|Muğla|Rize
Tofu neyden yapılır?|Soya fasulyesi|Nohut|Pirinç|Mısır
Künefenin içindeki temel malzeme nedir?|Tuzsuz peynir|Kaymak|Fıstık ezmesi|Muhallebi
Antep fıstığıyla ünlü baklavası tescilli şehir hangisidir?|Gaziantep|Kayseri|Bolu|Ordu
Mihlama (kuymak) hangi bölgenin yemeğidir?|Karadeniz|Ege|Akdeniz|Güneydoğu Anadolu
Cağ kebabı hangi ille özdeşleşmiştir?|Erzurum|Bursa|Adana|Tokat
Kumru sandviçi hangi şehirle özdeşleşmiştir?|İzmir|Ankara|Samsun|Konya
Tantuni hangi şehirle özdeşleşmiştir?|Mersin|Bursa|Edirne|Van
Etli ekmek hangi şehirle özdeşleşmiştir?|Konya|İzmir|Trabzon|Çanakkale
Tava ciğeri hangi şehirle ünlüdür?|Edirne|Rize|Denizli|Sivas
Kestane şekeri hangi şehirle ünlüdür?|Bursa|Malatya|Isparta|Mersin
Kuru kayısı üretimiyle ünlü il hangisidir?|Malatya|Amasya|Giresun|Aydın
Elmasıyla ünlü il hangisidir?|Amasya|Muğla|Şırnak|Edirne
Pişmaniye hangi şehirle özdeşleşmiştir?|Kocaeli|Adana|Kars|Manisa
Mesir macunu hangi şehirle özdeşleşmiştir?|Manisa|Afyonkarahisar|Tokat|Hatay
Gravyer ve kaşarıyla ünlü il hangisidir?|Kars|Mersin|Yalova|Bilecik
Çay üretimiyle öne çıkan il hangisidir?|Rize|Bartın|Burdur|Uşak
Dolmaya "yalancı" denmesinin nedeni nedir?|Etsiz olması|Küçük olması|Soğuk olması|Yapraksız olması
Croissant hangi biçimle bilinir?|Hilal|Yıldız|Kalp|Küp
Sushi yanında yenen yeşil acı ezme nedir?|Vasabi|Pesto|Çimiçuri|Tapenade
Mozzarella geleneksel olarak hangi hayvanın sütünden yapılır?|Manda|Keçi|Koyun|Deve
Tacos hangi ülke mutfağındandır?|Meksika|İspanya|Brezilya|Küba
Gulaş hangi ülkenin yemeğidir?|Macaristan|Polonya|İsveç|Portekiz
Borş çorbasına rengini veren sebze hangisidir?|Pancar|Domates|Havuç|Kırmızı biber
Fondü hangi ülkeyle özdeşleşmiştir?|İsviçre|Danimarka|Yunanistan|İrlanda
Risotto neyle yapılır?|Pirinç|Makarna|Patates|Kuskus
Espresso hangi ülkede doğmuştur?|İtalya|Brezilya|Fransa|Etiyopya
#yemek 3
Vanilya hangi bitki ailesinden elde edilir?|Orkidegiller|Gülgiller|Baklagiller|Nanegiller
Paella hangi ülkenin yemeğidir?|İspanya|Portekiz|Meksika|İtalya
Hünkârbeğendi'nin beğendisi hangi sebzeyle yapılır?|Patlıcan|Kabak|Havuç|Bezelye
Kimchi'de en yaygın kullanılan sebze hangisidir?|Çin lahanası|Ispanak|Patates|Brokoli
"Al dente" makarna nasıl pişmiştir?|Diri|Çok yumuşak|Kızarmış|Fırınlanmış
Bir yemeğin sosunu un ve yağla koyulaştıran karışıma ne denir?|Meyane|Marinat|Glazür|Püre
Safranın gram fiyatının yüksek olmasının ana nedeni nedir?|Elle toplanması|Denizden çıkması|Yasak olması|Bin yıl bekletilmesi
Tempura hangi ülke mutfağındandır?|Japonya|Tayland|Çin|Hindistan
Ratatouille hangi bölgenin yemeğidir?|Provence|Bavyera|Toskana|Galler
Haggis hangi ülkenin geleneksel yemeğidir?|İskoçya|Norveç|Avusturya|Belçika
Moussaka'da en yaygın sebze hangisidir?|Patlıcan|Bamya|Karnabahar|Pırasa
Tiramisuda kullanılan peynir hangisidir?|Mascarpone|Ricotta|Parmesan|Gorgonzola
Kapari bitkinin neresidir?|Çiçek tomurcuğu|Kökü|Yaprağı|Kabuğu
Tarçın ağacın neresinden elde edilir?|Kabuğundan|Kökünden|Çiçeğinden|Meyvesinden
Karanfil baharatı bitkinin neresidir?|Kurutulmuş çiçek tomurcuğu|Tohumu|Yaprağı|Kökü
Zencefilin yenen kısmı hangisidir?|Kök sapı|Çiçeği|Yaprağı|Meyvesi
Hangi sebze aslında çiçek tomurcuklarıdır?|Brokoli|Havuç|Ispanak|Turp
Botanik olarak meyve sayılan hangisidir?|Domates|Marul|Havuç|Kereviz
Yer fıstığı hangi bitki ailesindendir?|Baklagiller|Gülgiller|Turunçgiller|Buğdaygiller
Rokfor peyniri hangi sütten yapılır?|Koyun|İnek|Manda|Deve
Sauerkraut nedir?|Lahana turşusu|Sosis|Ekşi krema|Patates salatası
#yemek 4
Pestonun klasik Cenova tarifinde hangi ot kullanılır?|Fesleğen|Nane|Kekik|Biberiye
"Umami" için bulyon çeşnisi olan glutamatı 1908'de tanımlayan bilim insanı kimdir?|Kikunae Ikeda|Momofuku Ando|Shibasaburo Kitasato|Hideki Yukawa
Hollandez sosun temel bileşenleri hangileridir?|Yumurta sarısı ve tereyağı|Süt ve un|Krema ve peynir|Domates ve soğan
"Sous-vide" pişirme nasıl yapılır?|Vakumlu poşette düşük ısılı suda|Açık alevde|Kızgın yağda|Tuz içinde
Maillard tepkimesi yemeğe en çok ne kazandırır?|Kahverengi kabuk ve lezzet|Ekşilik|Yeşil renk|Soğukluk
Scoville ölçeği neyi ölçer?|Biberin acılığını|Şekeri|Tuzu|Kahvenin asidini
Bechamel sosun üç temel malzemesi hangisidir?|Tereyağı, un, süt|Yumurta, yağ, limon|Domates, soğan, et|Krema, peynir, şarap
"Beş ana sos" sınıflamasını yaygınlaştıran şef kimdir?|Auguste Escoffier|Paul Bocuse|Ferran Adrià|Julia Child
Türk kahvesi kültürü UNESCO somut olmayan miras listesine hangi yıl girdi?|2013|2003|2018|1999
Biberi acı yapan madde hangisidir?|Kapsaisin|Piperin|Kafein|Tanen
Karabibere yakıcılığını veren madde hangisidir?|Piperin|Kapsaisin|Mentol|Teobromin
`;
