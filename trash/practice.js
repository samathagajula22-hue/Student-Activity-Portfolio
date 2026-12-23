const obj=["p1","p2","p3"];

console.log(obj)
for(v in obj){
    console.log(`${obj[v]} fruit`)
}
console.log(obj.map((product)=>`${product} fruit`));
console.log(obj)