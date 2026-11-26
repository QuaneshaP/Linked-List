import { linkedList } from "./linkedList.js";

const list = linkedList();
list.append(5);
list.prepend(2);
list.append(3);
list.prepend(4);

list.printList();
list.toString();
console.log(` Tail: ${list.tail()}`);
