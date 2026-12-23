export type AfcatQuestion = {
  id: number;
  topic: string;
  source: string;
  number: number;
  kind: "PYQ" | "Practice";
  question: string;
  options: string[];
};

export const AFCAT_QUESTIONS: AfcatQuestion[] = [
  {
    "id": 191,
    "topic": "Boats and Streams",
    "source": "2017 I",
    "number": 51,
    "kind": "PYQ",
    "question": "Amanrows1kmin10minutes,alongthestreamand1kmin 20 minutes againstthestream. Thespeed ofthestream is",
    "options": [
      "1km/hr",
      "1.5km/hr",
      "3km/hr",
      "2.5km/hr"
    ]
  },
  {
    "id": 192,
    "topic": "Problems on Ages",
    "source": "2017 I",
    "number": 52,
    "kind": "PYQ",
    "question": "10 years agotheaverageageof a familyof4 members was 24years.Nowtwomorebabieswerebornwith agedifference of2 yearsand averageageofthe family isstill 24. What is the present age of the youngest child?",
    "options": [
      "4 years",
      "6 years",
      "3 years",
      "5 years"
    ]
  },
  {
    "id": 193,
    "topic": "Problems on Ages",
    "source": "2017 I",
    "number": 53,
    "kind": "PYQ",
    "question": "3 years back theaverageageof a familyof 4 members was 24 years. Ababy having been born, the average age of the familyis still same. What is the present age of thebaby?",
    "options": [
      "14 years",
      "16 years",
      "12 years",
      "10 years"
    ]
  },
  {
    "id": 194,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2017 I",
    "number": 54,
    "kind": "PYQ",
    "question": "IfA/B=4/3thenwhatisthevalueof(9A–3B)/(9A+3B)is",
    "options": [
      "3/5",
      "5/3",
      "2/5",
      "3/7"
    ]
  },
  {
    "id": 195,
    "topic": "Boats and Streams",
    "source": "2017 I",
    "number": 55,
    "kind": "PYQ",
    "question": "The speed of a boat in standing water is 8 km/hr and the speedofthestreamis2km/hr.Ifboattakes3hr12minutesto a place and come back, then what is the distance?",
    "options": [
      "14km",
      "10km",
      "24km",
      "12km"
    ]
  },
  {
    "id": 196,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2017 I",
    "number": 56,
    "kind": "PYQ",
    "question": "Atrain 110mlongrunningatthespeedof60km/hr,howlong it will taketocrossa man running in the oppositedirection atthespeedif10km/hr.",
    "options": [
      "6 seconds",
      "8 seconds",
      "12 seconds",
      "10 seconds"
    ]
  },
  {
    "id": 197,
    "topic": "Simple and Compound Interest",
    "source": "2017 I",
    "number": 57,
    "kind": "PYQ",
    "question": "If a sum of money placed at compound interest doubles itselfin4years,Inhowmanyyearswillitamountto4times?",
    "options": [
      "6",
      "8",
      "10",
      "12"
    ]
  },
  {
    "id": 198,
    "topic": "Profit, Loss and Discount",
    "source": "2017 I",
    "number": 58,
    "kind": "PYQ",
    "question": "Amanbought240chocolatesat 9perdozen.Ifhesoldallof them at ` 1 each, what was his loss or gain percent?",
    "options": [
      "1 33 % 3",
      "25%",
      "20%",
      "15%"
    ]
  },
  {
    "id": 199,
    "topic": "Profit, Loss and Discount",
    "source": "2017 I",
    "number": 59,
    "kind": "PYQ",
    "question": "Ashopkeeper soldtwoarticlesat `12000each. Onesoldat a loss of 25% and another one at a gain 20%. What is net total loss and gain?",
    "options": [
      "4%",
      "8.5%",
      "6.5%",
      "7.6%"
    ]
  },
  {
    "id": 200,
    "topic": "Problems on Ages",
    "source": "2017 I",
    "number": 60,
    "kind": "PYQ",
    "question": "If one student got 77/100, 96/150 and 103/350 in various subjects, what is the percentage average?",
    "options": [
      "15.33%",
      "12.25%",
      "16.33%",
      "18.15%"
    ]
  },
  {
    "id": 201,
    "topic": "Problems on Ages",
    "source": "2017 I",
    "number": 61,
    "kind": "PYQ",
    "question": "In an election between twocandidates, Bikugot 55%votes of the total valid votes, 25% of the votes were declared invalid. Iftotal populations ofthevillagewere 6000. Find the valid votes that Mahtre got, was",
    "options": [
      "1575",
      "2025",
      "2075",
      "2175"
    ]
  },
  {
    "id": 202,
    "topic": "Percentage",
    "source": "2017 I",
    "number": 62,
    "kind": "PYQ",
    "question": "If 30% of a number is subtracted from 91 gives the same number,findthenumber.",
    "options": [
      "80",
      "90",
      "70",
      "60"
    ]
  },
  {
    "id": 203,
    "topic": "Percentage",
    "source": "2017 I",
    "number": 63,
    "kind": "PYQ",
    "question": "If 50% ofa number is added to 84 gives the same number, what is thenumber?",
    "options": [
      "178",
      "174",
      "158",
      "168"
    ]
  },
  {
    "id": 204,
    "topic": "Number System and Divisibility",
    "source": "2017 I",
    "number": 64,
    "kind": "PYQ",
    "question": "If381Aisdivisibleby9,whatistheleastnaturalnumberA?",
    "options": [
      "6",
      "1",
      "9",
      "4"
    ]
  },
  {
    "id": 205,
    "topic": "Profit, Loss and Discount",
    "source": "2017 I",
    "number": 65,
    "kind": "PYQ",
    "question": "A shopkeeper sell a T.V for ` 3000 and makes a profit of 15%, he sells a different T.V at a loss of 10%. Over all, he neither gains nor loses. What is cost price of the second T.V?",
    "options": [
      "3913",
      "3923",
      "3833",
      "3723"
    ]
  },
  {
    "id": 206,
    "topic": "Boats and Streams",
    "source": "2017 II",
    "number": 51,
    "kind": "PYQ",
    "question": "A man whose speed is 4.5 kmph in still water rows to a certain upstream point and back to the starting point in a riverwhich flowsat1.5kmph,findhisaveragespeedforthe total journey?",
    "options": [
      "8kmph",
      "4kmph",
      "2kmph",
      "10kmph"
    ]
  },
  {
    "id": 207,
    "topic": "Problems on Ages",
    "source": "2017 II",
    "number": 52,
    "kind": "PYQ",
    "question": "Theratioofthe number ofboysand girls in a school is 3:2. If 20% of the boys and 30% of the girls are scholarship holders, the percentage of the students who are not scholarship holders is:",
    "options": [
      "80",
      "72",
      "58",
      "76"
    ]
  },
  {
    "id": 208,
    "topic": "Time and Work",
    "source": "2017 II",
    "number": 53,
    "kind": "PYQ",
    "question": "Aisthriceasefficientasworkman asBandthereforeisable to finish a job in 40 days less than B to complete a work. Working together, theycan doit in:",
    "options": [
      "15 days",
      "18 days",
      "24 days",
      "12 days"
    ]
  },
  {
    "id": 209,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2017 II",
    "number": 54,
    "kind": "PYQ",
    "question": "Atrainmovingatacoverarateof90kmph. Crossesatunnel in 36 seconds. and other train which is 100 metres shorter moving ata cover a rateof 45 kmph. Howmuch timewillit take to go through the tunnel?",
    "options": [
      "54 seconds",
      "64 seconds",
      "50 seconds",
      "58 seconds"
    ]
  },
  {
    "id": 210,
    "topic": "Time and Work",
    "source": "2017 II",
    "number": 55,
    "kind": "PYQ",
    "question": "AandBtogethercan completeapieceofworkin 12days,B andCcan doitin 15 daysandAand Ccan doit in 20days. A, Band C together can complete it in",
    "options": [
      "12 days",
      "16 days",
      "10 days",
      "8 days"
    ]
  },
  {
    "id": 211,
    "topic": "Percentage",
    "source": "2017 II",
    "number": 56,
    "kind": "PYQ",
    "question": "If a number exceeds 40% of itself by 56, then what is the number?",
    "options": [
      "150",
      "130",
      "160",
      "140"
    ]
  },
  {
    "id": 212,
    "topic": "Problems on Ages",
    "source": "2017 II",
    "number": 57,
    "kind": "PYQ",
    "question": "Average weight of 15 students increased by 1.5 kg when oneperson of40kgisreplaced byanewman. Then weight ofthenewman is",
    "options": [
      "62.5kg",
      "58.5kg",
      "72.5kg",
      "54.5kg"
    ]
  },
  {
    "id": 213,
    "topic": "Problems on Ages",
    "source": "2017 II",
    "number": 58,
    "kind": "PYQ",
    "question": "AveragetemperatureofTuesdaytoThursdaywas38degree celsiusandthatWednesdaytoFridaywas37degreecelsius. If the temperature on Friday was 39 degree celsius. The temperature on Tuesday was?",
    "options": [
      "38 degreecelsius",
      "36 degreecelsius",
      "42 degreecelsius",
      "39 degreecelsius"
    ]
  },
  {
    "id": 214,
    "topic": "Profit, Loss and Discount",
    "source": "2017 II",
    "number": 59,
    "kind": "PYQ",
    "question": "Ashopkeepersell awatch forRs. 575andmakesa profitof 15%, hesellsadifferentwatch at alossof10%. Over all,he neither gains nor loses. What is cost price of the second watch?",
    "options": [
      "550",
      "625",
      "650",
      "675"
    ]
  },
  {
    "id": 215,
    "topic": "Percentage",
    "source": "2017 II",
    "number": 60,
    "kind": "PYQ",
    "question": "A men spend 1/3 of his income on food,1/4 of the rest on rent and 1/5 ofthereston clothes. Hestill has Rs.1760 left withhim.Findhisincome?",
    "options": [
      "4400",
      "4200",
      "4800",
      "5200"
    ]
  },
  {
    "id": 216,
    "topic": "Profit, Loss and Discount",
    "source": "2017 II",
    "number": 61,
    "kind": "PYQ",
    "question": "A cloth merchant says that due to slump in the market, he sells the cloth at 10% loss but he uses a false meter scale and actuallygains 15%.Findthe actuallength ofthe scale.",
    "options": [
      "78.25cm",
      "75cm",
      "85cm",
      "72.25cm"
    ]
  },
  {
    "id": 217,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2017 II",
    "number": 62,
    "kind": "PYQ",
    "question": "Twonumber areintheratio12:13. If20 issubtractedfrom each, the new numbers are in the ratio 2 : 3. The smaller numberis:",
    "options": [
      "26",
      "24",
      "32",
      "28"
    ]
  },
  {
    "id": 218,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2017 II",
    "number": 63,
    "kind": "PYQ",
    "question": "A train passes a man standingon a platform in 10 sec. and passesthe platform in 22sec. completely. Ifthe platform is 150meters long, howlong is thetrain?",
    "options": [
      "125m",
      "115m",
      "135m",
      "145m"
    ]
  },
  {
    "id": 219,
    "topic": "Pipes and Cisterns",
    "source": "2017 II",
    "number": 64,
    "kind": "PYQ",
    "question": "If1/5th tankisfullandif22litresfuelpouredinit,then3/4th tank is full. Find thecapacityoftank?",
    "options": [
      "40litres",
      "35litres",
      "50litres",
      "45litres"
    ]
  },
  {
    "id": 220,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2017 II",
    "number": 65,
    "kind": "PYQ",
    "question": "A person distributes his pens among four friends A, B, C andDin theratio1/3:1/4: 1/5:1/6.What istheminimum number of pens that the person should have ?",
    "options": [
      "57",
      "48",
      "62",
      "38"
    ]
  },
  {
    "id": 221,
    "topic": "Simple and Compound Interest",
    "source": "2017 II",
    "number": 66,
    "kind": "PYQ",
    "question": "A sumis lent at simpleinterest at a certain rate for 4 years. Had itbeen put at 3%morerate, it wouldhaveearned `78 more.Findthesum?",
    "options": [
      "750",
      "650",
      "575",
      "350"
    ]
  },
  {
    "id": 222,
    "topic": "HCF and LCM",
    "source": "2018 I",
    "number": 26,
    "kind": "PYQ",
    "question": "Thesumoftwonumbersis36andtheirH.C.FandL.C.M.are 3 and 105 respectively. The sum of the reciprocals of two numbersis",
    "options": [
      "2 35",
      "3 25",
      "4 35",
      "2 25"
    ]
  },
  {
    "id": 223,
    "topic": "Number System and Divisibility",
    "source": "2018 I",
    "number": 27,
    "kind": "PYQ",
    "question": "A teacher wants toarrangehis studentsin an equal number ofrowsandcolumns.Ifthereare1369students,thenumber of students in the last row are",
    "options": [
      "37",
      "33",
      "63",
      "47"
    ]
  },
  {
    "id": 224,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2018 I",
    "number": 28,
    "kind": "PYQ",
    "question": "Afarmer divides hisherdofn cowsamonghisfour sons, so that the first son gets one–half the herd, the second one– fourth, thethird son 1 5 and thefourth son 7 cows. Then the value of n is",
    "options": [
      "240",
      "100",
      "180",
      "140"
    ]
  },
  {
    "id": 225,
    "topic": "Algebra, Indices and Surds",
    "source": "2018 I",
    "number": 29,
    "kind": "PYQ",
    "question": "If 2x – 1 6, 2x = then thevalueof 2 2 1 x 16x + is",
    "options": [
      "19 2",
      "17 2",
      "18 3",
      "15 2 2018-I -2"
    ]
  },
  {
    "id": 226,
    "topic": "Problems on Ages",
    "source": "2018 I",
    "number": 30,
    "kind": "PYQ",
    "question": "Ona journeyacrossKolkata,a taxiaverages50km per hour for50%ofthedistance.40 kmper hour for40%ofit and20 km per hour for the remaining. The average speed in km/ hour, for thewholejourneyis :",
    "options": [
      "42",
      "40",
      "35",
      "45"
    ]
  },
  {
    "id": 227,
    "topic": "Problems on Ages",
    "source": "2018 I",
    "number": 31,
    "kind": "PYQ",
    "question": "The average salary of all the workers in a workshop is ` 8,000. Theaveragesalaryof7technicians is`12,000and theaveragesalaryoftherest is `6,000. Thetotalnumber of workers in the workshop is",
    "options": [
      "20",
      "21",
      "22",
      "23"
    ]
  },
  {
    "id": 228,
    "topic": "Percentage",
    "source": "2018 I",
    "number": 32,
    "kind": "PYQ",
    "question": "ThemonthlysalariesofAandBtogetheramountto`40,000. Aspends85%ofhissalaryand B,95%ofhissalary. Ifnow their savings are the same, then the salary(in `) ofAis",
    "options": [
      "10,000",
      "12,000",
      "16,000",
      "18,000"
    ]
  },
  {
    "id": 229,
    "topic": "Percentage",
    "source": "2018 I",
    "number": 33,
    "kind": "PYQ",
    "question": "The price of table depreciates every year by 20%. If the valueofthetableafter 2yearswill be`32000, then whatis the present price (in `) ofthe table?",
    "options": [
      "48000",
      "44000",
      "50000",
      "51000"
    ]
  },
  {
    "id": 230,
    "topic": "Profit, Loss and Discount",
    "source": "2018 I",
    "number": 34,
    "kind": "PYQ",
    "question": "Krishna purchased a number ofarticles at `10 for each and thesamenumber for `14each.Hemixedthemtogether and sold them for `13 each. Then his gain or loss percent is",
    "options": [
      "Loss 1 8 % 3",
      "Gain 2 8 % 3",
      "Loss 2 8 % 3",
      "Gain 1 8 % 3"
    ]
  },
  {
    "id": 231,
    "topic": "Percentage",
    "source": "2018 I",
    "number": 35,
    "kind": "PYQ",
    "question": "The price of an article is first decreased by 20% and then increasedby30%.iftheresultingpriceis `416,theoriginal priceofthearticleis.",
    "options": [
      "`350",
      "`405",
      "`400",
      "`450"
    ]
  },
  {
    "id": 232,
    "topic": "Simple and Compound Interest",
    "source": "2018 I",
    "number": 36,
    "kind": "PYQ",
    "question": "Asumof`12,000, depositedatcompound interestbecomes doubleafter 5years. Howmuch will it beafter 20 years?",
    "options": [
      "`1,44,000",
      "`1,20,000",
      "`1,50,000",
      "`1,92,000"
    ]
  },
  {
    "id": 233,
    "topic": "Simple and Compound Interest",
    "source": "2018 I",
    "number": 37,
    "kind": "PYQ",
    "question": "Asumbecomes`2,916in2yearsat8%perannumcompound interest. The simpleinterest at 9% per annumfor 3 yearson thesameamount willbe",
    "options": [
      "`625",
      "`600",
      "`675",
      "`650"
    ]
  },
  {
    "id": 234,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2018 I",
    "number": 38,
    "kind": "PYQ",
    "question": "`700isdividedamongA, B,Cinsuch awaythattheratioof theamountofAandBis2:3andthatofBandCis4:5.Find theamounts in `each received, in theorderA, B, C.",
    "options": [
      "150,250,300",
      "160,240,300",
      "150,250,290",
      "150,240,310"
    ]
  },
  {
    "id": 235,
    "topic": "Time and Work",
    "source": "2018 I",
    "number": 39,
    "kind": "PYQ",
    "question": "AandBcan completeapieceofworkin 8days, BandCcan do it in 12 days, C and A can do it in 8 days. A, B and C together can completeit in",
    "options": [
      "4 days",
      "5 days",
      "6 days",
      "7 days"
    ]
  },
  {
    "id": 236,
    "topic": "Pipes and Cisterns",
    "source": "2018 I",
    "number": 40,
    "kind": "PYQ",
    "question": "PipeAalonecan fillatankin8hours.PipeBalonecan fillit in 6 hours. If both the pipes are opened and after 2 hours pipeAisclosed,thentheother pipewillfillthetankin",
    "options": [
      "6 hours",
      "1 3 2 hours",
      "4 hours",
      "1 2 2 hours"
    ]
  },
  {
    "id": 237,
    "topic": "Time and Work",
    "source": "2018 I",
    "number": 41,
    "kind": "PYQ",
    "question": "Pisfour timesasefficient as Q.Pcan completea work in 45 dayslessthan Q. Ifboth ofthemworktogether, then in how manydays the work will becompleted?",
    "options": [
      "10",
      "12",
      "15",
      "30"
    ]
  },
  {
    "id": 238,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2018 I",
    "number": 42,
    "kind": "PYQ",
    "question": "Twotrains108 m and112 m in length arerunning towards eachother on theparallellinesat aspeedof45km/hr and54 km/hr respectively. To cross each other after they meet, it willtake",
    "options": [
      "10 sec",
      "12 sec",
      "9 sec",
      "8 sec"
    ]
  },
  {
    "id": 239,
    "topic": "Boats and Streams",
    "source": "2018 I",
    "number": 43,
    "kind": "PYQ",
    "question": "Aboat goes15 km upstream and 1 10 km 2 downstreamin 3 hours 15 minutes. It goes 12 km upstream and 14 km downstream in 3 hours.What isthe speed oftheboat in still water?",
    "options": [
      "4",
      "6",
      "10",
      "14"
    ]
  },
  {
    "id": 1,
    "topic": "Simple and Compound Interest",
    "source": "2018 II",
    "number": 1,
    "kind": "PYQ",
    "question": "The difference between compound interest and simple interestaccruedon an amountattheendof3rdyear atarate of10% is77.5 rupees.What isamount?",
    "options": [
      "2600",
      "2500",
      "2800",
      "2950"
    ]
  },
  {
    "id": 2,
    "topic": "Profit, Loss and Discount",
    "source": "2018 II",
    "number": 2,
    "kind": "PYQ",
    "question": "Aperson sellstwohorsesfor rupees1200/each.On thefirst at a profit of20% and second at a loss of 20%. The overall profit/loss in percentage is__ ?",
    "options": [
      "4% loss",
      "4%profit",
      "5% loss",
      "5%profit"
    ]
  },
  {
    "id": 3,
    "topic": "Average",
    "source": "2018 II",
    "number": 3,
    "kind": "PYQ",
    "question": "The average of5/16 and3/8 is__?",
    "options": [
      "0.5425",
      "0.2585",
      "0.3475",
      "0.4385"
    ]
  },
  {
    "id": 4,
    "topic": "Time and Work",
    "source": "2018 II",
    "number": 4,
    "kind": "PYQ",
    "question": "EfficiencyofA,BandCisintheratio4:5:6.Whatistheratio ofthetime in which theycompletethework?",
    "options": [
      "5:4:3",
      "15:12:10",
      "15:10:12",
      "10:12:15"
    ]
  },
  {
    "id": 5,
    "topic": "Profit, Loss and Discount",
    "source": "2018 II",
    "number": 5,
    "kind": "PYQ",
    "question": "Someone purchase 5 dozen of egg in ` 100. Out of which 20% eggs were found broken. At what rate he should sell eggsso that he gets 10% profit?",
    "options": [
      "2.29",
      "3.25",
      "2.75",
      "3.75"
    ]
  },
  {
    "id": 6,
    "topic": "Simple and Compound Interest",
    "source": "2018 II",
    "number": 6,
    "kind": "PYQ",
    "question": "A bank give 16% interest per annum compounded semi annually.What interestaman geton amountof ` 10000in2 years?",
    "options": [
      "12665",
      "13205",
      "14515",
      "13605"
    ]
  },
  {
    "id": 7,
    "topic": "Number System and Divisibility",
    "source": "2018 II",
    "number": 7,
    "kind": "PYQ",
    "question": "Find the valueof 0.0081 + 0.0064 ?",
    "options": [
      "0.27",
      "0.7",
      "0.17",
      "0.4"
    ]
  },
  {
    "id": 8,
    "topic": "Number System and Divisibility",
    "source": "2018 II",
    "number": 8,
    "kind": "PYQ",
    "question": "Findthevalueof 2160.16 ×160.18 ?",
    "options": [
      "4",
      "6",
      "8",
      "2"
    ]
  },
  {
    "id": 9,
    "topic": "Percentage",
    "source": "2018 II",
    "number": 9,
    "kind": "PYQ",
    "question": "If there is 25% increase in the cost of sugar by what % consumption should be decreased in order to maintain expenditure?",
    "options": [
      "25%",
      "20%",
      "32.5%",
      "15%"
    ]
  },
  {
    "id": 10,
    "topic": "Percentage",
    "source": "2018 II",
    "number": 10,
    "kind": "PYQ",
    "question": "Average marks of a class are 70. If average marks of fail students are 40 and pass students are 80 marks. Find percentage of pass students?",
    "options": [
      "25%",
      "50%",
      "65%",
      "75%"
    ]
  },
  {
    "id": 11,
    "topic": "Percentage",
    "source": "2018 II",
    "number": 11,
    "kind": "PYQ",
    "question": "The population of a village increase 5% per annum. It's population at the end of 2016 was 1852200. What was its population in 2014?",
    "options": [
      "1680000",
      "1640000",
      "1720000",
      "1560000"
    ]
  },
  {
    "id": 12,
    "topic": "Mixture and Alligation",
    "source": "2018 II",
    "number": 12,
    "kind": "PYQ",
    "question": "250mlofmixturecontainsmilkandwaterintheratioof7:2. How much more milk must be added to get a new mixture containingmilkand water intheratioof4:1?",
    "options": [
      "50ml",
      "42ml",
      "28ml",
      "32ml"
    ]
  },
  {
    "id": 13,
    "topic": "Problems on Ages",
    "source": "2018 II",
    "number": 13,
    "kind": "PYQ",
    "question": "The average age of 25 students is 16years. If a teacher is added the average age becomes 18 years. What is the age of teacher?",
    "options": [
      "68years",
      "62years",
      "64years",
      "70years"
    ]
  },
  {
    "id": 14,
    "topic": "Time and Work",
    "source": "2018 II",
    "number": 14,
    "kind": "PYQ",
    "question": "AandBcan doa pieceofworkin 10 days. BandC candoit in12days.AandCcan doitin15days.HowlongwillAtake to do it alone?",
    "options": [
      "20 days",
      "24 days",
      "30 days",
      "40 days"
    ]
  },
  {
    "id": 15,
    "topic": "Algebra, Indices and Surds",
    "source": "2018 II",
    "number": 15,
    "kind": "PYQ",
    "question": "If (a 8) (2a 1) 3 27 + + = , then find'a'?",
    "options": [
      "1",
      "0",
      "–1",
      "0.5"
    ]
  },
  {
    "id": 16,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2018 II",
    "number": 16,
    "kind": "PYQ",
    "question": "Abus started itsjourneyfrom Puneand reached Mumbai in 44 minutes at its average speed of50 km/hr. Ifthe average speed ofthe bus is increased by5km/hour, howmuch time will it take tocover thesame distance?",
    "options": [
      "40minutes",
      "38minutes",
      "36minutes",
      "31minutes"
    ]
  },
  {
    "id": 17,
    "topic": "Percentage",
    "source": "2018 II",
    "number": 17,
    "kind": "PYQ",
    "question": "The price of onions has been increased by50% in order to keep theexpenditure on onionsthesame, thepercentageof reduction in consumption has to be.",
    "options": [
      "50%",
      "1 33 3",
      "33%",
      "30% 2018-II -2"
    ]
  },
  {
    "id": 240,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2018 II",
    "number": 18,
    "kind": "PYQ",
    "question": "Theratioofthenumbersofmalesandfemalesinaclubis5:6. If22femalesleavetheclub,theratiobecomesreversed. The number of males in the clubis",
    "options": [
      "40",
      "50",
      "55",
      "60"
    ]
  },
  {
    "id": 18,
    "topic": "Fractions, Decimals and Simplification",
    "source": "2019 II",
    "number": 1,
    "kind": "PYQ",
    "question": "Inanexamination,astudentwasaskedtofind 3 14 ofacertain number. Bymistake, he found 3 4 of it. His answer was 150 morethan thecorrect answer. Find thenumber.",
    "options": [
      "180",
      "280",
      "380",
      "480"
    ]
  },
  {
    "id": 241,
    "topic": "Fractions, Decimals and Simplification",
    "source": "2019 II",
    "number": 2,
    "kind": "PYQ",
    "question": "5 6 8 3 3 1 7 ? 1 3 2 6 7 9 5 4 3 9 ¸ ´ - ¸ + ´ =",
    "options": [
      "7 6",
      "6 7",
      "1",
      "None of these"
    ]
  },
  {
    "id": 19,
    "topic": "Number System and Divisibility",
    "source": "2019 II",
    "number": 3,
    "kind": "PYQ",
    "question": "Thewhole number which isa multipleofeverynumber is",
    "options": [
      "0",
      "1",
      "There is nosuch number",
      "None of these"
    ]
  },
  {
    "id": 20,
    "topic": "HCF and LCM",
    "source": "2019 II",
    "number": 4,
    "kind": "PYQ",
    "question": "Highestcommon factor of42and162is___.",
    "options": [
      "6",
      "4",
      "12",
      "2"
    ]
  },
  {
    "id": 21,
    "topic": "Percentage",
    "source": "2019 II",
    "number": 5,
    "kind": "PYQ",
    "question": "Theratiobetweentwonumbersis3:4.Ifeachnumberisincreased by6theratiobecomes4:5.Thedifferencebetweenthenumbersis",
    "options": [
      "1",
      "3",
      "6",
      "8"
    ]
  },
  {
    "id": 22,
    "topic": "Percentage",
    "source": "2019 II",
    "number": 6,
    "kind": "PYQ",
    "question": "Thepopulation ofatownis145530.Ifitincreasesat therate of5% per annum, what was it 2 yr ago?",
    "options": [
      "132000",
      "142000",
      "136000",
      "139000"
    ]
  },
  {
    "id": 23,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2019 II",
    "number": 7,
    "kind": "PYQ",
    "question": "Gabbar kidnapped Basanti and placed him a tunnel which hasalength of500m. He tiedherfrom200 mdistancefrom rarer side. Veeru heroicallysaved Basanti and at the same timeatrain wasapproachingthetunnel.Theyranataspeed of 10m/s to the nearer end and missed the collision very closely. Findthe speed ofthetrain (in km/hr).",
    "options": [
      "25",
      "70",
      "90",
      "80"
    ]
  },
  {
    "id": 24,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2019 II",
    "number": 8,
    "kind": "PYQ",
    "question": "Marshall, Randyand Roger have somecoins. Marshall’s 5 timescoin isequal with Randy’s 8times coin. Marshall’s8 times coin is equal with Roger’s 5 times coin. Find the minimumcoin thethreehave intotal.",
    "options": [
      "21",
      "129",
      "90",
      "None of these"
    ]
  },
  {
    "id": 242,
    "topic": "Profit, Loss and Discount",
    "source": "2019 II",
    "number": 9,
    "kind": "PYQ",
    "question": "A seller says he sells goods at 10% loss , but he actually usesthe wrongmeasuring scale and gains15%.what is the length ofa meter scale?",
    "options": [
      "0.7628",
      "0.6728",
      "0.8762",
      "0.7826"
    ]
  },
  {
    "id": 25,
    "topic": "Simple and Compound Interest",
    "source": "2019 II",
    "number": 10,
    "kind": "PYQ",
    "question": "Someone borrowed 7000 at some interest rate for 3 years andafter 3 yearsheagain borrowed 3000with samerate. If he end up giving simpleinterest of4615 after 8 years then what was his interest rate?",
    "options": [
      "6.5%",
      "7.2%",
      "7.8%",
      "None of these"
    ]
  },
  {
    "id": 26,
    "topic": "Boats and Streams",
    "source": "2019 II",
    "number": 11,
    "kind": "PYQ",
    "question": "A boat takes 22 hours to go downstream from point A to pointBthen topointC(which ismidwaybetweenAandB), find the distance between A and B if speed of boat in still water is 16km/hr andthat ofstreamis4 km/hr ?",
    "options": [
      "200km",
      "120km",
      "240km",
      "None of these"
    ]
  },
  {
    "id": 27,
    "topic": "Percentage",
    "source": "2019 II",
    "number": 12,
    "kind": "PYQ",
    "question": "A man earns a commission at 10%. When he sells product of value more than 20k, he earns bonus of extra 5% on the excess of sales above 20000, if he earned 2600 total commission, find bonusamount?",
    "options": [
      "400",
      "200",
      "600",
      "800"
    ]
  },
  {
    "id": 28,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2019 II",
    "number": 13,
    "kind": "PYQ",
    "question": "Alok’soffice is100 km from hishome. Oncehe started late from his home by 1 hour. He increased his speed by 5kph and reached office on time, find his changed speed.",
    "options": [
      "18kmph",
      "20kmph",
      "24kmph",
      "None of these"
    ]
  },
  {
    "id": 29,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2019 II",
    "number": 14,
    "kind": "PYQ",
    "question": "A man daily goes to temple which is 4km away from his home at a speed of 4kph. Once he decided to take his dog with him. Thedog reached thetempleandreturnedbackto hisowner then turn backagain andran towardstemple,this goes on and on. Find the distance covered by dog in the direction of temple if the speed of dog is 8kph.",
    "options": [
      "5.5km",
      "6km",
      "6.5km",
      "None of these"
    ]
  },
  {
    "id": 30,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2019 II",
    "number": 15,
    "kind": "PYQ",
    "question": "A train has 7 compartments and two compartments have not same number of passengers. Average number of passengers is 15. And no compartment has number of passengers more than the average number of passenger. except compartments 7th. Find the least number of passengers in 7th compartment.",
    "options": [
      "30",
      "32",
      "35",
      "None of these"
    ]
  },
  {
    "id": 243,
    "topic": "Problems on Ages",
    "source": "2019 II",
    "number": 16,
    "kind": "PYQ",
    "question": "A family consists of grandparents, parents and 4 grandchildren.Ifaverageageofgrandparentsis 67, average age of parents is 35 and average age ofgrandchildren is 6, then what is the average ageof the family?",
    "options": [
      "25",
      "26",
      "28",
      "30"
    ]
  },
  {
    "id": 31,
    "topic": "Time and Work",
    "source": "2019 II",
    "number": 17,
    "kind": "PYQ",
    "question": "6 boys and 3 men can do 5 times the work done by 1 man and 1 boy in an hour. Calculate the ratio of work done by men and boy?",
    "options": [
      "2:1",
      "1:2",
      "2:3",
      "None of these"
    ]
  },
  {
    "id": 32,
    "topic": "Time and Work",
    "source": "2019 II",
    "number": 18,
    "kind": "PYQ",
    "question": "Acan finishaworkin 20days.Aworksfor 5days andleave, thenBfinishtheremainingworkin10days.Howmuchtime willberequiredtodotheworkifbothAandBworktogether?",
    "options": [
      "7 days",
      "8 days",
      "8.5 days",
      "9 days"
    ]
  },
  {
    "id": 244,
    "topic": "Simple and Compound Interest",
    "source": "2019 II",
    "number": 19,
    "kind": "PYQ",
    "question": "Ifon P, R% rate per annum is compounded half yearlythen after an year we getan amountQ. Ifon P simpleinterest of S!perannumifapplied,wegetamountQ.Whatistherelation between R and S?",
    "options": [
      "S=R R 1 400 æ ö + ç ÷ è ø",
      "S=R R 1– 400 æ ö ç ÷ è ø",
      "S=R 2 R 1 400 æ ö + ç ÷ ç ÷ è ø",
      "None of these"
    ]
  },
  {
    "id": 245,
    "topic": "Percentage",
    "source": "2019 II",
    "number": 20,
    "kind": "PYQ",
    "question": "If the cost of rice increases by25 percent then expenditure of familyincrease by 10 percent. If familywas consuming 40kgricebeforehowmuchfamilyis consumingnow?",
    "options": [
      "32.2kg",
      "28.6kg",
      "35.2kg",
      "None of these"
    ]
  },
  {
    "id": 246,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2019 II",
    "number": 21,
    "kind": "PYQ",
    "question": "Twotrains start towardseach other atsametimewith speeds 50kmph and60kmph, abirdperchedfirst train andstarting fromfirsttrain itwenttosecondtrain andcameback tofirst train it went back to second train. The distance between trainswas220kmandspeedofbirdwas80kmph what isthe total distancetravelled bybird?",
    "options": [
      "160km",
      "180km",
      "140km",
      "None of these"
    ]
  },
  {
    "id": 247,
    "topic": "Problems on Ages",
    "source": "2019 II",
    "number": 22,
    "kind": "PYQ",
    "question": "The age of captain of a cricket team is 30 yrs and wicketkeeper is 1 year older. The average of the team excludingcaptainandwicketkeeperis1lessthantheaverage of the whole team. Whatis averageof wholeteam?",
    "options": [
      "25",
      "26",
      "30.5",
      "None of these"
    ]
  },
  {
    "id": 248,
    "topic": "Boats and Streams",
    "source": "2019 II",
    "number": 23,
    "kind": "PYQ",
    "question": "Ifa person rows aboat at thespeed of8kmph and thespeed ofstream is 1.4kmph then it takes2hrstoreach somewhere and coming back. If he increased his speed by 25percent howwill time beaffected?",
    "options": [
      "21% increase",
      "21 % decrease",
      "18 % increase",
      "None of these"
    ]
  },
  {
    "id": 249,
    "topic": "Time and Work",
    "source": "2019 II",
    "number": 24,
    "kind": "PYQ",
    "question": "A can do a jobin 20days. He worksfor 5 days and finishes 1/4 of the total work. Then B comes and finishes the remainingworkin15days.HowmanydaysAandBtogether will taketo finish thejob?",
    "options": [
      "17.5days",
      "15 days",
      "10 days",
      "None of these"
    ]
  },
  {
    "id": 250,
    "topic": "Algebra, Indices and Surds",
    "source": "2019 II",
    "number": 25,
    "kind": "PYQ",
    "question": "x4 +4isequalto:",
    "options": [
      "(x2 +2)(x2 –2)",
      "(x2 +2x+2)(x2 –2x+2)",
      "(x–1)(x+1)(x+2)(x–2)",
      "(x2+2)2"
    ]
  },
  {
    "id": 33,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2019 I",
    "number": 1,
    "kind": "PYQ",
    "question": "CarAistravellingat60kmphtowardsnorthwestcreatingan angle 420 to north and Car B is travelling towards South Westat 80kmph creatingan angle480 degreetoSouth.Both arestarted fromsamepoint.Find distancebetweenAandB after one hour?",
    "options": [
      "100km",
      "120km",
      "150km",
      "90km"
    ]
  },
  {
    "id": 34,
    "topic": "Problems on Ages",
    "source": "2019 I",
    "number": 2,
    "kind": "PYQ",
    "question": "Average age of n students who promoted in classVIII isY years. Three more students included in class whose ages are Y-1, Y-2 and Y+3 years. Find their average age when theypromoted in class Xth.",
    "options": [
      "Y",
      "Y -3",
      "Y+2",
      "Y+5"
    ]
  },
  {
    "id": 35,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2019 I",
    "number": 3,
    "kind": "PYQ",
    "question": "Differencebetween twostationsXand Yis500kmonetrain starting from X move toward Y with 20 km/h and another train movetowardXfromYwiththespeed30km/h. Whatis the distance of the point where both train cross each other frompointX.",
    "options": [
      "400km",
      "200km",
      "300km",
      "100km"
    ]
  },
  {
    "id": 36,
    "topic": "Average",
    "source": "2019 I",
    "number": 4,
    "kind": "PYQ",
    "question": "Theaveragemonthlyrainfall is2.7inch, the averageoffirst 7monthsrainfallis1.1lessthantheaverageofyearlyrainfall and rainfall ofother four months is 20.3what is theaverage rainfall ofthe last month?",
    "options": [
      "0.9",
      "10",
      "2.1",
      "1.3"
    ]
  },
  {
    "id": 37,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2019 I",
    "number": 5,
    "kind": "PYQ",
    "question": "X,YandZhavesomemonkeyin theratio4:3:8. If2monkey run away from X and 4 monkeyrun away Z than the ratio become3:3:8 howmanymonkeytheyinitiallyhad?",
    "options": [
      "10",
      "20",
      "40",
      "30"
    ]
  },
  {
    "id": 38,
    "topic": "Time and Work",
    "source": "2019 I",
    "number": 6,
    "kind": "PYQ",
    "question": "Ais 5 timesefficient as ofB.Acompletesa pieceof work in 60 days less than B, how many time will they take individually?",
    "options": [
      "15 days,75 days",
      "13 days, 65 days",
      "15 days, 60 days",
      "17 days, 85 days"
    ]
  },
  {
    "id": 39,
    "topic": "Profit, Loss and Discount",
    "source": "2019 I",
    "number": 7,
    "kind": "PYQ",
    "question": "Aman bought watch and pen-drive at 1564 each. And one sold for 23% profit and other sold for 23% loss. What is overall profit or loss?",
    "options": [
      "0%",
      "23%",
      "46%",
      "0%"
    ]
  },
  {
    "id": 251,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2019 I",
    "number": 8,
    "kind": "PYQ",
    "question": "AandBearn intheratio2:1.Theyspendin theratio5:3and savein the ratio 4:1. If the total monthlysavings of bothA andBareRs.5000,themonthlyincomeofBis",
    "options": [
      "Rs.7,000",
      "Rs.14,000",
      "Rs.5,000",
      "Rs.10,000"
    ]
  },
  {
    "id": 252,
    "topic": "Time and Work",
    "source": "2019 I",
    "number": 9,
    "kind": "PYQ",
    "question": "240men can finisha workin 20daysworking5 hoursaday. Tofinishtheworkwithin10daysworking8hoursa day, the minimumnumberofmenrequiredis",
    "options": [
      "310",
      "300",
      "315",
      "312"
    ]
  },
  {
    "id": 40,
    "topic": "Profit, Loss and Discount",
    "source": "2019 I",
    "number": 10,
    "kind": "PYQ",
    "question": "While selling, a businessman allows 40% discount on the marked price and there is a loss of 30%. If it is sold at the marked price, profit per cent will be–",
    "options": [
      "10%",
      "20%",
      "16.68%",
      "16.25%"
    ]
  },
  {
    "id": 41,
    "topic": "Average",
    "source": "2019 I",
    "number": 11,
    "kind": "PYQ",
    "question": "Theaveragesalaryofall thestaffin an officeofa corporate house isRs. 5,000. The average salaryofthe officers is Rs. 14,000andthatoftherestisRs.4,000.Ifthetotalnumberof staffis 500, thenumber ofofficers is–",
    "options": [
      "10",
      "15",
      "25",
      "50"
    ]
  },
  {
    "id": 42,
    "topic": "Profit, Loss and Discount",
    "source": "2019 I",
    "number": 12,
    "kind": "PYQ",
    "question": "60% of the cost price of an article is equal to 50% of its selling price. Then the percentage of profit or loss on the cost price is",
    "options": [
      "20% loss",
      "16 2 3 %profit",
      "20%profit",
      "10% loss"
    ]
  },
  {
    "id": 43,
    "topic": "Average",
    "source": "2019 I",
    "number": 13,
    "kind": "PYQ",
    "question": "Therearein all,10balls;someofthemareredandtheothers white. Theaveragecost ofall balls is Rs. 28. Ifthe average costof redballsisRs. 25andthatofwhiteballsisRs. 30, the number ofwhite ballsis:",
    "options": [
      "3",
      "5",
      "6",
      "7"
    ]
  },
  {
    "id": 44,
    "topic": "Time and Work",
    "source": "2019 I",
    "number": 14,
    "kind": "PYQ",
    "question": "Either8men or17women can painta housein 33days.The number of days required to paint three such houses by 12 men and 24 women working at thesamerate is:",
    "options": [
      "44",
      "43",
      "34",
      "66 2019-I -2"
    ]
  },
  {
    "id": 253,
    "topic": "Simple and Compound Interest",
    "source": "2019 I",
    "number": 15,
    "kind": "PYQ",
    "question": "The difference between simple and compound interest on a sum ofmoneyat 5%p.a. for 2years. isRs. 100. Thesum of moneymust be.",
    "options": [
      "Rs.35,000",
      "Rs.41,000",
      "Rs.40,000",
      "Rs.45,000"
    ]
  },
  {
    "id": 254,
    "topic": "Fractions, Decimals and Simplification",
    "source": "2019 I",
    "number": 16,
    "kind": "PYQ",
    "question": "If 2 =1.4142,find thevalueof 1 1 2 2 2 2 2 2 2 + + + +",
    "options": [
      "1.4144",
      "2.8284",
      "28.284",
      "2.4142"
    ]
  },
  {
    "id": 46,
    "topic": "Mixture and Alligation",
    "source": "2019 I",
    "number": 17,
    "kind": "PYQ",
    "question": "Analloycontainscopper,zincandnickelintheratioof5:3:2. The quantityof nickel in kg that must be added to 100kg of this alloyto havethe newratio 5 : 3 :3 is",
    "options": [
      "8",
      "10",
      "12",
      "15"
    ]
  },
  {
    "id": 47,
    "topic": "Problems on Ages",
    "source": "2019 I",
    "number": 18,
    "kind": "PYQ",
    "question": "TheratiooftheagesofRamandRahim10yearsagowas1:3. Theratiooftheiragesfiveyearshencewillbe2:3. Then the ratio of their present ages is",
    "options": [
      "1:2",
      "3:5",
      "3:4",
      "2:5"
    ]
  },
  {
    "id": 48,
    "topic": "Profit, Loss and Discount",
    "source": "2020 I",
    "number": 1,
    "kind": "PYQ",
    "question": "The cost price of 20 articles is the same as the selling price of x articles. If the profit is 25%, then the value of x is?",
    "options": [
      "15",
      "16",
      "18",
      "25"
    ]
  },
  {
    "id": 49,
    "topic": "Profit, Loss and Discount",
    "source": "2020 I",
    "number": 2,
    "kind": "PYQ",
    "question": "In a certain store, the profit is 320% of the cost. If the cost increases by 25% but the selling price remains constant, approximately what percentage of the selling price is the profit?",
    "options": [
      "30%",
      "70%",
      "100%",
      "250%"
    ]
  },
  {
    "id": 50,
    "topic": "Percentage",
    "source": "2020 I",
    "number": 3,
    "kind": "PYQ",
    "question": "IfA= x% of y and B = y% of x, then which of the following is true?",
    "options": [
      "Ais smaller than B.",
      "Ais greater than B",
      "None of these",
      "If x is smaller than y, thenAis greater than B."
    ]
  },
  {
    "id": 51,
    "topic": "Percentage",
    "source": "2020 I",
    "number": 4,
    "kind": "PYQ",
    "question": "If 20% of a = b, then b% of 20 is the same as:",
    "options": [
      "4% of a",
      "5% of a",
      "20% of a",
      "None of these"
    ]
  },
  {
    "id": 52,
    "topic": "Percentage",
    "source": "2020 I",
    "number": 5,
    "kind": "PYQ",
    "question": "Seats for Mathematics, Physics and Biology in a school are in the ratio 5 : 7 : 8. There is a proposal to increase these seats by 40%, 50% and 75% respectively. What will be the ratio of increased seats?",
    "options": [
      "2 : 3 : 4",
      "6 : 7 : 8",
      "6 : 8 : 9",
      "None of these"
    ]
  },
  {
    "id": 53,
    "topic": "Percentage",
    "source": "2020 I",
    "number": 6,
    "kind": "PYQ",
    "question": "Salaries of Ravi and Sumit are in the ratio 2 : 3. If the salary of each is increased by Rs. 4000, the new ratio becomes 40 : 57. What is Sumit’s salary?",
    "options": [
      "Rs. 17,000",
      "Rs. 20,000",
      "Rs. 25,500",
      "Rs. 38,000"
    ]
  },
  {
    "id": 54,
    "topic": "Mixture and Alligation",
    "source": "2020 I",
    "number": 7,
    "kind": "PYQ",
    "question": "In a mixture 60 litres, the ratio of milk and water 2 : 1. If this ratio is to be 1 : 2, then the quantity of water to be further added is:",
    "options": [
      "20 litres",
      "30 litres",
      "40 litres",
      "60 litres"
    ]
  },
  {
    "id": 55,
    "topic": "Simple and Compound Interest",
    "source": "2020 I",
    "number": 8,
    "kind": "PYQ",
    "question": "There is 60% increase in an amount in 6 years at simple interest. What will be the compound interest of Rs. 12,000 after 3 years at the same rate?",
    "options": [
      "2160",
      "3120",
      "3972",
      "6240"
    ]
  },
  {
    "id": 56,
    "topic": "Problems on Ages",
    "source": "2020 I",
    "number": 9,
    "kind": "PYQ",
    "question": "The sum of ages of 5 children born at the intervals of 3 years each is 50 years. What is the age of the youngest child?",
    "options": [
      "4 years",
      "5 years",
      "8 years",
      "10 years"
    ]
  },
  {
    "id": 255,
    "topic": "Number System and Divisibility",
    "source": "2020 I",
    "number": 10,
    "kind": "PYQ",
    "question": "An accurate clock shows 8 o’clock in the morning.Through how may degrees will the hour hand rotate when the clock shows 2 o’clock in the afternoon?",
    "options": [
      "144°",
      "150°",
      "168°",
      "180°"
    ]
  },
  {
    "id": 57,
    "topic": "Average",
    "source": "2020 I",
    "number": 11,
    "kind": "PYQ",
    "question": "The average weight of 8 person’s increases by 2.5 kg when a new person comes in place of one of them weighing 65 kg. What might be the weight of the new person?",
    "options": [
      "76kg",
      "76.5kg",
      "85kg",
      "Data inadequate"
    ]
  },
  {
    "id": 58,
    "topic": "Problems on Ages",
    "source": "2020 I",
    "number": 12,
    "kind": "PYQ",
    "question": "Present ages of Sameer and Anand are in the ratio of 5 : 4 respectively. Three years hence, the ratio of their ages will become 11 : 9 respectively. What isAnand’s present age in years?",
    "options": [
      "24 years",
      "27 years",
      "40 years",
      "Cannot be determined"
    ]
  },
  {
    "id": 59,
    "topic": "Number System and Divisibility",
    "source": "2020 I",
    "number": 13,
    "kind": "PYQ",
    "question": "If a - b = 3 and a2 + b2 = 29, find the value of ab.",
    "options": [
      "10",
      "12",
      "15",
      "18"
    ]
  },
  {
    "id": 256,
    "topic": "Algebra, Indices and Surds",
    "source": "2020 I",
    "number": 14,
    "kind": "PYQ",
    "question": "What should come in place of both x in the equation 162 = 128 x x",
    "options": [
      "12",
      "14",
      "144",
      "196"
    ]
  },
  {
    "id": 257,
    "topic": "Time and Work",
    "source": "2020 I",
    "number": 15,
    "kind": "PYQ",
    "question": "A alone can do a piece of work in 6 days and B alone in 8 days.Aand B undertook to do it for Rs. 3200.With the help of C, they completed the work in 3 days. How much is to be paid to C?",
    "options": [
      "375 rs.",
      "400 rs.",
      "600 rs.",
      "750 rs."
    ]
  },
  {
    "id": 60,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2020 I",
    "number": 16,
    "kind": "PYQ",
    "question": "Aman complete a journey in 10 hours. He travels first half of the journey at the rate of 21 km/hr and second half at the rate of 24 km/hr. Find the total journey in km.",
    "options": [
      "220km",
      "224km",
      "245km",
      "278km"
    ]
  },
  {
    "id": 258,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2020 I",
    "number": 17,
    "kind": "PYQ",
    "question": "Two trains running in opposite directions cross a man standing on the platform in 27 seconds and 17 seconds respectively and they cross each other in 23 seconds. The ratio of their speeds is?",
    "options": [
      "1:3",
      "3:2",
      "2:3",
      "None of these"
    ]
  },
  {
    "id": 61,
    "topic": "Number System and Divisibility",
    "source": "2020 I",
    "number": 18,
    "kind": "PYQ",
    "question": "The value of 0.1 0.1 0.1 0.02 0.02 0.02 0.2 0.2 0.2 0.04 0.04 0.04 × × + × × × × + × × is?",
    "options": [
      "0.0125",
      "25",
      "0.25",
      "0.125"
    ]
  },
  {
    "id": 62,
    "topic": "Mensuration",
    "source": "2020 I",
    "number": 19,
    "kind": "PYQ",
    "question": "The ratio between the perimeter and the breadth of a rectangle is 5 : 1. If the area of the rectangle is 216 sq. cm, what is the length of the rectangle?",
    "options": [
      "24",
      "18",
      "16",
      "None of these"
    ]
  },
  {
    "id": 259,
    "topic": "Algebra, Indices and Surds",
    "source": "2020 I",
    "number": 20,
    "kind": "PYQ",
    "question": "If 2 5 1 3 2 5 1 x x x = + + ,, then the value of 1 2 x x   +     is",
    "options": [
      "15",
      "10",
      "20",
      "5"
    ]
  },
  {
    "id": 63,
    "topic": "Percentage",
    "source": "2021",
    "number": 1,
    "kind": "PYQ",
    "question": "10 siblings out of which A′s pocket money 30% of total and he spends 20% of it and saves Rs. 144. What is B’s savings if he spends 50% and his pocket money is 20% of total?",
    "options": [
      "Rs. 60",
      "Rs. 50",
      "Rs. 120",
      "Rs. 80"
    ]
  },
  {
    "id": 65,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2021",
    "number": 2,
    "kind": "PYQ",
    "question": "Atrain traveled from Surat to Jaipur with speed X kmph for first half distance and with speed Y kmph in another half, then what was the average speed of the train?",
    "options": [
      "2 2 + XY X Y",
      "( ) + XY X Y",
      "2 + XY X Y",
      "2 2 + XY X Y"
    ]
  },
  {
    "id": 64,
    "topic": "Time and Work",
    "source": "2021",
    "number": 3,
    "kind": "PYQ",
    "question": "If X takes 12 days to complete a task alone and Y takes 10 daystodothesametask.Theytogetherworkfor5daysthen how much work in percent is left?",
    "options": [
      "7.3%",
      "8.33%",
      "9.5%",
      "10.36%"
    ]
  },
  {
    "id": 260,
    "topic": "Problems on Ages",
    "source": "2021",
    "number": 4,
    "kind": "PYQ",
    "question": "ApersontravelsfromAtoBwith20kmphspeedandreturns from B toAwith 30 kmph speed then average speed of this person.",
    "options": [
      "25 km/h",
      "24 km/h",
      "5 km/h",
      "None of these"
    ]
  },
  {
    "id": 66,
    "topic": "Fractions, Decimals and Simplification",
    "source": "2021",
    "number": 5,
    "kind": "PYQ",
    "question": "IfA: B = 3/4 and B : C = 7/9 thenA: B : C =?",
    "options": [
      "3 : 7 : 9",
      "3 : 4 : 9",
      "21 : 28 : 38",
      "None of these"
    ]
  },
  {
    "id": 67,
    "topic": "Simple and Compound Interest",
    "source": "2021",
    "number": 6,
    "kind": "PYQ",
    "question": "If certain sum of money becomes 7 times in 20 years, then rate of simple interest is:",
    "options": [
      "28%",
      "25%",
      "30%",
      "None of these"
    ]
  },
  {
    "id": 68,
    "topic": "Time and Work",
    "source": "2021",
    "number": 7,
    "kind": "PYQ",
    "question": "Aand B can do a work in 15 days and 10 days respectively. After working together for 2 days B left. In how many days whole work will be completed.",
    "options": [
      "12",
      "10",
      "8",
      "None of these"
    ]
  },
  {
    "id": 69,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2021",
    "number": 8,
    "kind": "PYQ",
    "question": "Afly started going at 10pm fromAto B at 45 kmph while a mosquito started going towards B at 60 kmph at 10:30pm. Both meet at mid-point ofAand B. What is the distance of meeting point fromA?",
    "options": [
      "180 km",
      "90 km",
      "80 km",
      "None of these"
    ]
  },
  {
    "id": 261,
    "topic": "Time and Work",
    "source": "2021",
    "number": 9,
    "kind": "PYQ",
    "question": "If A takes twice more time than B and thrice more than C and they complete work in three days together then find the taken by C to complete the work alone.",
    "options": [
      "4 days",
      "6 days",
      "9 days",
      "None of these"
    ]
  },
  {
    "id": 70,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2021",
    "number": 10,
    "kind": "PYQ",
    "question": "Jai traveling from Delhi to Ladakh and its distance is 375 Kms. He beats Riya (She is also traveling to Ladakh) by 50kmsor10hours.HowmuchtimeJaitaketoreachLadakh?",
    "options": [
      "75 hr",
      "80 hr",
      "60 hr",
      "None of these"
    ]
  },
  {
    "id": 71,
    "topic": "Simple and Compound Interest",
    "source": "2021",
    "number": 11,
    "kind": "PYQ",
    "question": "Some amount of money becomes 1331 in 3 years at rate of 10%, find the principal amount.",
    "options": [
      "1000",
      "1200",
      "900",
      "None of these"
    ]
  },
  {
    "id": 72,
    "topic": "Profit, Loss and Discount",
    "source": "2021",
    "number": 12,
    "kind": "PYQ",
    "question": "A man purchased an article at Rs. 12345, he sold it at 7% loss. Next time he sold the same article and get overall 12% gain.Findthepriceatwhichhesoldthearticlesecondtime.",
    "options": [
      "15712",
      "17612",
      "16172",
      "None of these"
    ]
  },
  {
    "id": 73,
    "topic": "Percentage",
    "source": "2021",
    "number": 13,
    "kind": "PYQ",
    "question": "60%ofthetotalstudentsaregirls.85%ofboysgetscholarship and 92.5% girls get scholarship. Number of students who don’t get scholarship are 525. Find half of the total students who get the scholarship.",
    "options": [
      "2250",
      "1860",
      "2500",
      "2850"
    ]
  },
  {
    "id": 74,
    "topic": "Average",
    "source": "2021",
    "number": 14,
    "kind": "PYQ",
    "question": "Average weight of a, b and c is 40, average weight of a & b is 45 and average weight of b and c is 35 then find weight of b.",
    "options": [
      "90 kg",
      "40 kg",
      "70 kg",
      "None of these"
    ]
  },
  {
    "id": 75,
    "topic": "Fractions, Decimals and Simplification",
    "source": "2021",
    "number": 15,
    "kind": "PYQ",
    "question": "If X and Y are two fractions and X is thrice of Y and multiplication of X and Y is 25/12, then Y is:",
    "options": [
      "5/6",
      "6/5",
      "5/8",
      "None of these"
    ]
  },
  {
    "id": 76,
    "topic": "Simple and Compound Interest",
    "source": "2021",
    "number": 16,
    "kind": "PYQ",
    "question": "Aperson deposits Rs. 2400, for 11 years and bank rate was 5% for 3 years 6% for 4 years, 6.5% for rest years find total SI.",
    "options": [
      "` 1650",
      "` 1600",
      "` 1560",
      "None of these"
    ]
  },
  {
    "id": 77,
    "topic": "Profit, Loss and Discount",
    "source": "2021",
    "number": 17,
    "kind": "PYQ",
    "question": "Ashopkeepergetsalossof28(4/7)%onCP,findpercentage loss on SP.",
    "options": [
      "30%",
      "200% 3",
      "40%",
      "None of these"
    ]
  },
  {
    "id": 78,
    "topic": "Time and Work",
    "source": "2021",
    "number": 18,
    "kind": "PYQ",
    "question": "IfA,BandCcandoaworkin20,30and60daysrespectively then when will a complete the work if he is supported by b and c on every third day.",
    "options": [
      "15 days",
      "18 days",
      "21 days",
      "None of these"
    ]
  },
  {
    "id": 80,
    "topic": "Profit, Loss and Discount",
    "source": "2022 II",
    "number": 31,
    "kind": "PYQ",
    "question": "A milkman makes 20% profit by selling milk mixed with water at `8 per litre. If the cost price of pure milk is `10 per litre thentheratioofmilkandwaterinthegiven mixture?",
    "options": [
      "2 : 1",
      "2 : 3",
      "3 : 4",
      "4 : 5"
    ]
  },
  {
    "id": 81,
    "topic": "Time and Work",
    "source": "2022 II",
    "number": 32,
    "kind": "PYQ",
    "question": "The ratio of efficiencies of X and Y for doing a certain work is 5 : 9. Working together, they can complete a work in 15 days. X alone will complete 2 66 % 3 of the same work in?",
    "options": [
      "23 days",
      "27 days",
      "28 days",
      "35 days"
    ]
  },
  {
    "id": 264,
    "topic": "Fractions, Decimals and Simplification",
    "source": "2022 II",
    "number": 33,
    "kind": "PYQ",
    "question": "Which of the following fractions can be written as a non-terminating decimal?",
    "options": [
      "11 250",
      "21 28",
      "7 18",
      "15 75"
    ]
  },
  {
    "id": 265,
    "topic": "Simple and Compound Interest",
    "source": "2022 II",
    "number": 34,
    "kind": "PYQ",
    "question": "What is the compound interest on a sum of `19500investedfor 2 1 5 at10%p.ainterest compound annually?",
    "options": [
      "`2560",
      "`2300",
      "`2250",
      "`2808"
    ]
  },
  {
    "id": 266,
    "topic": "Fractions, Decimals and Simplification",
    "source": "2022 II",
    "number": 35,
    "kind": "PYQ",
    "question": "Simplify 1 1 1 1 11 % of 9 % of 7 % of 6 % of 11088 9 11 7 4",
    "options": [
      "1 11 4",
      "0.5",
      "3.2",
      "7"
    ]
  },
  {
    "id": 267,
    "topic": "Algebra, Indices and Surds",
    "source": "2022 II",
    "number": 36,
    "kind": "PYQ",
    "question": "Value of the expression 2 2 2.25 1.25 2.25 1.25 − − .",
    "options": [
      "4.7",
      "5.6",
      "4.2",
      "3.5"
    ]
  },
  {
    "id": 82,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2022 II",
    "number": 37,
    "kind": "PYQ",
    "question": "Atrain 100 metre long, moving at a speed of 50 km per hour, crosses another train 120 metre long coming from the opposite direction in 6 seconds. What is the speed of the second train?",
    "options": [
      "82 kmph",
      "75 kmph",
      "79 kmph",
      "88 kmph"
    ]
  },
  {
    "id": 83,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2022 II",
    "number": 38,
    "kind": "PYQ",
    "question": "AtrainleavesMeerutat5a.m.andreaches Delhi at 9 a.m. Another train leaves Delhi at 7a.m. and reaches Meerut at 10:30 a.m. At what time do the two trains cross each other?",
    "options": [
      "2 hour 48 min",
      "4 hour 58 min",
      "2 hour 56 min",
      "3 hour 15 min 56 AFCAT"
    ]
  },
  {
    "id": 268,
    "topic": "Simple and Compound Interest",
    "source": "2022 II",
    "number": 39,
    "kind": "PYQ",
    "question": "The simple interest on a certain sum of money at the rate of 5 p.a for 8 years is `840. The rate of interest for which the same amount of interest can be received on the same sum after 5 years is",
    "options": [
      "9.5%",
      "8%",
      "7%",
      "11%"
    ]
  },
  {
    "id": 269,
    "topic": "Problems on Ages",
    "source": "2022 II",
    "number": 40,
    "kind": "PYQ",
    "question": "The average age of a man and his son is 40 years. The ratio of their ages is 11:5 respectively. What is the son’s age?",
    "options": [
      "25 years",
      "30 years",
      "27 years",
      "40 years"
    ]
  },
  {
    "id": 270,
    "topic": "Number System and Divisibility",
    "source": "2022 II",
    "number": 41,
    "kind": "PYQ",
    "question": "Which one among the following is the largest?",
    "options": [
      "3 4",
      "10 13",
      "11 14",
      "7 9"
    ]
  },
  {
    "id": 85,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2022 II",
    "number": 42,
    "kind": "PYQ",
    "question": "Outoffournumbers,theaverageofthefirst three is 16 and that of the last three is 15. If thelastnumberis21thenthefirstnumberis:",
    "options": [
      "24",
      "26",
      "28",
      "22"
    ]
  },
  {
    "id": 271,
    "topic": "Profit, Loss and Discount",
    "source": "2022 II",
    "number": 43,
    "kind": "PYQ",
    "question": "A shopkeeper buys 2 dozen bananas at `16 per dozen.After selling 18 bananas at the rate of `12 per dozen, the shopkeeper reduced the rate to `4 per dozen. find the loss percentage.",
    "options": [
      "37.5%",
      "25%",
      "25%",
      "12.5%"
    ]
  },
  {
    "id": 84,
    "topic": "Mixture and Alligation",
    "source": "2022 II",
    "number": 44,
    "kind": "PYQ",
    "question": "Acontainercontains40litresofmilk.From this container, 4 litres of milk were taken outandreplacedbywater.Thisprocesswas repeatedfurthertwotimes.Howmuchmilk is now contained by the container?",
    "options": [
      "29.16 l",
      "27 l",
      "25.54 l",
      "30.5 l"
    ]
  },
  {
    "id": 272,
    "topic": "Probability",
    "source": "2022 II",
    "number": 45,
    "kind": "PYQ",
    "question": "Two dice are thrown together. What is the probability that the sum of the numbers on the two faces is divisible by 4 or 6?",
    "options": [
      "5 9",
      "7 9",
      "5 18",
      "7 18"
    ]
  },
  {
    "id": 273,
    "topic": "Fractions, Decimals and Simplification",
    "source": "2022 II",
    "number": 46,
    "kind": "PYQ",
    "question": "The denominator of a fraction is 4 more than twice the numerator. When both the numerator and denominator are decreased by 6, then the denominator becomes 12 timesthenumerator.Determinethefraction",
    "options": [
      "5 7",
      "7 22",
      "4 15",
      "7 18"
    ]
  },
  {
    "id": 274,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2022 II",
    "number": 47,
    "kind": "PYQ",
    "question": "94 is divided into two parts in such a way that the fifth part of the first and the eighth part of the second are in the ratio 3:4. The first part is:",
    "options": [
      "50",
      "45",
      "64",
      "30"
    ]
  },
  {
    "id": 275,
    "topic": "Mensuration",
    "source": "2022 II",
    "number": 48,
    "kind": "PYQ",
    "question": "The area of a circular field is 13.86 hectares. Find the cost of fencing it at the rate of `4.40 per metre",
    "options": [
      "5066",
      "5168",
      "5808",
      "6208"
    ]
  },
  {
    "id": 86,
    "topic": "Time and Work",
    "source": "2022 II",
    "number": 49,
    "kind": "PYQ",
    "question": "1 lakh books can be printed by machine P in8hours,onelakhbooksbymachineQin 10hours,andonelakhbooksbymachineR in 12 hours.The machines begin operating at 9A.M in the morning. Machine Pcloses at11A.Minthemorning,andtheothertwo machinesfinishtheirwork.Whattimewill thework(print1lakhbooks)becompleted approximately?",
    "options": [
      "2 P.M",
      "4 P.M",
      "5 P.M",
      "1 P.M"
    ]
  },
  {
    "id": 87,
    "topic": "Clocks",
    "source": "2022 II",
    "number": 50,
    "kind": "PYQ",
    "question": "At what time between 3 o’clock and 4 o’clock, both the hands of a clock will coincide with each other?",
    "options": [
      "3hour 1 min 5",
      "3 hour 4 16 min 11",
      "3 hour 15 min",
      "None of the above"
    ]
  },
  {
    "id": 88,
    "topic": "Percentage",
    "source": "2023 II",
    "number": 31,
    "kind": "PYQ",
    "question": "A container contains 20 litres mixture in which there is 10% sulphuric acid. How muchsulphuricacidistobeaddedtomake thesolutiontocontain20%sulphuricacid?",
    "options": [
      "2 liter",
      "1 liter",
      "3.5 liter",
      "2.5 liter"
    ]
  },
  {
    "id": 89,
    "topic": "Mensuration",
    "source": "2023 II",
    "number": 32,
    "kind": "PYQ",
    "question": "The area of the circular base of the tent house is 462 m2, and its height is 7 3 m. Thenfindthearea(inm2)ofclothrequired to cover the curved surface area of the conical tent.",
    "options": [
      "462 3",
      "308 3",
      "334 3",
      "306"
    ]
  },
  {
    "id": 276,
    "topic": "Profit, Loss and Discount",
    "source": "2023 II",
    "number": 33,
    "kind": "PYQ",
    "question": "A man purchases two chairs for ` 4320. By selling one chair at a profit of 20% and the other at a loss of 12% he neither gains nor losses in the whole transaction. Find the cost price of each fan.",
    "options": [
      "` 2650 & ` 1670",
      "` 1620 & ` 2700",
      "` 1780 & ` 2540",
      "` 1870 & ` 2450"
    ]
  },
  {
    "id": 90,
    "topic": "Simple and Compound Interest",
    "source": "2023 II",
    "number": 34,
    "kind": "PYQ",
    "question": "A sum becomes 7 times in 6 years at compound interest. In how many years the same sum will become 10 times?",
    "options": [
      "6",
      "10",
      "9",
      "7"
    ]
  },
  {
    "id": 91,
    "topic": "Percentage",
    "source": "2023 II",
    "number": 35,
    "kind": "PYQ",
    "question": "If the difference between C.I. and S.I. for 2 years at 10% per annum equals 50.What is the sum of money?",
    "options": [
      "` 2000",
      "` 1000",
      "` 2000",
      "` 5000"
    ]
  },
  {
    "id": 92,
    "topic": "Algebra, Indices and Surds",
    "source": "2023 II",
    "number": 36,
    "kind": "PYQ",
    "question": "64(2n – 1) = (1024)3, then the value of n is:",
    "options": [
      "6",
      "5",
      "3",
      "7"
    ]
  },
  {
    "id": 277,
    "topic": "Probability",
    "source": "2023 II",
    "number": 37,
    "kind": "PYQ",
    "question": "Twocardsaredrawnatrandomfromapack of52cards.Theprobabilitythateitherboth are Red or both are King is",
    "options": [
      "430 1343",
      "335 1426",
      "360 1456",
      "330 1326"
    ]
  },
  {
    "id": 278,
    "topic": "Time and Work",
    "source": "2023 II",
    "number": 38,
    "kind": "PYQ",
    "question": "Pand Q can do a piece of work in 15 days, while Q and R can do the same in 12 days and R and P in 10 days. They all work together till 6th day, then P and R leave. How many more days will it be required for B to finish the remaining work?",
    "options": [
      "18 days",
      "10 days",
      "15 days",
      "25 days"
    ]
  },
  {
    "id": 279,
    "topic": "Percentage",
    "source": "2023 II",
    "number": 39,
    "kind": "PYQ",
    "question": "Astudentscores30%ofmarksandfailsby 50 marks in the examination and another student scores 50% and scores 30 more marks. Find the maximum marks for the examination.",
    "options": [
      "300",
      "500",
      "200",
      "400 34 AFCAT"
    ]
  },
  {
    "id": 280,
    "topic": "Number System and Divisibility",
    "source": "2023 II",
    "number": 40,
    "kind": "PYQ",
    "question": "The angle in your wristwatch at 9 hours, 44 minutes will be",
    "options": [
      "24°",
      "25°",
      "29°",
      "28°"
    ]
  },
  {
    "id": 281,
    "topic": "Profit, Loss and Discount",
    "source": "2023 II",
    "number": 41,
    "kind": "PYQ",
    "question": "Asold something to B for 360 rupees with a 40% loss. B spent 90 rupees repairing it and selling C at the rate at whichAwould havegained29%.Findtheprofitearnedby B.",
    "options": [
      "156 rupees",
      "256 rupees",
      "354 rupees",
      "324 rupees"
    ]
  },
  {
    "id": 282,
    "topic": "Profit, Loss and Discount",
    "source": "2023 II",
    "number": 42,
    "kind": "PYQ",
    "question": "The diameter of a pizza is 14 cm; it will cost 280 rupees, and the diameter of other pizzas is 28 cm; it will cost 860 rupees. If thesizeofthepizzaisdirectlyproportional to the price, then find a discount on the second pizza.",
    "options": [
      "156 rupees",
      "256 rupees",
      "354 rupees",
      "324 rupees"
    ]
  },
  {
    "id": 283,
    "topic": "Profit, Loss and Discount",
    "source": "2023 II",
    "number": 43,
    "kind": "PYQ",
    "question": "SubhmansoldanarticletoRinkufor ` 616 atalossof20%Rinkuspentasumof` 180 onitstransportationandsoldittoKishanat apricewhichwouldhavegivenSubhaman a profit of 28.56%.The percentage of gain for Rinku is:",
    "options": [
      "4.36%",
      "6.2%",
      "3.47%",
      "4.04%"
    ]
  },
  {
    "id": 284,
    "topic": "Mensuration",
    "source": "2023 II",
    "number": 44,
    "kind": "PYQ",
    "question": "Thediagonalofasquareisequaltotheside of an equilateral triangle. If the area of the square is 22 3 sq. cm. What is the area (in cm2) of the equilateral triangle?",
    "options": [
      "55 2",
      "23 3",
      "53",
      "33"
    ]
  },
  {
    "id": 285,
    "topic": "Percentage",
    "source": "2023 II",
    "number": 45,
    "kind": "PYQ",
    "question": "If 3 3 2197 2744 3 + = x% of 50 then x = ?",
    "options": [
      "20",
      "18",
      "22",
      "24"
    ]
  },
  {
    "id": 286,
    "topic": "Percentage",
    "source": "2023 II",
    "number": 46,
    "kind": "PYQ",
    "question": "A person goes from home to the office at 80%ofhisusualspeed.Aftera2-hourrest, hereturnswiththeusualspeed.Ifhecovers 2000 km of distance during the whole journey, it takes 52 hours to complete it. Find the speed at which he goes to the office.",
    "options": [
      "10 m/s",
      "11 m/s",
      "12 m/s",
      "13 m/s"
    ]
  },
  {
    "id": 287,
    "topic": "Profit, Loss and Discount",
    "source": "2023 II",
    "number": 47,
    "kind": "PYQ",
    "question": "A man bought a horse and a carriage for ` 30,000. He sold the horse at a profit of 20% and the carriage at a loss of 10%. Finallyhegains2%onthewhole.Thecost of the horse is",
    "options": [
      "` 9,000",
      "` 10,000",
      "` 12,000",
      "` 15,000"
    ]
  },
  {
    "id": 288,
    "topic": "HCF and LCM",
    "source": "2023 II",
    "number": 48,
    "kind": "PYQ",
    "question": "The HCF of two numbers is one-twentieth of their LCM. If one of the numbers is 96 andthedifferenceoftheLCMandtheHCF is 456, then what is the other number?",
    "options": [
      "48",
      "120",
      "144",
      "72"
    ]
  },
  {
    "id": 93,
    "topic": "Problems on Ages",
    "source": "2023 II",
    "number": 49,
    "kind": "PYQ",
    "question": "Average age of 12 students of a school is 23 years. The average age of students and their mathematics and science teacher is 35 years. If the age of science teacher is 15 years more than the age of mathematics teacher,thenwhatistheageofmathematics teacher?",
    "options": [
      "98.5 years",
      "101.5 years",
      "100 years",
      "99.5 years"
    ]
  },
  {
    "id": 94,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2023 II",
    "number": 50,
    "kind": "PYQ",
    "question": "49000isdividedamongA,BandCinsuch a way that the share of A is the sum of B and 2 5 of B’s share, and the share of B is 3 7 of the total share of A and C. What is the share of C?",
    "options": [
      "` 21000",
      "` 20000",
      "` 13720",
      "` 14700"
    ]
  },
  {
    "id": 289,
    "topic": "Mensuration",
    "source": "2024 II",
    "number": 31,
    "kind": "PYQ",
    "question": "If the square of the sum of two numbers is 90 and square of their difference of is 46, what is the product of the two numbers?",
    "options": [
      "11",
      "22",
      "30",
      "32"
    ]
  },
  {
    "id": 290,
    "topic": "Simple and Compound Interest",
    "source": "2024 II",
    "number": 32,
    "kind": "PYQ",
    "question": "At what rate of compound interest per annumwillasumof`1200become`1348.32 in 2 years?",
    "options": [
      "5%",
      "6%",
      "7.8%",
      "8.5% 14 AFCAT"
    ]
  },
  {
    "id": 291,
    "topic": "Profit, Loss and Discount",
    "source": "2024 II",
    "number": 33,
    "kind": "PYQ",
    "question": "If someone makes a profit of 30% by selling an article, then what would be the profitpercent,ifitwillbecalculatedonthe selling price instead of cost price?",
    "options": [
      "21.8%",
      "20%",
      "25%",
      "23.07%"
    ]
  },
  {
    "id": 95,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2024 II",
    "number": 34,
    "kind": "PYQ",
    "question": "A train covers a certain distance in 45 minutes.Ifitsspeedisreducedby5km/hr, it takes 3 minutes more to cover the same distance. The distance (in km ) is:",
    "options": [
      "50",
      "70",
      "60",
      "80"
    ]
  },
  {
    "id": 292,
    "topic": "Ratio, Proportion and Partnership",
    "source": "2024 II",
    "number": 35,
    "kind": "PYQ",
    "question": "If a : b = 3 : 5 and b : c = 7 : 8, then 2a : 3b : 7c is equal to ?",
    "options": [
      "42 : 105 : 320",
      "15 : 21 : 35",
      "6 : 15 : 40",
      "30 : 21 : 350"
    ]
  },
  {
    "id": 96,
    "topic": "Mensuration",
    "source": "2024 II",
    "number": 36,
    "kind": "PYQ",
    "question": "There are 4 semi-circular gardens on each sideofasquare-shapedpondwitheachside 21 m. The cost of fencing the entire plot at the rate of `12.50 per meter is",
    "options": [
      "`1650",
      "`1750",
      "`1800",
      "`1900"
    ]
  },
  {
    "id": 293,
    "topic": "Problems on Ages",
    "source": "2024 II",
    "number": 37,
    "kind": "PYQ",
    "question": "The average age of five persons is 28 yrs. If one of them is excluded the average decreasesby2yrs.Theageoftheexcluded person in yrs is:",
    "options": [
      "34",
      "28",
      "35",
      "36"
    ]
  },
  {
    "id": 294,
    "topic": "Profit, Loss and Discount",
    "source": "2024 II",
    "number": 38,
    "kind": "PYQ",
    "question": "Two kinds of daal at `18 and `24.8 per kg are mixed. In what ratio should they be mixed such that by selling at `30 per kg, a profit percentage of 50% is realized?",
    "options": [
      "12 : 5",
      "12 : 7",
      "4 : 7",
      "3 : 7"
    ]
  },
  {
    "id": 295,
    "topic": "Profit, Loss and Discount",
    "source": "2024 II",
    "number": 39,
    "kind": "PYQ",
    "question": "A shopkeeper bought 80 kg of rice at a discount of 10%, besides 1 kg rice was offeredfreetohimonthepurchaseofevery 20kgrice.Ifhesells thericeatthemarked price, his profit percentage will be",
    "options": [
      "2 16 % 3",
      "15.25%",
      "1 8 % 3",
      "12%"
    ]
  },
  {
    "id": 296,
    "topic": "Simple and Compound Interest",
    "source": "2024 II",
    "number": 40,
    "kind": "PYQ",
    "question": "The compound Interest on `8000 in 1 year at 4% per annum the interest being compounded half yearly is:",
    "options": [
      "`752.45",
      "`632.65",
      "`323.20",
      "`783.45"
    ]
  },
  {
    "id": 97,
    "topic": "Simple and Compound Interest",
    "source": "2024 II",
    "number": 41,
    "kind": "PYQ",
    "question": "Two equal amounts were borrowed at 5% and 4% simple interest. The total interest after years amounted to `405. What was the total amount borrowed ?",
    "options": [
      "`1075",
      "`1100",
      "`1125",
      "`1150"
    ]
  },
  {
    "id": 297,
    "topic": "Number System and Divisibility",
    "source": "2024 II",
    "number": 42,
    "kind": "PYQ",
    "question": "Find the smallest 5-digit number divisible by 243.",
    "options": [
      "10345",
      "11450",
      "10106",
      "10206"
    ]
  },
  {
    "id": 298,
    "topic": "Percentage",
    "source": "2024 II",
    "number": 43,
    "kind": "PYQ",
    "question": "Ifthepriceofthecookinggasrisesby15%, by what percent should a family reduce its consumptionsoasnottoexceedthebudget on cooking gas?",
    "options": [
      "1 12 % 23",
      "1 13 % 23",
      "1 14 % 23",
      "None of these"
    ]
  },
  {
    "id": 98,
    "topic": "Time and Work",
    "source": "2024 II",
    "number": 44,
    "kind": "PYQ",
    "question": "A is 50% more efficient as B. In one day, C can do half of the work done byAand B together. If C alone can do the work in 40 days, thenA, B, and C together can do the work in how many days?",
    "options": [
      "44 days 3",
      "43 days 3",
      "40 days 3",
      "50 days 3"
    ]
  },
  {
    "id": 299,
    "topic": "Simple and Compound Interest",
    "source": "2024 II",
    "number": 45,
    "kind": "PYQ",
    "question": "A sum of `8,400 is divided between Anuj and Brijesh such that Anuj's share at the end of 2 years is equal to Brijesh’s share atthe end of 2 2 3 years at15% p.a., interest compounded 8 - monthly. What is Aunj’s share (in `) in the given sum?",
    "options": [
      "4,400",
      "4,700",
      "5,600",
      "6000"
    ]
  },
  {
    "id": 300,
    "topic": "Probability",
    "source": "2024 II",
    "number": 46,
    "kind": "PYQ",
    "question": "In a bag, there are 12 apples. Out of those 4 are rotten. If two apples are taken out at random from the bag, what is the probabilitytogetexactlytworottenapples?",
    "options": [
      "2 15",
      "1 11",
      "1 15",
      "5 12"
    ]
  },
  {
    "id": 99,
    "topic": "Percentage",
    "source": "2024 II",
    "number": 47,
    "kind": "PYQ",
    "question": "When the price of an item was reduced by 20%, its sales increased by x%. If there is an increase of 25% in the receipt of the revenue, then the value of x is :",
    "options": [
      "56.25%",
      "53.84%",
      "61.5%",
      "55.75%"
    ]
  },
  {
    "id": 100,
    "topic": "Time and Work",
    "source": "2024 II",
    "number": 48,
    "kind": "PYQ",
    "question": "A can finish the work in 25 days while B can finish the work in 16 days. If A started the work alone and B joined him after 5 days. Find outthetotaltimetaken to finish the work.",
    "options": [
      "10 days",
      "13 days",
      "15 days",
      "17 days"
    ]
  },
  {
    "id": 101,
    "topic": "Mensuration",
    "source": "2024 II",
    "number": 49,
    "kind": "PYQ",
    "question": "Acow is tied by a rope of 42 feet length. If itgrazes154sqfeetperdaythenhowmuch days it will take to grave the area fully?",
    "options": [
      "27 Days",
      "32 Days",
      "36 Days",
      "40 Days"
    ]
  },
  {
    "id": 301,
    "topic": "Profit, Loss and Discount",
    "source": "2024 II",
    "number": 50,
    "kind": "PYQ",
    "question": "Aretailerpurchasesamachineatadiscount of 10% and sells it for `5940 at a profit of 10%. The amount of discount received by the retailer from the wholesaler was",
    "options": [
      "`500",
      "`600",
      "`5500",
      "`650"
    ]
  },
  {
    "id": 102,
    "topic": "Simple and Compound Interest",
    "source": "2025 II Shift 1",
    "number": 56,
    "kind": "PYQ",
    "question": "If the simple interest (SI) on a sum of money for 2 years at a rate of 5% per annum is `6000, what will be the compound interest (CI) on the same sum, at the same rate and time?",
    "options": [
      "`6150",
      "`6000",
      "`5250",
      "`3150"
    ]
  },
  {
    "id": 103,
    "topic": "Number System and Divisibility",
    "source": "2025 II Shift 1",
    "number": 57,
    "kind": "PYQ",
    "question": "1234567891011121314151617181920 divided by 16 then remainder is?",
    "options": [
      "4",
      "2",
      "6",
      "0"
    ]
  },
  {
    "id": 302,
    "topic": "Probability",
    "source": "2025 II Shift 1",
    "number": 58,
    "kind": "PYQ",
    "question": "In a box 3 yellow balls,5redballs,4green balls are there. If 3 balls are taken out randomly then what is the probability of getting 2 green balls?",
    "options": [
      "4 15",
      "12 55",
      "8 15",
      "2 7 4 AFCAT"
    ]
  },
  {
    "id": 303,
    "topic": "Mensuration",
    "source": "2025 II Shift 1",
    "number": 59,
    "kind": "PYQ",
    "question": "The area of the floor of a rectangular hall of length 40 m is 960 m². Carpets of size 6 m × 4 m are available. Then, how many carpets are required to cover the hall?",
    "options": [
      "20",
      "30",
      "40",
      "45"
    ]
  },
  {
    "id": 104,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2025 II Shift 1",
    "number": 60,
    "kind": "PYQ",
    "question": "Apersontravelsacertaindistanceat3km/ hrandreaches15minuteslate.Ifhetravels at 4 km/hr, he reaches 15 minutes earlier. The distance he has to travel is",
    "options": [
      "4.5 km",
      "6 km",
      "7.2 km",
      "12 km"
    ]
  },
  {
    "id": 105,
    "topic": "Mensuration",
    "source": "2025 II Shift 1",
    "number": 61,
    "kind": "PYQ",
    "question": "A rectangular sheet has a length of 30 cm andabreadthof15cm.Amarginof2.5cm from the length side and 1.5 cm from the breadth side is cut out on all sides. What percentage of the original area is left for writing?",
    "options": [
      "66.66%",
      "50%",
      "80%",
      "75%"
    ]
  },
  {
    "id": 106,
    "topic": "Percentage",
    "source": "2025 II Shift 1",
    "number": 62,
    "kind": "PYQ",
    "question": "Ram and Shyam weight ratio is 6 : 5. After 2 months Ram’s weight increases by 20% and overall average weight increase by 15%. By what percentage is Shyam’s weight increased?",
    "options": [
      "12%",
      "9%",
      "10%",
      "15%"
    ]
  },
  {
    "id": 107,
    "topic": "Mixture and Alligation",
    "source": "2025 II Shift 1",
    "number": 63,
    "kind": "PYQ",
    "question": "2 mixtures of milk and water are given. Oneis8litrehas2litrewaterwhileanother mixture is 14 litre with ratio of milk and water 6 : 1.After mixing both find ratio of water to milk in a new mixture.",
    "options": [
      "2 : 9",
      "2 : 7",
      "5 : 7",
      "7 : 5"
    ]
  },
  {
    "id": 108,
    "topic": "Profit, Loss and Discount",
    "source": "2025 II Shift 1",
    "number": 64,
    "kind": "PYQ",
    "question": "Pcalculateshisprofit%oncostpricewhile Q calculates his profit % on the selling price.They find that the difference in their profits is `600. If the selling price of both the men are the same, Q gets 50% profit and P gets 40% profit. Find their selling price.",
    "options": [
      "`3600",
      "`2500",
      "`2000",
      "`2800"
    ]
  },
  {
    "id": 109,
    "topic": "Problems on Ages",
    "source": "2025 II Shift 1",
    "number": 65,
    "kind": "PYQ",
    "question": "8 years ago a family of 5 members had an average age of 25 years. Since then, two children have been born with an age differenceof4years.Currently,theaverage age of the family remains the same. What is the age of the youngest child?",
    "options": [
      "6 years",
      "3 years",
      "2 years",
      "5 years"
    ]
  },
  {
    "id": 110,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2025 II Shift 1",
    "number": 66,
    "kind": "PYQ",
    "question": "Atrucktravellingat70kilometresperhour uses 30% more diesel to travel a certain distance than it does when it travels at the speed of 50 kilometres per hour. If the truck can travel 19.5 kilometres on a litre of diesel at 50 kilometres per hour, then how far can the truck travel on 10 litres of dieselataspeedof70kilometresperhour?",
    "options": [
      "150 km",
      "200 km",
      "250 km",
      "300 km"
    ]
  },
  {
    "id": 111,
    "topic": "Clocks",
    "source": "2025 II Shift 1",
    "number": 67,
    "kind": "PYQ",
    "question": "At what time between 2 and 3 o’clock will the minute hand be exactly 1 minute space ahead of the hour hand?",
    "options": [
      "2:12",
      "2:15",
      "2:13",
      "2:14"
    ]
  },
  {
    "id": 112,
    "topic": "Profit, Loss and Discount",
    "source": "2025 II Shift 1",
    "number": 68,
    "kind": "PYQ",
    "question": "Suppose, C1, C2, C3, C4, and C5 are five companies. The profits made by C1, C2 and C3 are in the ratio 9 : 10 : 8 while the profits made by C2, C4 and C5 are in the ratio 18 : 19 : 20. If C5 has made a profit of `19 crore more than C1, then the total profit (in `.) made by all five companies is",
    "options": [
      "441 cr",
      "444 cr",
      "438 cr",
      "435 cr"
    ]
  },
  {
    "id": 113,
    "topic": "Problems on Ages",
    "source": "2025 II Shift 1",
    "number": 69,
    "kind": "PYQ",
    "question": "15 years ago the average age of a family of 4 members was 40 years, and during 15 years 2 children born but the average age remain same. If the older child is 8 years older than younger one then find the ratio of ages of both child.",
    "options": [
      "7:3",
      "8:5",
      "5:3",
      "3:2"
    ]
  },
  {
    "id": 304,
    "topic": "Profit, Loss and Discount",
    "source": "2025 II Shift 1",
    "number": 70,
    "kind": "PYQ",
    "question": "Rakesh and Ramesh both sell an article at the same selling price. Ramesh calculates profit on cost price i.e., 25% while Rakesh calculates profit on selling price i.e., 25%. Ifthedifferenceintheirprofitis`100.Find the selling price?",
    "options": [
      "` 3000",
      "` 2000",
      "` 4000",
      "` 1000"
    ]
  },
  {
    "id": 305,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "2025 II Shift 1",
    "number": 71,
    "kind": "PYQ",
    "question": "A person read 18 books in 2 3 days. How many books he can read in 1 4 days?",
    "options": [
      "5",
      "4",
      "27 4",
      "15 7"
    ]
  },
  {
    "id": 306,
    "topic": "Boats and Streams",
    "source": "2025 II Shift 1",
    "number": 72,
    "kind": "PYQ",
    "question": "A boat goes 140 km upstream in 7 hours and a distance of 210 km downstream in 7 hours. Find the speed of the boat in still water.",
    "options": [
      "30 km/h",
      "25 km/h",
      "20 km/h",
      "24 km/h"
    ]
  },
  {
    "id": 307,
    "topic": "Mensuration",
    "source": "2025 II Shift 1",
    "number": 73,
    "kind": "PYQ",
    "question": "A circle of radius 21 cm is converted into a rectangle. If the length and breadth are in theratio6:5,findtheareaoftherectangle.",
    "options": [
      "1124 cm2",
      "1056 cm2",
      "1024 cm2",
      "1080 cm2"
    ]
  },
  {
    "id": 308,
    "topic": "Percentage",
    "source": "2025 II Shift 1",
    "number": 74,
    "kind": "PYQ",
    "question": "Whatwillbethevalueofxinthefollowing? 3 1225 343 ÷ × 45% of 760 = x × 66.67% of 45",
    "options": [
      "48",
      "50",
      "57",
      "64"
    ]
  },
  {
    "id": 309,
    "topic": "Time and Work",
    "source": "2025 II Shift 1",
    "number": 75,
    "kind": "PYQ",
    "question": "A and B undertook a work for ` 4000. A alone can do that work in 20 days and B alone can do the same work in 30 days. If they work together, then what will be the difference in the amount they receive?",
    "options": [
      "` 800",
      "` 1050",
      "` 900",
      "` 880"
    ]
  },
  {
    "id": 114,
    "topic": "Ratio, Proportion and Partnership",
    "source": "Practice Set 1",
    "number": 26,
    "kind": "Practice",
    "question": "465 coinsconsists of1 rupee, 50 paiseand 25 paise coins. Theirvaluesareintheratio5:3:1.Thenumberofeachtype of coins respectively is",
    "options": [
      "155,186,124",
      "154,187,124",
      "154,185,126",
      "150,140,175"
    ]
  },
  {
    "id": 115,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 1",
    "number": 27,
    "kind": "Practice",
    "question": "A car covers four successive 6 km stretches at speeds of 25kmph, 50kmph,75kmph and150kmph respectively.Its average speed over this distance is",
    "options": [
      "25kmph",
      "50kmph",
      "75kmph",
      "150kmph"
    ]
  },
  {
    "id": 116,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 1",
    "number": 28,
    "kind": "Practice",
    "question": "Kabirbuysanarticlewith25%discountonitsmarkedprice. Hemakes aprofit of10%bysellingit at `660.Themarked priceis",
    "options": [
      "`600",
      "`685",
      "`700",
      "`800"
    ]
  },
  {
    "id": 117,
    "topic": "Percentage",
    "source": "Practice Set 1",
    "number": 29,
    "kind": "Practice",
    "question": "In a class of 250 students, 75.8% took French and 49.4% tookLatin.HowmanystudentstookbothFrenchandLatin?",
    "options": [
      "189.0",
      "123.0",
      "63.0",
      "90.0"
    ]
  },
  {
    "id": 310,
    "topic": "Time and Work",
    "source": "Practice Set 1",
    "number": 30,
    "kind": "Practice",
    "question": "Ais3 timesmoreefficientthan B.Hence, hetakes 60days less in painting a room. In how many days, work will be completed, ifAand Bboth work together ?",
    "options": [
      "30 days",
      "45 days",
      "1 22 days 2",
      "1 17 days 2"
    ]
  },
  {
    "id": 118,
    "topic": "Problems on Ages",
    "source": "Practice Set 1",
    "number": 31,
    "kind": "Practice",
    "question": "Inafamily, acouplehasa son anddaughter.Theageofthe father is threetimes that ofhis daughter andtheageofthe son ishalfofhis mother.Thewifeis nineyears younger to her husband and the brother is seven years older than his sister. What is the age ofthe mother ?",
    "options": [
      "40 years",
      "45 years",
      "50 years",
      "60 years"
    ]
  },
  {
    "id": 119,
    "topic": "Ratio, Proportion and Partnership",
    "source": "Practice Set 1",
    "number": 32,
    "kind": "Practice",
    "question": "ThemonthlyincomeofKomal andAsha arein the ratioof 4:3.Theirmonthlyexpensesareintheratioof3:2.However, both save ` 600 per month. What is their total monthly income?",
    "options": [
      "`8,400",
      "`5,600",
      "`4,200",
      "`2,800"
    ]
  },
  {
    "id": 120,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 1",
    "number": 33,
    "kind": "Practice",
    "question": "Aworker reacheshisfactory3minuteslateifhisspeedfrom his housetothefactoryis 5km/hr Ifhewalks ata speed of 6 km/hr, then he reaches the factory 7 minutes early. The distance of the factoryfrom his house is",
    "options": [
      "4km",
      "5km",
      "6km",
      "7km Practice Set - 1"
    ]
  },
  {
    "id": 311,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 1",
    "number": 34,
    "kind": "Practice",
    "question": "One local and another express train were proceeding in the same direction on parallel tracks at 29 km/hour and 65 km/hour respectively. The driver of the former noticed that it took exactly16secondsfor thefaster train to passby him. What is the length ofthefaster train ?",
    "options": [
      "60m",
      "120m",
      "160m",
      "240m"
    ]
  },
  {
    "id": 121,
    "topic": "Mensuration",
    "source": "Practice Set 1",
    "number": 35,
    "kind": "Practice",
    "question": "Agardener increased theareaofhis rectangular garden by increasing its length by 40% and decreasing its width by 20%. Theareaofthenewgarden",
    "options": [
      "has increased by20%.",
      "has increased by12%.",
      "has increased by8%.",
      "is exactlythesameas the old area."
    ]
  },
  {
    "id": 122,
    "topic": "Percentage",
    "source": "Practice Set 1",
    "number": 36,
    "kind": "Practice",
    "question": "TherearetwocandidatesBhikuandMhatreforanelection. Bhiku gets 65 % of the total valid votes. If the total votes were6,000, whatisthenumber ofvalidvotesthat theother candidate Mhatre gets if 25 % of the total votes were declared invalid ?",
    "options": [
      "1575",
      "1625",
      "1675",
      "1525"
    ]
  },
  {
    "id": 123,
    "topic": "Simple and Compound Interest",
    "source": "Practice Set 1",
    "number": 37,
    "kind": "Practice",
    "question": "Asumof`5,000lent onsimpleinterestamounts to `5,700 in two years. If the rate of interest is increased by four percentage,then whatwouldthesumamounttoin thesame period ?",
    "options": [
      "`5,980",
      "`6,100",
      "`5,900",
      "`6,300"
    ]
  },
  {
    "id": 124,
    "topic": "Percentage",
    "source": "Practice Set 1",
    "number": 38,
    "kind": "Practice",
    "question": "Mira’s expenditure and savings are in the ratio 3 : 2. Her income increases by 10%. Her expenditure also increases by12%. Byhowmuch % doher savings increase ?",
    "options": [
      "7%",
      "9%",
      "10%",
      "13%"
    ]
  },
  {
    "id": 125,
    "topic": "Simple and Compound Interest",
    "source": "Practice Set 1",
    "number": 39,
    "kind": "Practice",
    "question": "The difference between the simple interest and the compoundinterestcompoundedannuallyattherateof12% perannum on Rs5000for twoyearswillbe:",
    "options": [
      "`47.50",
      "`63",
      "`45",
      "`72"
    ]
  },
  {
    "id": 126,
    "topic": "Pipes and Cisterns",
    "source": "Practice Set 1",
    "number": 40,
    "kind": "Practice",
    "question": "A pipe can fill a cistern in 6 hours. Due to a leak in its bottom,itisfilledin7hours.Whenthecisternisfull,in how much timewill it beemptied bytheleak ?",
    "options": [
      "42hours",
      "40hours",
      "43hours",
      "45hours"
    ]
  },
  {
    "id": 127,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 1",
    "number": 41,
    "kind": "Practice",
    "question": "A man in a train notices that he can count 21 telephone postsinoneminute.Iftheyareknowntobe50metresapart, then at what speed isthetrain travelling ?",
    "options": [
      "45km/h",
      "60km/h",
      "63km/h",
      "65km/h"
    ]
  },
  {
    "id": 128,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 1",
    "number": 42,
    "kind": "Practice",
    "question": "AandBruna5kmraceonaroundcourseof400m. Iftheir speeds bein theratio5 : 4, howoften does thewinner pass the other?",
    "options": [
      "1 4 2 times",
      "3 2 4 times",
      "1 3 2 times",
      "1 2 2 times"
    ]
  },
  {
    "id": 129,
    "topic": "Fractions, Decimals and Simplification",
    "source": "Practice Set 1",
    "number": 43,
    "kind": "Practice",
    "question": "Whichofthefollowingpairoffractionsaddsuptoanumber greaterthan 5?",
    "options": [
      "6 11 , 5 13",
      "3 8 , 4 11",
      "5 11 , 3 7",
      "4 3 , 3 5"
    ]
  },
  {
    "id": 130,
    "topic": "Fractions, Decimals and Simplification",
    "source": "Practice Set 1",
    "number": 44,
    "kind": "Practice",
    "question": "If the fractions 7 5 , 11 8 , 3 2 , 13 9 are arranged in ascending order, then thecorrect sequence is :",
    "options": [
      "7 5 , 11 8 , 3 2 , 13 9",
      "11 8 , 7 5 , 13 9 , 3 2",
      "13 9 , 7 5 , 11 8 , 3 2",
      "13 9 , 3 2 , 11 8 , 7 5"
    ]
  },
  {
    "id": 131,
    "topic": "Pipes and Cisterns",
    "source": "Practice Set 1",
    "number": 45,
    "kind": "Practice",
    "question": "Acistern hasthreepipes,A, BandC.ThepipesAandBcan fillitin4and5hoursrespectivelyandpipeCcanemptyitin 2 hours. If the pipes are opened in an order at 1, 2 and 3 A.M., when will thecistern beempty?",
    "options": [
      "3P.M.",
      "7P.M.",
      "4P.M.",
      "5P.M."
    ]
  },
  {
    "id": 312,
    "topic": "Algebra, Indices and Surds",
    "source": "Practice Set 2",
    "number": 26,
    "kind": "Practice",
    "question": "Divide50 intotwopartssothatthesum oftheir reciprocals is1/12.",
    "options": [
      "28,22",
      "35,15",
      "20,30",
      "24,36"
    ]
  },
  {
    "id": 313,
    "topic": "Percentage",
    "source": "Practice Set 2",
    "number": 27,
    "kind": "Practice",
    "question": "Rakesh got 273 marks in an examination and scored 5% more than the pass %. If Lokesh got 312 marks, then by what % abovethepass mark did he pass theexamination?",
    "options": [
      "20%",
      "27%",
      "25%",
      "15%"
    ]
  },
  {
    "id": 314,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 2",
    "number": 28,
    "kind": "Practice",
    "question": "Aman sold anarticleat a lossof 20%.Ifhesells thearticle for `12more, hewouldhavegained10%. Thecostpriceof thearticleis",
    "options": [
      "`60",
      "`40",
      "`30",
      "`22"
    ]
  },
  {
    "id": 315,
    "topic": "Fractions, Decimals and Simplification",
    "source": "Practice Set 2",
    "number": 29,
    "kind": "Practice",
    "question": "Whatistheleastfractionwhich,whenaddedtoorsubtracted from 29 15 12 16 + ,willmaketheresult awholenumber?",
    "options": [
      "38 21",
      "38 31",
      "48 31",
      "48 17"
    ]
  },
  {
    "id": 316,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 2",
    "number": 30,
    "kind": "Practice",
    "question": "Among the goods purchased by a trader, two-fifth were soldat20%loss, andthereamaining weresoldat a profit.If onthewhole10%profitismade, whatper centofprofitdid thetrader makeon theremaining goods?",
    "options": [
      "15%",
      "20%",
      "30%",
      "40%"
    ]
  },
  {
    "id": 317,
    "topic": "Simple and Compound Interest",
    "source": "Practice Set 2",
    "number": 31,
    "kind": "Practice",
    "question": "Twoequal sumsofmoneywereinvested,oneat4%andthe other at 4.5%. At the end of 7 years, the simple interest receivedfrom thelatter exceeded tothatreceivedfromthe formerby`31.50. Each sumwas:",
    "options": [
      "`1,200",
      "`600",
      "`750",
      "`900"
    ]
  },
  {
    "id": 318,
    "topic": "Ratio, Proportion and Partnership",
    "source": "Practice Set 2",
    "number": 32,
    "kind": "Practice",
    "question": "ThreebrothersA,BandCdividedasumamongthemselves and their mother in theratio3 : 3 : 3 :4. Iftheir mother got ` 5,000 morethan each son, howmuch amount did all the three brothers get ?",
    "options": [
      "`15,000",
      "`65,000",
      "`30,000",
      "`45,000"
    ]
  },
  {
    "id": 319,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 2",
    "number": 33,
    "kind": "Practice",
    "question": "A train 100 metres long meets a man going in opposite Directionsat 5 km/hr and passeshimin 1 7 5 seconds. What is thespeed ofthe train in km/hr ?",
    "options": [
      "45km/hr",
      "60km/hr",
      "55km/hr",
      "50km/hr"
    ]
  },
  {
    "id": 320,
    "topic": "Algebra, Indices and Surds",
    "source": "Practice Set 2",
    "number": 34,
    "kind": "Practice",
    "question": "Ifx+ y> 5and x–y> 3, then which ofthefollowinggives all possible values of x ?",
    "options": [
      "x>3",
      "x>4",
      "x>5",
      "x<5"
    ]
  },
  {
    "id": 132,
    "topic": "Percentage",
    "source": "Practice Set 2",
    "number": 35,
    "kind": "Practice",
    "question": "After having spent 35% of the moneyon machinery, 40% on raw material and 10% on staff, a person is left with ` 60,000. The total amount of moneyspent on machinery andrawmaterialis :",
    "options": [
      "`1,76,000",
      "`1,70,000",
      "`3,00,000",
      "`3,40,000"
    ]
  },
  {
    "id": 133,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 2",
    "number": 36,
    "kind": "Practice",
    "question": "Anaeroplanetravelsdistances2500km,1200kmand500km attherateof500km/hr,400km/hr,and250km/hr,respectively. The average speed is",
    "options": [
      "420km/hr",
      "405km/hr",
      "410km/hr",
      "575km/hr"
    ]
  },
  {
    "id": 134,
    "topic": "Percentage",
    "source": "Practice Set 2",
    "number": 37,
    "kind": "Practice",
    "question": "The population of a village is 10,000. If the population increases by 10% in the first year, by 20% in the second year and due to mass exodus, it decreases by 5 % in the third year, what will beits population after 3 years?",
    "options": [
      "13,860",
      "11,540",
      "12,860",
      "12,540"
    ]
  },
  {
    "id": 135,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 2",
    "number": 38,
    "kind": "Practice",
    "question": "Aplaneleft30min laterthanitsscheduledtimetoreach its destination1500kmaway.Inorder toreachintimeitincrea ses itsspeed by250 km/h. What is its original speed ?",
    "options": [
      "1000km/h",
      "750km/h",
      "600km/h",
      "800km/h Practice Set - 2"
    ]
  },
  {
    "id": 321,
    "topic": "Time and Work",
    "source": "Practice Set 2",
    "number": 39,
    "kind": "Practice",
    "question": "X and Y can do a piece of work in 30 days. They work togetherfor 6daysandthen Xquits and Yfinishesthework in 32 more days. In how many days can Y do the piece of work alone ?",
    "options": [
      "30 days",
      "32 days",
      "34 days",
      "40 days"
    ]
  },
  {
    "id": 322,
    "topic": "Mensuration",
    "source": "Practice Set 2",
    "number": 40,
    "kind": "Practice",
    "question": "The ratio of two numbers is 3 : 4. If 5 is added to both the numbers,theratiobecomes4:5.Theproductofthenumbers added to the sum of the squares of the numbers is",
    "options": [
      "950",
      "925",
      "700",
      "725"
    ]
  },
  {
    "id": 136,
    "topic": "Pipes and Cisterns",
    "source": "Practice Set 2",
    "number": 41,
    "kind": "Practice",
    "question": "Acisternhas aleakwhich wouldemptyitin 8 hours.Atap isturned on which admits6 litresa minuteintothecistern andit isnowemptied in 12 hours. Thecistern can hold",
    "options": [
      "7860litres",
      "6840litres",
      "8640litres",
      "None of these"
    ]
  },
  {
    "id": 323,
    "topic": "Percentage",
    "source": "Practice Set 2",
    "number": 42,
    "kind": "Practice",
    "question": "Ifa%of xis equaltob% ofy, then c% ofyiswhat %of x ?",
    "options": [
      "c%",
      "% b ac",
      "% a bc",
      "abc%"
    ]
  },
  {
    "id": 137,
    "topic": "Percentage",
    "source": "Practice Set 2",
    "number": 43,
    "kind": "Practice",
    "question": "In a class, the average score of girls in an examination is 73 and that of boys is 71. The average score of the whole class is 71.8. The percentage of the girls in the class is :",
    "options": [
      "60%",
      "40%",
      "1.8%",
      "18%"
    ]
  },
  {
    "id": 324,
    "topic": "Mensuration",
    "source": "Practice Set 2",
    "number": 44,
    "kind": "Practice",
    "question": "Two numbers are such as that square of one is 224 less than 8 times the square of the other. If the numbers are in theratioof3:4, theyare:",
    "options": [
      "12,16",
      "6,8",
      "9,12",
      "Noneofthese"
    ]
  },
  {
    "id": 325,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 2",
    "number": 45,
    "kind": "Practice",
    "question": "Atrain 300mlongis runningata speedof90 km/hr. How manysecondswillittaketocrossa200mlongtrainrunning in theoppositedirection at a speed of 60 km/hr ?",
    "options": [
      "1 7 5 sec",
      "60 sec",
      "12 sec",
      "20 sec"
    ]
  },
  {
    "id": 138,
    "topic": "Ratio, Proportion and Partnership",
    "source": "Practice Set 3",
    "number": 26,
    "kind": "Practice",
    "question": "Theprizemoneyof `1,800isdivided among3studentsA, BandCin such awaythat4timestheshareofAisequalto 6times theshareofB, which isequal to3timestheshareof C. ThenA’s shareis",
    "options": [
      "`400",
      "`600",
      "`700",
      "`800"
    ]
  },
  {
    "id": 139,
    "topic": "Average",
    "source": "Practice Set 3",
    "number": 27,
    "kind": "Practice",
    "question": "The average of5 consecutivenumbers is n. Ifthenext two numbers are also included, the average of the 7 numbers will",
    "options": [
      "increase by 2",
      "increase by 1",
      "remainthesame",
      "increaseby1.4"
    ]
  },
  {
    "id": 140,
    "topic": "Simple and Compound Interest",
    "source": "Practice Set 3",
    "number": 28,
    "kind": "Practice",
    "question": "The compound interest on a certain sum for two years is ` 618, whereas the simple interest on the same sum at the same rate for two years is ` 600. The rate of interest per annumis",
    "options": [
      "18%",
      "9%",
      "6%",
      "3%"
    ]
  },
  {
    "id": 141,
    "topic": "Percentage",
    "source": "Practice Set 3",
    "number": 29,
    "kind": "Practice",
    "question": "If the numerator and the denominator ofa proper fraction are increased by the same quantity, then the resulting fractionis:",
    "options": [
      "alwaysgreater than theoriginalfraction",
      "alwaysless than the original fraction",
      "alwaysequal totheoriginal fraction",
      "None of these"
    ]
  },
  {
    "id": 142,
    "topic": "Average",
    "source": "Practice Set 3",
    "number": 30,
    "kind": "Practice",
    "question": "Outof40boysin a class, averageweight of30is60 kgand theaverageweight of theremaining is 56 kg. Theaverage weight (in kilogram)ofthewholeclassis",
    "options": [
      "58.5",
      "58",
      "57",
      "59"
    ]
  },
  {
    "id": 143,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 3",
    "number": 31,
    "kind": "Practice",
    "question": "ACDwassoldat aprofitof 1 12 % 2 . Ifithad beensoldata profitof15%,itwouldhavegainedhim `10more. Thecost pricesofCD is(in `)",
    "options": [
      "450",
      "500",
      "400",
      "550"
    ]
  },
  {
    "id": 144,
    "topic": "Percentage",
    "source": "Practice Set 3",
    "number": 32,
    "kind": "Practice",
    "question": "Mr.X’ssalaryisincreasedby20%.Ontheincrease,thetaxrate is10%higher.Thepercentageincreaseinhistaxliabilityis:",
    "options": [
      "20",
      "22",
      "23",
      "cannotbedetermined"
    ]
  },
  {
    "id": 145,
    "topic": "Fractions, Decimals and Simplification",
    "source": "Practice Set 3",
    "number": 33,
    "kind": "Practice",
    "question": "Halfthegirlsandone-thirdoftheboysofacollegeresidein thehostel.Whatfractionalpartofthestudentbodyishostle dwellersifthetotalnumberofgirlsinthecollegeis100 and is 4 1 of the total student strength ?",
    "options": [
      "5 3",
      "8 5",
      "5 2",
      "None of these Practice Set - 3"
    ]
  },
  {
    "id": 326,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 3",
    "number": 34,
    "kind": "Practice",
    "question": "A train covers 180 km distance in 4 hours. Another train coversthesamedistancein 1hour less. What isthediffer- ence in the distances covered bythese trains in one hour ?",
    "options": [
      "45km",
      "9km",
      "40km",
      "None of these"
    ]
  },
  {
    "id": 146,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 3",
    "number": 35,
    "kind": "Practice",
    "question": "Aman sellsanarticleat5%profit.Ifhehadboughtit at5% lessandsoldit for `1less, hewould havegained10%.The cost priceofthearticleis :",
    "options": [
      "`200",
      "`150",
      "`240",
      "`280"
    ]
  },
  {
    "id": 147,
    "topic": "Ratio, Proportion and Partnership",
    "source": "Practice Set 3",
    "number": 36,
    "kind": "Practice",
    "question": "Abag contains `216 in theformofonerupee,50paiseand 25paisecoinsintheratioof2:3:4.Thenumberof50paise coins is :",
    "options": [
      "96",
      "144",
      "114",
      "141"
    ]
  },
  {
    "id": 148,
    "topic": "Time and Work",
    "source": "Practice Set 3",
    "number": 37,
    "kind": "Practice",
    "question": "A can do 50% more work as B can do in the same time. B alonecan doa pieceof workin 20 hours.A, with helpofB, can finish thesamework in howmanyhours ?",
    "options": [
      "12Hours",
      "8 Hours",
      "1 13 3 Hours",
      "1 5 2 Hours"
    ]
  },
  {
    "id": 149,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 3",
    "number": 38,
    "kind": "Practice",
    "question": "Anilcalculatedthatitwilltake45minutestocover adistance of60km byhiscar. Howlongwill it taketocover thesame distanceif thespeed of his car is reduced by15 km/hr?",
    "options": [
      "36min",
      "55.38min",
      "48min",
      "40min"
    ]
  },
  {
    "id": 150,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 3",
    "number": 39,
    "kind": "Practice",
    "question": "Atrader hasaweighingbalancethatshows1,200gm for a kilogram.Hefurthermarksuphiscostpriceby10%.Then the net profit percentage is",
    "options": [
      "32%",
      "23%",
      "31.75%",
      "23.5%"
    ]
  },
  {
    "id": 151,
    "topic": "Algebra, Indices and Surds",
    "source": "Practice Set 3",
    "number": 40,
    "kind": "Practice",
    "question": "` 6500 were divided equally among a certain number of persons. Hadtherebeen 15 morepersons each would have got ` 30less. Find the original number ofpersons.",
    "options": [
      "45",
      "50",
      "55",
      "48"
    ]
  },
  {
    "id": 152,
    "topic": "Algebra, Indices and Surds",
    "source": "Practice Set 3",
    "number": 41,
    "kind": "Practice",
    "question": "Anumber offriendsdecidedtogoon apicnicandplanned tospend `96on eatables.Four ofthem,didnotturn up.As a consequence, the remaining ones had to contribute ` 4 each extra. The number of those who attended the picnic was ?",
    "options": [
      "8",
      "16",
      "12",
      "24"
    ]
  },
  {
    "id": 153,
    "topic": "Percentage",
    "source": "Practice Set 3",
    "number": 42,
    "kind": "Practice",
    "question": "Ravi’ssalaryis150%ofAmit’ssalary.Amit’ssalaryis80% ofRam’ssalary.WhatistheratioofRam’s salarytoRavi’s salary?",
    "options": [
      "1:2",
      "2:3",
      "5:6",
      "6:5"
    ]
  },
  {
    "id": 154,
    "topic": "Simple and Compound Interest",
    "source": "Practice Set 3",
    "number": 43,
    "kind": "Practice",
    "question": "` 5,887 is divided between Shyam and Ram, such that Shyam’sshareat theendof 9yearsisequaltoRam’sshare at theend of11 years, compounded annuallyat therate of 5%. TheshareofShyamis",
    "options": [
      "`2,088",
      "`2,000",
      "`3,087",
      "None of these"
    ]
  },
  {
    "id": 155,
    "topic": "Time and Work",
    "source": "Practice Set 3",
    "number": 44,
    "kind": "Practice",
    "question": "The average monthly salary of employees, consisting of officers and workers, of an organisation is ` 6000. The averagesalaryofanofficer is `15000whilethatofaworker is`4000permonth. Ifthereareatotal600employeesinthe organisation, findthenumber ofWorkers.",
    "options": [
      "491",
      "320",
      "400",
      "432"
    ]
  },
  {
    "id": 156,
    "topic": "Average",
    "source": "Practice Set 3",
    "number": 45,
    "kind": "Practice",
    "question": "A car owner buys petrol at ` 7.50, ` 8.00 and ` 8.50 per litre for three successiveyears. What approximatelyis his average cost per litre of petrol if he spends ` 4000 each year ?",
    "options": [
      "` 8",
      "` 9",
      "`7.98",
      "`8.50"
    ]
  },
  {
    "id": 157,
    "topic": "Algebra, Indices and Surds",
    "source": "Practice Set 4",
    "number": 26,
    "kind": "Practice",
    "question": "Astudent wasaskedtodivideanumber by6andadd 12to thequotient.He,however,firstadded 12tothenumber and then divided itby6, getting112astheanswer. Thecorrect answer should have been :",
    "options": [
      "122",
      "118",
      "114",
      "124"
    ]
  },
  {
    "id": 158,
    "topic": "Ratio, Proportion and Partnership",
    "source": "Practice Set 4",
    "number": 27,
    "kind": "Practice",
    "question": "One-fourth of Nikhil’s money is equal to one-sixth of Yogesh’s money. Ifboth together have Rs 600, what is the differencebetween their amounts?",
    "options": [
      "`160",
      "`240",
      "`200",
      "`120"
    ]
  },
  {
    "id": 159,
    "topic": "Percentage",
    "source": "Practice Set 4",
    "number": 28,
    "kind": "Practice",
    "question": "Ram spends20% ofhis monthlyincome on his household expenditure, 15% of the rest on books, 30% of the rest on clothes and saves therest. On counting, hecomes toknow that hehas finallysaved `9,520.Findhismonthlyincome.",
    "options": [
      "`15,000",
      "`10,000",
      "`20,000",
      "None of these"
    ]
  },
  {
    "id": 160,
    "topic": "Percentage",
    "source": "Practice Set 4",
    "number": 29,
    "kind": "Practice",
    "question": "Thepriceofpetrolisincreasedby25%.Howmuch percent must a car owner reduce his consumption of petrol so as not to increasehis expenditureon petrol ?",
    "options": [
      "50%",
      "30%",
      "25%",
      "20%"
    ]
  },
  {
    "id": 161,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 4",
    "number": 30,
    "kind": "Practice",
    "question": "If books bought at prices ranging from ` 150 to ` 300 are soldatpricesrangingfrom`250to`350,whatisthegreatest possibleprofitthat might bemadein selling 15books?",
    "options": [
      "`3,000",
      "Cannotbedetermined",
      "`750",
      "`4,250"
    ]
  },
  {
    "id": 162,
    "topic": "Average",
    "source": "Practice Set 4",
    "number": 31,
    "kind": "Practice",
    "question": "Theaverageof30numbersis40andthatofother 40numbers is30. The averageofall the numbersis",
    "options": [
      "34.5",
      "2 34 7",
      "35",
      "34"
    ]
  },
  {
    "id": 163,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 4",
    "number": 32,
    "kind": "Practice",
    "question": "Aman soldtwoarticlesat`375each.Onone,hegains25% and on the other, he loses 25%. The gain or loss% on the wholetransaction is:",
    "options": [
      "6%",
      "1 4 % 6",
      "7%",
      "1 6 % 4 Practice Set - 4"
    ]
  },
  {
    "id": 327,
    "topic": "Ratio, Proportion and Partnership",
    "source": "Practice Set 4",
    "number": 33,
    "kind": "Practice",
    "question": "In a school, the ratioofboystogirlsis 4: 3 and theratioof girls toteachersis8 : 1. Theratio ofstudent toteachers is:",
    "options": [
      "56:3",
      "55:1",
      "49:3",
      "56:1"
    ]
  },
  {
    "id": 164,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 4",
    "number": 34,
    "kind": "Practice",
    "question": "RandS start walkingeach other at 10AM at thespeeds of 3km/hrand4km/hrrespectively.Theywereinitially17.5km apart.At what time dotheymeet ?",
    "options": [
      "2:30PM",
      "11:30AM",
      "1:30PM",
      "12:30PM"
    ]
  },
  {
    "id": 165,
    "topic": "Mensuration",
    "source": "Practice Set 4",
    "number": 35,
    "kind": "Practice",
    "question": "The length and breadth of a square are increased by 30% and 20% respectively. The area of the rectangle so formed exceeds the area of the square by:",
    "options": [
      "46%",
      "66%",
      "42%",
      "56%"
    ]
  },
  {
    "id": 166,
    "topic": "Boats and Streams",
    "source": "Practice Set 4",
    "number": 36,
    "kind": "Practice",
    "question": "Theaverageweightof12crewmen in aboatisincreasedby 1 3 kg, when one of the crewmen whose weight is 55 kg is replaced by a new man. What is the weight of that new men ?",
    "options": [
      "58",
      "60",
      "57",
      "59"
    ]
  },
  {
    "id": 167,
    "topic": "Simple and Compound Interest",
    "source": "Practice Set 4",
    "number": 37,
    "kind": "Practice",
    "question": "Asumof ` 8,000lent on simpleinterestamountsto`8,800 in two years. If the rate of interest is decreased by two percentage,then whatwouldthesumamounttoin thesame period ?",
    "options": [
      "`8,680",
      "`8,480",
      "`8,280",
      "`8,340"
    ]
  },
  {
    "id": 168,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 4",
    "number": 38,
    "kind": "Practice",
    "question": "Twotrainsare2kmapartandtheirlengthsare200mand300 m. Theyareapproaching towards each other with a speed of20m/sand30m/s, respectively.Afterhowmuch timewill they cross each other ?",
    "options": [
      "50s",
      "100s",
      "25/3s",
      "150s"
    ]
  },
  {
    "id": 169,
    "topic": "Percentage",
    "source": "Practice Set 4",
    "number": 39,
    "kind": "Practice",
    "question": "When the price of a radio was reduced by 20%, its sale increased by 80%. What was the net effect on the sale?",
    "options": [
      "44%increase",
      "44%decrease",
      "66%increase",
      "75%increase"
    ]
  },
  {
    "id": 170,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 4",
    "number": 40,
    "kind": "Practice",
    "question": "Deepak and Sanjeet run a 10km raceon a round courseof 200m. Iftheirspeedsbeintheratio5:4,howoften doesthe winner pass the other ?",
    "options": [
      "8times",
      "12times",
      "14times",
      "10times"
    ]
  },
  {
    "id": 171,
    "topic": "Pipes and Cisterns",
    "source": "Practice Set 4",
    "number": 41,
    "kind": "Practice",
    "question": "TwopipesPandQwouldfillacisternin24and32minutes, respectively. Both pipes are kept open. When should the first pipebeturned offsothat thecistern maybejust filled in16minutes?",
    "options": [
      "After 10minutes",
      "After 12minutes",
      "After 14minutes",
      "None of these"
    ]
  },
  {
    "id": 172,
    "topic": "Mensuration",
    "source": "Practice Set 4",
    "number": 42,
    "kind": "Practice",
    "question": "Ifthelength ofacertainrectangleisdecreasedby4 cmand thewidth is increased by3 cm, asquarewith the samearea astheoriginal rectanglewould result. The perimeter ofthe originalrectangle(in centimetres)is:",
    "options": [
      "44",
      "46",
      "48",
      "50"
    ]
  },
  {
    "id": 173,
    "topic": "Percentage",
    "source": "Practice Set 4",
    "number": 43,
    "kind": "Practice",
    "question": "A,B, Ctogether earn `1450andspend60%,65%and70% oftheir salariesrespectively.Iftheir savingsarein theratio 14:21 :15,thesalaryofBis",
    "options": [
      "`500",
      "`600",
      "`450",
      "`750"
    ]
  },
  {
    "id": 174,
    "topic": "Boats and Streams",
    "source": "Practice Set 4",
    "number": 44,
    "kind": "Practice",
    "question": "Rahul can row a certain distance downstream in 6 hours and return the same distance in 9 hours. If the speed of Rahulinstillwateris12km/hr, findthespeedofthestream.",
    "options": [
      "2km/hr",
      "2.4km/hr",
      "3km/hr",
      "Data inadequate"
    ]
  },
  {
    "id": 328,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 4",
    "number": 45,
    "kind": "Practice",
    "question": "Two trains, 130 m and 110 m long, are going in the same direction. The faster train takes one minute to pass the othercompletely.Iftheyaremovingin oppositedirections, they pass each other completely in 3 seconds. Find the speed of each train.",
    "options": [
      "38m/sec, 36m/sec",
      "42m/sec, 38m/sec",
      "36m/sec, 42m/sec",
      "None of these"
    ]
  },
  {
    "id": 329,
    "topic": "Algebra, Indices and Surds",
    "source": "Practice Set 5",
    "number": 26,
    "kind": "Practice",
    "question": "If3x – 1 4y = 6, then thevalueof4x – 1 3y is",
    "options": [
      "2",
      "4",
      "6",
      "8"
    ]
  },
  {
    "id": 175,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 5",
    "number": 27,
    "kind": "Practice",
    "question": "Ashopkeepermarksanarticleatapricewhichgivesaprofit of25%.After allowing certain discount, theprofit reduces to 1 12 % 2 . The discount percent is",
    "options": [
      "12%",
      "12.5%",
      "10%",
      "20%"
    ]
  },
  {
    "id": 176,
    "topic": "Number System and Divisibility",
    "source": "Practice Set 5",
    "number": 28,
    "kind": "Practice",
    "question": "Thesmallestpositiveintegerwhichwhenmultipliedby392, gives a perfect square is",
    "options": [
      "2",
      "3",
      "5",
      "7"
    ]
  },
  {
    "id": 330,
    "topic": "Ratio, Proportion and Partnership",
    "source": "Practice Set 5",
    "number": 29,
    "kind": "Practice",
    "question": "IfA:B=6 :7andB:C= 8:9. Find thevalueofC :A?",
    "options": [
      "9 6",
      "16 21",
      "21 16",
      "6 9"
    ]
  },
  {
    "id": 177,
    "topic": "Fractions, Decimals and Simplification",
    "source": "Practice Set 5",
    "number": 30,
    "kind": "Practice",
    "question": "Out of a group of swans, 7/2 times the square root of the number is playing on the shore of the pond. The two remainingare insidethepond. What isthetotal number of swans?",
    "options": [
      "10",
      "14",
      "12",
      "16 Practice Set - 5"
    ]
  },
  {
    "id": 331,
    "topic": "Percentage",
    "source": "Practice Set 5",
    "number": 31,
    "kind": "Practice",
    "question": "Anthonygot30%ofthemaximummarksinanexamination andfailedby10marks.However,Amarwhotook thesame examination, got 40% of the total marks and got 15 more than the passingmarks in theexamination. What werethe passingmarksin theexamination?",
    "options": [
      "35",
      "250",
      "75",
      "85"
    ]
  },
  {
    "id": 178,
    "topic": "Mensuration",
    "source": "Practice Set 5",
    "number": 32,
    "kind": "Practice",
    "question": "Thelength oftheractangularfield isincreasedby25%.By what per cent must thewidth be reduced sothat the area in each caseremainsthesame?",
    "options": [
      "15%",
      "17%",
      "18%",
      "20%"
    ]
  },
  {
    "id": 179,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 5",
    "number": 33,
    "kind": "Practice",
    "question": "A machine is sold at a profit of 10%. Had it been sold for `40 less, there would have been a loss of 10%. What was the cost price ?",
    "options": [
      "`320",
      "` 200",
      "`225",
      "`250"
    ]
  },
  {
    "id": 180,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 5",
    "number": 34,
    "kind": "Practice",
    "question": "Atrain100metreslongmovingataspeedof50km/hr.crosses atrain 120metreslongcoming fromoppositedirection in6 sec. The speed of the second train is",
    "options": [
      "60km/hr.",
      "82km/hr.",
      "70km/hr.",
      "74km/hr."
    ]
  },
  {
    "id": 181,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 5",
    "number": 35,
    "kind": "Practice",
    "question": "Ashopkeepermarksuphisgoodstogain35%.Butheallows 10% discount for cash payment. His profit on the cash transaction in percentage, is",
    "options": [
      "1 13 2",
      "25",
      "1 21 2",
      "1 31 2"
    ]
  },
  {
    "id": 182,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 5",
    "number": 36,
    "kind": "Practice",
    "question": "Dhiraj purchased 150 kgofrice. Hesold 1 rd 3 ofit at 10% loss. At what per cent of profit must he sell the remaining rice sothat hecan make10% profit on thewhole ?",
    "options": [
      "20%",
      "15%",
      "10%",
      "None of these"
    ]
  },
  {
    "id": 183,
    "topic": "Time and Work",
    "source": "Practice Set 5",
    "number": 37,
    "kind": "Practice",
    "question": "The average monthly salary of employees, consisting of officers and workers, of an organisation is ` 3000. The averagesalaryofanofficer is`10,000whilethatofaworker is `2000per month. Iftherearetotal400 employeesin the organisation, find the number ofofficers.",
    "options": [
      "60",
      "50",
      "80",
      "40"
    ]
  },
  {
    "id": 184,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 5",
    "number": 38,
    "kind": "Practice",
    "question": "Amangains10%bysellingacertainarticleforacertainprice. Ifhesellsit atdoubletheprice,then theprofitmadeis:",
    "options": [
      "120%",
      "60%",
      "100%",
      "80%"
    ]
  },
  {
    "id": 185,
    "topic": "Mensuration",
    "source": "Practice Set 5",
    "number": 39,
    "kind": "Practice",
    "question": "A 4 cm cube is cut into 1 cm cubes. Find the percentage decreasein surfacearea.",
    "options": [
      "200%",
      "94%",
      "400%",
      "300%"
    ]
  },
  {
    "id": 186,
    "topic": "Simple and Compound Interest",
    "source": "Practice Set 5",
    "number": 40,
    "kind": "Practice",
    "question": "In whattimewill`500give`50asinterestatthe rateof5% per annum on simpleinterest ?",
    "options": [
      "2 years",
      "3 years",
      "4 years",
      "5 years"
    ]
  },
  {
    "id": 187,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 5",
    "number": 41,
    "kind": "Practice",
    "question": "What is themissing figurein the expression given below? 1 7 9 7 9 7 9 7 * 7 16 7 16 = ´ + ´ - ´",
    "options": [
      "1",
      "7",
      "4.57",
      "32"
    ]
  },
  {
    "id": 188,
    "topic": "Ratio, Proportion and Partnership",
    "source": "Practice Set 5",
    "number": 42,
    "kind": "Practice",
    "question": "IftheratioofboystogirlsinaclassisBandtheratioofgirls toboys isG, then 3 (B+G) is:",
    "options": [
      "equal to 3",
      "less than 3",
      "morethan 3",
      "less than 3 1"
    ]
  },
  {
    "id": 189,
    "topic": "Mixture and Alligation",
    "source": "Practice Set 5",
    "number": 43,
    "kind": "Practice",
    "question": "Inamixtureof45litres,theratioofmilkand wateris4 :1. Howmuch water must beadded tomakethe mixtureratio 3:2?",
    "options": [
      "72litres",
      "24litres",
      "15litres",
      "1.5litres"
    ]
  },
  {
    "id": 190,
    "topic": "Time, Speed and Distance (incl. Trains)",
    "source": "Practice Set 5",
    "number": 44,
    "kind": "Practice",
    "question": "Two men starting from the same place walk at the rate of 5km/h and5.5km/h respectively. What timewill theytake tobe 8.5km apart, iftheywalk inthe samedirection?",
    "options": [
      "16h",
      "8h30min",
      "4h/5min",
      "17h"
    ]
  },
  {
    "id": 332,
    "topic": "Profit, Loss and Discount",
    "source": "Practice Set 5",
    "number": 45,
    "kind": "Practice",
    "question": "If the cost of 12 pencils is equal to the selling price of 10 pencils, theprofit percent in the transaction is :",
    "options": [
      "1 16 % 3",
      "% 2 1 22",
      "20%",
      "25%"
    ]
  }
];
