import "./main.css";

// 1
// type ICar = "BMW" | "Mercedes" | "Audi" | "Porsche" | "Ferrari" | "Lamborghini" | "Tayota" | "Mitsibushi" | "Subaru" | "Honda";
// let myCar : ICar = "BMW";
// console.log(myCar);

// 2
// type ISubject = "Math" | "English" | "IT" | "Bio" | "kimyo" | "tarx" | "fizika" | "Anatomiya" | "jstar";
// let today: ISubject = "Bio";
// console.log(today);

// 3
// type IPet = "toviq" | "mol" | "quyon" | "it" | "eshak" | "ot" | "maymun" | "sher" | "mushuk" | "zebra";
// let pet : IPet = "mushuk";
// console.log(pet);

// 4
// type IFood = "osh" | "shorva" | "monti" | "mastava" | "dmlama" | "chuchvara" | "somsa" | "roltin" | "lagmon" | "dolma";
// let eat: IFood = "osh";
// console.log(eat);

// 5
// type IHhone = "IPhone" | "samsung" | "infinix" | "tecno" | "redmi" | "honor" | "vivo" | "nokia" | "z-flip" | "huawei";
// let telefon: IHhone = "IPhone";
// console.log(telefon);

// 6
// type ICountry = "usa"|"uzb"|"rus"|"canada"|"qozogiston"|"tjk"|"turkiya"|"qatar"|"saudiya arabstoni";
// let visit : ICountry = "uzb";
// console.log(visit);

// 7
// type INumber = "1"|"2"|"3"|"4"|"5"|"6"|"7"|"8"|"9"|"10";
// let number : INumber = "1"
// console.log(number);

// 8
// type IClock = "rolex"|"omega"|"petek philippe"|"audemars"|"tag heuer"|"casio"|"sekio"|"hublot"|"tissot"|"vacheron constantin";
// let hand: IClock = "rolex";
// console.log(hand);

//**
// bzda ikkixil funksiyalar bor
// 1 void qiymat qaytarmedigin funksiyalar void deyildi yani unuman return yoq
// 2 novoid qiymat qaytaradgon funksiya
// */

// type IAddress = "Andijon" | "Tashkent" | "Farg'ona" | "Namangan" | "Buxoro" | "Samarqand";
// type IJob = "Frontend" | "Backend" | "Kiber Xavfsizlik" | "Flutter";

// interface Me  {
//     name: string;
//     age: number;
//     address: IAddress;
//     job: IJob;
//     phone: number;
//     hobby: ()=> void;
// }

// const user: Me ={
//     name: "Shorxux",
//     age: 17,
//     address: "Andijon",
//     job: "Backend",
//     phone: 932096053,
//     hobby:()=>{
//         console.log(`${user.name} listen music`);
//     }
// }

// user.hobby();
// console.log(user);

// type IAddress = "Andijon" | "Tashkent" | "Samarkand";
// type IJob = "Pupil" | "Student" | "Worker";
// type ICar = "BMW" | "Mercedes" | "Audi";
// type INationality = "Uzbek" | "Russian" | "American";

// interface IPerson {
//   name: string;
//   age: number;
//   address: IAddress;
//   job: IJob;
//   car: ICar;
//   nationality: INationality;
//   eat: () => void;
// }

// interface ITeacher extends IPerson {
//   teach: () => void;
// }

// interface IPupil extends IPerson {
//   study: () => void;
// }

// interface ICook extends IPerson {
//   cook: () => void;
// }

// const person: IPerson = {
//   name: "John",
//   age: 30,
//   address: "Andijon",
//   job: "Pupil",
//   car: "BMW",
//   nationality: "Uzbek",
//   eat: () => {
//     console.log(`${person.name} is eating.....`);
//   },
// };

// const teacher: ITeacher = {
//   name: "John",
//   age: 30,
//   address: "Andijon",
//   job: "Pupil",
//   car: "BMW",
//   nationality: "Uzbek",
//   eat: () => {
//     console.log(`${person.name} is eating.....`);
//   },
//   teach: () => {
//     console.log(`${teacher.name} is teaching.....`);
//   },
// };

// const pupil: IPupil = {
//   name: "John",
//   age: 30,
//   address: "Andijon",
//   job: "Pupil",
//   car: "BMW",
//   nationality: "Uzbek",
//   eat: () => {
//     console.log(`${person.name} is eating.....`);
//   },
//   study: () => {
//     console.log(`${pupil.name} is studying.....`);
//   },
// };

// interface ICook {
//   name: string;
//   age: number;
//   address: IAddress;
//   job: IJob;
//   car: ICar;
//   nationality: INationality;
//   eat: () => void;
//   cook: () => void;
// }

// const cook: ICook = {
//   name: "John",
//   age: 30,
//   address: "Andijon",
//   job: "Pupil",
//   car: "BMW",
//   nationality: "Uzbek",
//   eat: () => {
//     console.log(`${person.name} is eating.....`);
//   },
//   cook: () => {
//     console.log(`${cook.name} is cooking.....`);
//   },
// };

// function get() {
//   console.log(person);
//   console.log(cook);
//   console.log(pupil);
//   console.log(teacher);
// }


// get();

// type IAddress = "Andijon" | "Tashkent" | "Samarkand" | "Buxoro" | "Jizzah" | "Farg'ona" | "Namangan" | "Surxontaryo" | "Navioy" | "Sirdaryo";
// type IJob = "Pupil" | "Student" | "Worker" | "Pilot" | "Doctor";
// type ICar = "BMW" | "Mercedes" | "Audi" | "Tayota" | "Nissan" | "Chevrolet" | "Ford" | "Mitsibushi" | "Subaru";
// type INationality = "Uzbek" | "Russian" | "American" | "Qazaq" | "Tajik" | "Qirgiz" | "Turk" | "Xitoy" | "Kars";

// 1
// interface IPilot extends IPerson{
//   fly: ()=> void;
// }
// const pilot: IPilot = {
//   name: "John",
//   age: 30,
//   address: "Jizzah",
//   job: "Pilot",
//   car: "Mercedes",
//   nationality: "American",
//   eat: () => {
//     console.log(`${pilot.name} is eating.....`);
//   },
//   fly: () => {
//     console.log(`${pilot.name} is cooking.....`);
//   },
// };
// console.log(pilot);

// 2
// interface IDoctor extends IPerson{
//   treat: ()=> void;
// }
// const doctor: IDoctor = {
//   name: "Miyagi",
//   age: 24,
//   address: "Buxoro",
//   job: "Doctor",
//   car: "Audi",
//   nationality: "American",
//   eat: () => {
//     console.log(`${doctor.name} is eating.....`);
//   },
//   treat: () => {
//     console.log(`${doctor.name} is cooking.....`);
//   },
// };
// console.log(doctor);

// 3
// interface IDeveloper extends IPerson{
//   program: ()=> void;
// }
// const developer: IDeveloper = {
//   name: "Jon",
//   age: 20,
//   address: "Namangan",
//   job: "Student",
//   car: "Tayota",
//   nationality: "Uzbek",
//   eat: () => {
//     console.log(`${developer.name} is eating.....`);
//   },
//   program: () => {
//     console.log(`${developer.name} is cooking.....`);
//   },
// };
// console.log(developer);

// 4
// interface IBuilder extends IPerson{
//   build: ()=> void;
// }
// const builder: IBuilder = {
//   name: "Max",
//   age: 35,
//   address: "Samarkand",
//   job: "Worker",
//   car: "Nissan",
//   nationality: "Tajik",
//   eat: () => {
//     console.log(`${builder.name} is eating.....`);
//   },
//   build: () => {
//     console.log(`${builder.name} is cooking.....`);
//   },
// };
// console.log(builder);

// 5
// interface IDriver extends IPerson{
//   drive: ()=> void;
// }
// const driver: IDriver = {
//   name: "Simon",
//   age: 23,
//   address: "Navioy",
//   job: "Worker",
//   car: "Mercedes",
//   nationality: "American",
//   eat: () => {
//     console.log(`${driver.name} is eating.....`);
//   },
//   drive: () => {
//     console.log(`${driver.name} is cooking.....`);
//   },
// };
// console.log(driver);

// 6
// interface ISinger extends IPerson{
//   sing: ()=> void;
// }
// const singer: ISinger = {
//   name: "John",
//   age: 30,
//   address: "Buxoro",
//   job: "Worker",
//   car: "Audi",
//   nationality: "American",
//   eat: () => {
//     console.log(`${singer.name} is eating.....`);
//   },
//   sing: () => {
//     console.log(`${singer.name} is cooking.....`);
//   },
// };
// console.log(singer);

// 7
// interface IBarber extends IPerson{
//   hair: ()=> void;
// }
// const barber: IBarber = {
//   name: "John",
//   age: 30,
//   address: "Buxoro",
//   job: "Worker",
//   car: "Audi",
//   nationality: "American",
//   eat: () => {
//     console.log(`${barber.name} is eating.....`);
//   },
//   hair: () => {
//     console.log(`${barber.name} is cooking.....`);
//   },
// };
// console.log(barber);

// 8
// interface IMechanic extends IPerson{
//   mechanic: ()=> void;
// }
// const mechanic: IMechanic = {
//   name: "John",
//   age: 30,
//   address: "Buxoro",
//   job: "Worker",
//   car: "Audi",
//   nationality: "American",
//   eat: () => {
//     console.log(`${mechanic.name} is eating.....`);
//   },
//   mechanic: () => {
//     console.log(`${mechanic.name} is cooking.....`);
//   },
// };
// console.log(mechanic);

// 9
// interface ITranslator extends IPerson{
//   translate: ()=> void;
// }
// const translate: ITranslator = {
//   name: "John",
//   age: 30,
//   address: "Buxoro",
//   job: "Worker",
//   car: "Audi",
//   nationality: "American",
//   eat: () => {
//     console.log(`${translate.name} is eating.....`);
//   },
//   translate: () => {
//     console.log(`${translate.name} is cooking.....`);
//   },
// };
// console.log(translate);

// 10
// interface IPlumber extends IPerson{
//   plumber: ()=> void;
// }
// const plumber: IPlumber = {
//   name: "John",
//   age: 30,
//   address: "Buxoro",
//   job: "Worker",
//   car: "Audi",
//   nationality: "American",
//   eat: () => {
//     console.log(`${plumber.name} is eating.....`);
//   },
//   plumber: () => {
//     console.log(`${plumber.name} is cooking.....`);
//   },
// };
// console.log(plumber);

// 11
// interface IBloger extends IPerson{
//   blog: ()=> void;
// }
// const bloger: IBloger = {
//   name: "John",
//   age: 30,
//   address: "Buxoro",
//   job: "Worker",
//   car: "Audi",
//   nationality: "American",
//   eat: () => {
//     console.log(`${bloger.name} is eating.....`);
//   },
//   blog: () => {
//     console.log(`${bloger.name} is cooking.....`);
//   },
// };
// console.log(bloger);

// 12
// interface IActor extends IPerson{
//   actor: ()=> void;
// }
// const actor: IActor = {
//   name: "John",
//   age: 30,
//   address: "Buxoro",
//   job: "Worker",
//   car: "Audi",
//   nationality: "American",
//   eat: () => {
//     console.log(`${actor.name} is eating.....`);
//   },
//   actor: () => {
//     console.log(`${actor.name} is cooking.....`);
//   },
// };
// console.log(actor);

// 13
// interface IWriter extends IPerson{
//   write: ()=> void;
// }
// const writer: IWriter = {
//   name: "John",
//   age: 30,
//   address: "Buxoro",
//   job: "Worker",
//   car: "Audi",
//   nationality: "American",
//   eat: () => {
//     console.log(`${writer.name} is eating.....`);
//   },
//   write: () => {
//     console.log(`${writer.name} is cooking.....`);
//   },
// };
// console.log(writer);

// 14
// interface ISeller extends IPerson{
//   sell: ()=> void;
// }
// const seller: ISeller = {
//   name: "John",
//   age: 30,
//   address: "Buxoro",
//   job: "Worker",
//   car: "Audi",
//   nationality: "American",
//   eat: () => {
//     console.log(`${seller.name} is eating.....`);
//   },
//   sell: () => {
//     console.log(`${seller.name} is cooking.....`);
//   },
// };
// console.log(seller);

// 15
// interface IPlayer extends IPerson{
//   play: ()=> void;
// }
// const player: IPlayer = {
//   name: "John",
//   age: 30,
//   address: "Buxoro",
//   job: "Worker",
//   car: "Audi",
//   nationality: "American",
//   eat: () => {
//     console.log(`${player.name} is eating.....`);
//   },
//   play: () => {
//     console.log(`${player.name} is cooking.....`);
//   },
// };
// console.log(player);

// interface ICars {
//   name: string;
//   speed: ISpeed;
//   weight: IWeight;
//   type: IType;
//   color: IColor;
//   year: () => void;
// }

// type ISpeed = "140" | "220" | "330" | "400" | "450";
// type IWeight = "1200kg" | "1000kg" | "1300kg" | "900kg" | "1250kg";
// type IType = "Sport Car" | "Elektromobil" | "Eco" | "F1" | "Rally";
// type IColor = "white" | "black" | "red" | "blue" | "gold" | "green" | "pink";

// 16
// interface IBmw extends ICars{
//   drift: ()=> void;
// }
// const bmw: IBmw = {
//   name: "E60",
//   speed: "330",
//   weight: "1200kg",
//   type: "Sport Car",
//   color: "black",
//   year: () => {
//     console.log(`${bmw.name} is eating.....`);
//   },
//   drift: () => {
//     console.log(`${bmw.name} is cooking.....`);
//   },
// };
// console.log(bmw);

// 17
// interface IMers extends ICars{
//   eco: ()=> void;
// }
// const mers: IMers = {
//   name: "w124",
//   speed: "330",
//   weight: "1000kg",
//   type: "Eco",
//   color: "black",
//   year: () => {
//     console.log(`${mers.name} is eating.....`);
//   },
//   eco: () => {
//     console.log(`${mers.name} is cooking.....`);
//   },
// };
// console.log(mers);

// 18
// interface INissan extends ICars{
//   race: ()=> void;
// }
// const nissan: INissan = {
//   name: "gtr34",
//   speed: "330",
//   weight: "900kg",
//   type: "Sport Car",
//   color: "blue",
//   year: () => {
//     console.log(`${nissan.name} is eating.....`);
//   },
//   race: () => {
//     console.log(`${nissan.name} is cooking.....`);
//   },
// };
// console.log(nissan);

// 19
// interface ILada extends ICars{
//   old: ()=> void;
// }
// const lada: ILada = {
//   name: "2106",
//   speed: "140",
//   weight: "1200kg",
//   type: "Rally",
//   color: "white",
//   year: () => {
//     console.log(`${lada.name} is eating.....`);
//   },
//   old: () => {
//     console.log(`${lada.name} is cooking.....`);
//   },
// };
// console.log(lada);

// 20
// interface ITayota extends ICars{
//   dragrace: ()=> void;
// }
// const tayota: ITayota = {
//   name: "supra mk4",
//   speed: "400",
//   weight: "1200kg",
//   type: "Sport Car",
//   color: "red",
//   year: () => {
//     console.log(`${tayota.name} is eating.....`);
//   },
//   dragrace: () => {
//     console.log(`${tayota.name} is cooking.....`);
//   },
// };
// console.log(tayota);

// 21
// interface IFerrari extends ICars{
//   topspeed: ()=> void;
// }
// const ferrari: IFerrari = {
//   name: "f430",
//   speed: "330",
//   weight: "1250kg",
//   type: "Sport Car",
//   color: "red",
//   year: () => {
//     console.log(`${ferrari.name} is eating.....`);
//   },
//   topspeed: () => {
//     console.log(`${ferrari.name} is cooking.....`);
//   },
// };
// console.log(ferrari);

// 22
// interface IBugatti extends ICars{
//   fast: ()=> void;
// }
// const bugatti: IBugatti = {
//   name: "Chiron",
//   speed: "450",
//   weight: "1300kg",
//   type: "Sport Car",
//   color: "gold",
//   year: () => {
//     console.log(`${bugatti.name} is eating.....`);
//   },
//   fast: () => {
//     console.log(`${bugatti.name} is cooking.....`);
//   },
// };
// console.log(bugatti);

// 23
// interface IF1 extends ICars{
//   grandprix: ()=> void;
// }
// const f1: IF1 = {
//   name: "F1",
//   speed: "450",
//   weight: "1200kg",
//   type: "F1",
//   color: "green",
//   year: () => {
//     console.log(`${f1.name} is eating.....`);
//   },
//   grandprix: () => {
//     console.log(`${f1.name} is cooking.....`);
//   },
// };
// console.log(f1);

// 24
// interface IMoto extends ICars{
//   motogt: ()=> void;
// }
// const moto: IMoto = {
//   name: "dugatti",
//   speed: "400",
//   weight: "900kg",
//   type:  "Rally",
//   color: "green",
//   year: () => {
//     console.log(`${moto.name} is eating.....`);
//   },
//   motogt: () => {
//     console.log(`${moto.name} is cooking.....`);
//   },
// };
// console.log(moto);

// 25
// interface IRols extends ICars{
//   expensive: ()=> void;
// }
// const royce: IRols = {
//   name: "phantom",
//   speed: "330",
//   weight: "1300kg",
//   type: "Eco",
//   color: "black",
//   year: () => {
//     console.log(`${royce.name} is eating.....`);
//   },
//   expensive: () => {
//     console.log(`${royce.name} is cooking.....`);
//   },
// };
// console.log(royce);

// 26
// interface IPorsche extends ICars{
//   drift: ()=> void;
// }
// const porsche: IPorsche = {
//   name: "911",
//   speed: "330",
//   weight: "1200kg",
//   type: "Sport Car",
//   color: "blue",
//   year: () => {
//     console.log(`${porsche.name} is eating.....`);
//   },
//   drift: () => {
//     console.log(`${porsche.name} is cooking.....`);
//   },
// };
// console.log(porsche);

// 27
// interface ICadilac extends ICars{
//   comfort: ()=> void;
// }
// const eskalade: ICadilac = {
//   name: "Eskalade",
//   speed: "330",
//   weight: "1200kg",
//   type: "Eco",
//   color: "black",
//   year: () => {
//     console.log(`${eskalade.name} is eating.....`);
//   },
//   comfort: () => {
//     console.log(`${eskalade.name} is cooking.....`);
//   },
// };
// console.log(eskalade);

// 28
// interface IDodge extends ICars{
//   mountains: ()=> void;
// }
// const ram: IDodge = {
//   name: "Ram",
//   speed: "330",
//   weight: "1200kg",
//   type: "Sport Car",
//   color: "pink",
//   year: () => {
//     console.log(`${ram.name} is eating.....`);
//   },
//   mountains: () => {
//     console.log(`${ram.name} is cooking.....`);
//   },
// };
// console.log(ram);

// 29
// interface IFord extends ICars{
//   fast: ()=> void;
// }
// const mustang: IFord = {
//   name: "Mustang",
//   speed: "330",
//   weight: "1250kg",
//   type: "Sport Car",
//   color: "black",
//   year: () => {
//     console.log(`${mustang.name} is eating.....`);
//   },
//   fast: () => {
//     console.log(`${mustang.name} is cooking.....`);
//   },
// };
// console.log(mustang);

// 30
// interface IMazda extends ICars{
//   viose: ()=> void;
// }
// const rtx7: IMazda = {
//   name: "Rtx-7",
//   speed: "330",
//   weight: "1200kg",
//   type: "Sport Car",
//   color: "black",
//   year: () => {
//     console.log(`${rtx7.name} is eating.....`);
//   },
//   viose: () => {
//     console.log(`${rtx7.name} is cooking.....`);
//   },
// };
// console.log(rtx7);

/**
 *  Deep Copy (Chuqur nusxa olish)
 *  Shallow Copy (Sayoz nusxa olish)
 *  window.structuredClone()
 *  [...] spread operator
 */

// let user: any = {
//   name: "John",
//   age: 30,
//   address:{
//     street: "123 Main St",
//     city: "Anytown",
//     state: "CA",
//     zip: {
//       code: "12345",
//       country: {
//         name: "USA",
//       },
//     },
//   },
//   study: ["English", "Math", "IT"],
// }

// let teacher: any = {...user, job: "teacher", hobby: "Coding", name: "Mary"};
// let teacher: any = window.structuredClone(user);
// teacher.job = "Teacher";
// teacher.hobby = "Coding";
// console.log(user);
// console.log(teacher);

// let arr: any = [12, 21,[33, 34, 64], 53, [true, false, "Ali"], {name: "Bob", hobby: "Fitness"}, 765, 76];
// let newArr = [...arr, 2423, 6543, 7654,543, 7866,65];
// newArr[0] = 100;
// newArr.push("karimov")
// console.log(arr);
// console.log(newArr);

/**
 *  Constructor Functions
 */


// let name = true;
// console.log(typeof name);

// let data = new Date();

// console.log(data.getDate());
// console.log(data.getDay());
// console.log(data.getFullYear());
// console.log(data.getHours());
// console.log(data.getMinutes());
// console.log(data.getSeconds());
// console.log(data.getMinutes());
// console.log(data.getMonth());
// console.log(data.getSeconds());
// let str = new String("hello")
// console.log(str);
// let number = 134;
// console.log(number);
// let bolean = true;
// console.log(bolean);
// let d = new Date();
// let a = new Array(1, 2, 3);
// console.log(a);

// let person = new Object({
//   name: "Bob",
//   age: 17
// });
// console.log(person);


/**
 *  Class
 */

// class User {
//   name: string;
//   age: number;
//   constructor(name: string, age: number){
//     this.name = name;
//     this.age = age
//   }
// }

// let user = new User("John", 25);
// console.log(user);
// user.name = "Bob"
// console.log(user);

// class Box {
//   // proportion 
//   // methods
//   name: string;
//   constructor(name: string){
//     this.name = "Stive"
//   }
// }

// let box = new Box("box");
// console.log(box);


// Statement
// function plus(a: any, b: any){
//   console.log(a, b);
// //   Expression
//   return a + b
// }


let a = 30;
let b = 230;

// if(a>b){
//     console.log(a);
// }else{
//     console.log(b);
// }

/**
 * 
 * 
 * ? => if
 * : => else
 * 
 */

// let res = a>b ? a:b;
// console.log(res);

// let isMarried = false;
// let res = isMarried ? "married" : "single";
// console.log(res);


/**
 * 
 * 
 * loop operators
 * 
 * for 
 * while
 * do while
 * 
 * 
 */

// for (let i = 1; i <= 10; i++) {
//    console.log(i);
// }

// let i = 1;
// while (i<=10) {
//     console.log(i);
//     i++
// }

// do{
//     console.log(i);
//     i++
// }while(i<=20)

// let res = a>b ? a:b;
// console.log(res);