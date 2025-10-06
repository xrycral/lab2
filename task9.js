const phonelist = [
    {name:"Mykyta", Number:"+3805555555555"},
    {name:"Vlad", Number:"+3806666666666"} 
];

const findPhoneByNumber = (name) => {
    for(const obj of phonelist) {
        if(obj.name === name){
            return obj.Number;
        }
    }
}
console.log(findPhoneByNumber("Vlad"));