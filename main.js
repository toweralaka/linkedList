import { LinkedList } from "./linkedList.js";

const list = new LinkedList();

console.log(list.toString());
list.append("weasel");
console.log(list.toString());
console.log(list.pop());
console.log(list.toString());
list.append("dog");
console.log(list.toString());
list.append("cat");
list.prepend("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");
list.append("wolf");
list.append("tiger");
list.append("zebra");

console.log(list.toString());
console.log(list.size());
console.log(list.head());
console.log(list.tail());
console.log(list.at(2));
console.log(list.contains("snake"));
console.log(list.contains("Agama"));
console.log(list.find("snake"));
console.log(list.find("Agama"));
console.log("removing")
console.log(list.toString());
console.log("list.removeAt(5)", list.removeAt(5));
console.log(list.toString());
console.log(list.removeAt(32));
console.log(list.toString());
console.log("list.insertAt('Agama2', 3)", list.insertAt("Agama2", 3));
console.log(list.toString());
console.log("list.insertAt('Agama4', 0)", list.insertAt("Agama4", 0));
console.log(list.toString());
console.log("list.removeAt(0)", list.removeAt(0));
console.log(list.toString());
console.log(list.insertAt("Agama6", 15));
console.log(list.toString());
console.log(list.pop());
console.log(list.toString());
